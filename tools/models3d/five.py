"""五視圖（0° 正面｜45° 前側｜90° 右側｜135° 後側｜180° 背面）→ 有骨架、分部位、含貼圖的 3D 模型。

流程（先骨架、再各部位的多邊形、最後貼圖）：
1. 切出五張圖、去背；以腳底對齊、以正面身高統一大小。
2. 骨架：從正面、側面剪影找出脖子、肩膀、手臂、胯下（parts.front_labels），定出頭、軀幹、左右手、左右腳的範圍。
3. 各部位的多邊形：五個方向的剪影一起雕刻（視覺外殼），截面是八角形，不再只靠前＋側兩張猜。
   45°、135° 兩張圖的實際角度會先自動校正（畫的不一定剛好 45°）。再依骨架把體素分給各部位，
   每個部位各自做網格、整塊綁在自己的骨頭上。
4. 貼圖：八個方向（0、±45、±90、±135、180；+ 方向用 − 方向的圖左右鏡像），每個部位在每個方向
   只用自己看得到的原圖像素，被別的部位擋住的地方補畫。遊戲裡依鏡頭角度選最接近的方向（交界 ±4° 交叉淡化）。

鏡頭角度 φ：鏡頭在模型的 (sin φ, cos φ)；模型正面朝 +z、左手在 +x。
原圖「90° 右側」人物面向畫面右邊 → 鏡頭在 −x，φ = −90°；依此類推 45° → −45°、135° → −135°。
"""
import os, numpy as np, cv2
from scipy import ndimage as ndi
from seg import fg_mask
from parts import front_labels, part_mesh, PART_JOINT
from recon import smooth_normals, bleed, intervals

ART_PHI = [0.0, -45.0, -90.0, -135.0, 180.0]          # 五張原圖的鏡頭角度（度）
DIRS = [0, -45, -90, -135, 180, 45, 90, 135]           # 貼圖的八個方向


def split5(path, thr=10, solid=False, shadow=True):
    im = cv2.imread(path)[:, :, ::-1].copy()
    m = fg_mask(im, thr=thr, solid=solid, shadow=shadow)
    H, W = m.shape
    occ = m.sum(0).astype(float)
    cuts = [0]
    for k in range(1, 5):
        b = int(W * k / 5); lo, hi = max(1, b - int(W * 0.06)), min(W - 1, b + int(W * 0.06))
        cuts.append(lo + int(np.argmin(occ[lo:hi] + np.abs(np.arange(lo, hi) - b) * 1e-3)))
    cuts.append(W)
    views = []
    for k in range(5):
        a, b = cuts[k], cuts[k + 1]
        mk = np.zeros_like(m); mk[:, a:b] = m[:, a:b]
        # 只留最大的那一群（旁邊一張圖跨過來的小邊角丟掉）
        lab, n = ndi.label(ndi.binary_dilation(mk, iterations=6))
        if n > 1:
            sz = ndi.sum(mk, lab, range(1, n + 1)); keep = np.argsort(sz)[::-1]
            big = sz[keep[0]]
            ok = np.isin(lab, [keep[i] + 1 for i in range(n) if sz[keep[i]] >= 0.02 * big])
            mk &= ok
        views.append((im, mk))
    return views


def torso_center(m, bot, H):
    cs = []
    for r in range(int(bot - 0.6 * H), int(bot - 0.4 * H) + 1):
        if r < 0 or r >= m.shape[0]: continue
        iv = intervals(m[r])
        if iv:
            a, b = max(iv, key=lambda t: t[1] - t[0]); cs.append((a + b - 1) / 2)
    if cs: return float(np.median(cs))
    xs = np.nonzero(m.any(0))[0]; return float(xs.mean())


def prep(views):
    """每張圖：腳底列、身高、軀幹中心欄；統一縮放到正面的身高。"""
    out = []
    Hf = None
    for k, (im, m) in enumerate(views):
        ys, xs = np.nonzero(m)
        bot, top = ys.max(), ys.min(); H = bot - top
        if Hf is None: Hf = H
        sc = Hf / max(1, H)
        if abs(sc - 1) > 0.015:   # 這張畫得比較大或小 → 縮成和正面一樣高
            im = cv2.resize(im, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA)
            m = cv2.resize(m.astype(np.uint8), (im.shape[1], im.shape[0]), interpolation=cv2.INTER_NEAREST) > 0
            ys, xs = np.nonzero(m); bot, top = ys.max(), ys.min(); H = bot - top
        out.append(dict(im=im, m=m, bot=int(bot), top=int(top), H=H, uc=torso_center(m, bot, H)))
    return out, Hf


def proj_sil(vol, f, phi, ix0, iz0, nyv):
    """體素 → 該角度的剪影（列＝voxel y，欄＝u，u 以體素為單位、0 在中間）。"""
    xs, ys, zs = np.nonzero(vol)
    X = xs - ix0; Z = zs - iz0
    c, s = np.cos(np.radians(phi)), np.sin(np.radians(phi))
    u = np.round(X * c - Z * s).astype(int)
    R = int(np.abs(u).max()) + 2
    S = np.zeros((nyv, 2 * R + 1), bool); S[ys, u + R] = True
    return S, R


def carve5(P5, f, nx, nyv, nz, ix0, iz0, phis, tol_px, use):
    """五方向視覺外殼。phis：各張圖的鏡頭角度（度）；tol_px：各張圖的容許誤差（像素，畫的不完全一致）。"""
    vol = np.ones((nx, nyv, nz), bool)
    X = (np.arange(nx) - ix0)[:, None] * f
    Z = (np.arange(nz) - iz0)[None, :] * f
    for k in use:
        v = P5[k]; m = v['m']
        if tol_px[k] > 0: m = cv2.dilate(m.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * tol_px[k] + 1,) * 2)) > 0
        c, s = np.cos(np.radians(phis[k])), np.sin(np.radians(phis[k]))
        U = np.round(v['uc'] + X * c - Z * s).astype(int)   # (nx, nz)
        okU = (U >= 0) & (U < m.shape[1]); Uc = np.clip(U, 0, m.shape[1] - 1)
        for y in range(nyv):
            r = int(round(v['bot'] - (y + 0.5) * f))
            if r < 0 or r >= m.shape[0]: vol[:, y, :] = False; continue
            row = m[r]
            vol[:, y, :] &= okU & row[Uc]
    return vol


def calibrate(P5, f, nx, nyv, nz, ix0, iz0, k, cand):
    """用正、側、背三張雕出的外殼，找第 k 張圖（斜的）實際的角度：投影剪影和原圖最吻合的那個角度。"""
    base = carve5(P5, f, nx, nyv, nz, ix0, iz0, {0: 0, 2: -90, 4: 180}, {0: 0, 2: 0, 4: 2}, (0, 2, 4))
    v = P5[k]; best = None
    rows = [int(round(v['bot'] - (y + 0.5) * f)) for y in range(nyv)]
    for phi in cand:
        S, R = proj_sil(base, f, phi, ix0, iz0, nyv)
        # 原圖取樣到同一格
        T = np.zeros_like(S)
        cols = np.round(v['uc'] + (np.arange(S.shape[1]) - R) * f).astype(int)
        okc = (cols >= 0) & (cols < v['m'].shape[1])
        for y, r in enumerate(rows):
            if 0 <= r < v['m'].shape[0]: T[y, okc] = v['m'][r, cols[okc]]
        iou = (S & T).sum() / max(1, (S | T).sum())
        if best is None or iou > best[0]: best = (iou, phi)
    return best[1], best[0]


def build5(path, height_m, name, ny=200, target_tris=8000, tex=1024, float_up=0.0, parts='human', rig_opt=None,
           thr=10, solid=False, shadow=True, rig='human'):
    views = split5(path, thr=thr, solid=solid, shadow=shadow)
    P5, Hf = prep(views)
    f = Hf / ny                                    # 每個體素幾個像素
    nyv = ny + 2
    half = max(max(abs(np.nonzero(v['m'].any(0))[0] - v['uc']).max() for v in P5) / f, 4)
    nx = nz = int(2 * half) + 6
    ix0 = iz0 = nx // 2
    # 45°、135° 圖的實際角度
    # 斜的兩張用標示的 45°、135°（只用正側背雕出的外殼是方的，斜看比真人寬，不能拿來校正角度）
    phis = {0: 0.0, 1: -45.0, 2: -90.0, 3: -135.0, 4: 180.0}
    # 有些圖不是真的轉過去畫的，而是照著正面左右不變地畫（守館奶奶的燈籠五張都在畫面右邊）。
    # 用正面＋側面雕出的外殼投影到 45°、135°、180°，和原圖比；左右翻過來的原圖更吻合 → 這張先翻回來。
    base = carve5(P5, f, nx, nyv, nz, ix0, iz0, phis, {0: 0, 2: 0}, (0, 2))
    flipped = []
    for k in (1, 3, 4):
        S, R = proj_sil(base, f, phis[k], ix0, iz0, nyv)
        v = P5[k]
        def samp(m, uc):
            T = np.zeros_like(S)
            cols = np.round(uc + (np.arange(S.shape[1]) - R) * f).astype(int); okc = (cols >= 0) & (cols < m.shape[1])
            for y in range(nyv):
                r = int(round(v['bot'] - (y + 0.5) * f))
                if 0 <= r < m.shape[0]: T[y, okc] = m[r, cols[okc]]
            return T
        T0 = samp(v['m'], v['uc']); T1 = samp(v['m'][:, ::-1], v['m'].shape[1] - 1 - v['uc'])
        i0 = (S & T0).sum() / max(1, T0.sum()); i1 = (S & T1).sum() / max(1, T1.sum())
        if i1 > i0 + 0.03:
            v['im'] = v['im'][:, ::-1].copy(); v['m'] = v['m'][:, ::-1].copy(); v['uc'] = v['m'].shape[1] - 1 - v['uc']
            flipped.append(k)
    tol = int(round(0.006 * Hf))
    use = [0, 1, 2, 3, 4]
    vol = carve5(P5, f, nx, nyv, nz, ix0, iz0, phis, {0: 0, 1: tol, 2: 0, 3: tol, 4: tol}, use)
    # 孤立碎點
    lab_, n_ = ndi.label(vol)
    if n_ > 1:
        sz = ndi.sum(vol, lab_, range(1, n_ + 1)); vol = np.isin(lab_, [i + 1 for i in range(n_) if sz[i] >= 0.004 * sz.max()])

    # ---- 檢查：雕好的模型從五個角度投影，和五張原圖剪影的重疊程度（IoU）
    sil_iou = []
    for k in range(5):
        S, R = proj_sil(vol, f, phis[k], ix0, iz0, nyv)
        v = P5[k]; T = np.zeros_like(S)
        cols = np.round(v['uc'] + (np.arange(S.shape[1]) - R) * f).astype(int); okc = (cols >= 0) & (cols < v['m'].shape[1])
        for y in range(nyv):
            r = int(round(v['bot'] - (y + 0.5) * f))
            if 0 <= r < v['m'].shape[0]: T[y, okc] = v['m'][r, cols[okc]]
        sil_iou.append(float((S & T).sum() / max(1, (S | T).sum())))

    # ---- 骨架與部位（前視、側視剪影，體素格，y 由下往上）
    def view_grid(k, axis_len, mirror=False):
        v = P5[k]; G = np.zeros((nyv, axis_len), bool); Im = np.zeros((nyv, axis_len, 3), np.uint8)
        cols = np.round(v['uc'] + (np.arange(axis_len) - (ix0 if k == 0 else iz0)) * f).astype(int)
        okc = (cols >= 0) & (cols < v['m'].shape[1])
        for y in range(nyv):
            r = int(round(v['bot'] - (y + 0.5) * f))
            if 0 <= r < v['m'].shape[0]:
                G[y, okc] = v['m'][r, cols[okc]]; Im[y, okc] = v['im'][r, cols[okc]]
        return G, Im
    Fd, Fim = view_grid(0, nx)
    Sd, _ = view_grid(2, nz)
    Fd &= vol.any(2).T
    if parts in ('human', 'creature'):
        L2, info = front_labels(Fd, ix0, name, rig_opt, Sd=Sd, img=Fim[::-1].copy(), s=1.0, Hc=0, creature=(parts == 'creature'))
    else:
        L2 = Fd.astype(np.uint8); info = {}
    lab3 = np.where(vol, L2.T[:, :, None], 0).astype(np.uint8)
    lab3[vol & (lab3 == 0)] = 1
    tot = max(1, int(vol.sum()))
    Ps, Fs, PJ = [], [], []; off = 0
    for l in range(1, 7):
        m = lab3 == l
        if m.sum() < 30: continue
        tris = max(300, int(target_tris * (m.sum() / tot) ** 0.85 * 1.15))
        r = part_mesh(m, vol, tris)
        if r is None: continue
        v_, f_ = r
        Ps.append(v_); Fs.append(f_ + off); PJ.append(np.full(len(v_), l, np.int32)); off += len(v_)
    verts = np.concatenate(Ps); faces = np.concatenate(Fs); pid = np.concatenate(PJ)
    X = verts[:, 0] - ix0; Y = verts[:, 1]; Z = verts[:, 2] - iz0
    y0 = 0.0; k_ = height_m / max(1e-6, Y.max() - Y.min())
    y0 = Y.min()
    Pm = np.stack([X * k_, (Y - y0) * k_ + float_up, Z * k_], 1)
    N = smooth_normals(Pm, faces)

    # ---- 八個方向的貼圖
    src = {}
    for d in DIRS:
        k = {0: 0, -45: 1, -90: 2, -135: 3, 180: 4, 45: 1, 90: 2, 135: 3}[d]
        v = P5[k]; phi = phis[k] if d <= 0 or d == 180 else -phis[k]
        if d > 0 and d != 180:
            im = v['im'][:, ::-1].copy(); m = v['m'][:, ::-1].copy(); uc = v['im'].shape[1] - 1 - v['uc']
        else:
            im, m, uc = v['im'], v['m'], v['uc']
        src[d] = dict(im=im, m=m, uc=uc, bot=v['bot'], phi=phi)
    occ_idx = np.nonzero(lab3)
    labs = lab3[occ_idx]
    Xo = occ_idx[0] - ix0; Yo = occ_idx[1]; Zo = occ_idx[2] - iz0
    tiles = {}
    for d in DIRS:
        sd = src[d]; c, s = np.cos(np.radians(sd['phi'])), np.sin(np.radians(sd['phi']))
        u = np.round(Xo * c - Zo * s).astype(int); depth = Xo * s + Zo * c
        R = int(np.abs(u).max()) + 2
        order = np.argsort(depth)
        Lm = np.zeros((nyv, 2 * R + 1), np.uint8); Lm[Yo[order], u[order] + R] = labs[order]
        h_, w_ = sd['im'].shape[:2]
        rr = np.arange(h_); cc = np.arange(w_)
        vy = np.floor((sd['bot'] - rr + 0.5) / f).astype(int); vu = np.round((cc - sd['uc']) / f).astype(int) + R
        oky = (vy >= 0) & (vy < nyv); oku = (vu >= 0) & (vu < Lm.shape[1])
        def up(G):
            out = np.zeros((h_, w_), G.dtype)
            out[np.ix_(oky, oku)] = G[np.ix_(vy[oky], vu[oku])]
            return out
        Limg = up(Lm)
        for l in range(1, 7):
            if not (pid == l).any(): continue
            sel = labs == l
            Fp = np.zeros_like(Lm, bool); Fp[Yo[sel], u[sel] + R] = True
            fp = up(Fp)
            if not fp.any(): continue
            fp = ndi.binary_dilation(fp, iterations=int(3 / max(f, 0.3)) + 3)
            ys_, xs_ = np.nonzero(fp)
            y0c, y1c, x0c, x1c = ys_.min(), ys_.max() + 1, xs_.min(), xs_.max() + 1
            crop = sd['im'][y0c:y1c, x0c:x1c].copy()
            own = (Limg[y0c:y1c, x0c:x1c] == l) & sd['m'][y0c:y1c, x0c:x1c]
            o = ndi.binary_erosion(own, iterations=1)
            if o.sum() < 12:
                fo = (Limg == l) & sd['m']
                col = sd['im'][fo].mean(0) if fo.any() else crop.reshape(-1, 3).mean(0)
                crop[:] = col.astype(np.uint8)
            else:
                crop = bleed(crop, o)
                bad = (fp[y0c:y1c, x0c:x1c] & ~o).astype(np.uint8)
                if bad.any():
                    inp = cv2.inpaint(crop, bad, 5, cv2.INPAINT_TELEA)
                    crop = np.where(o[:, :, None], crop, inp)
            tiles[(l, d)] = (crop, x0c, y0c)
    # 打包
    scl = 1.0   # 原圖解析度（約 300×580／張），放大沒有多出細節，只會讓檔案變大
    tiles = {q: (cv2.resize(t, (max(1, round(t.shape[1] * scl)), max(1, round(t.shape[0] * scl))), interpolation=cv2.INTER_CUBIC), x0, y0)
             for q, (t, x0, y0) in tiles.items()}
    order = sorted(tiles, key=lambda q: -tiles[q][0].shape[0])
    area = sum(t[0].shape[0] * t[0].shape[1] for t in tiles.values())
    Wt = int(2 ** np.ceil(np.log2(max(512, np.sqrt(area * 1.3)))))
    Wt = max(Wt, max(t[0].shape[1] for t in tiles.values()) + 8)
    pos = {}; x = y = rh = 0
    for q in order:
        t = tiles[q][0]; h, w = t.shape[:2]
        if x + w + 4 > Wt: x = 0; y += rh + 4; rh = 0
        pos[q] = (x, y); x += w + 4; rh = max(rh, h)
    Ht = int(2 ** np.ceil(np.log2(max(y + rh, 64))))
    atlas = np.zeros((Ht, Wt, 3), np.uint8); filled = np.zeros((Ht, Wt), bool)
    for q, (xo, yo) in pos.items():
        t = tiles[q][0]; atlas[yo:yo + t.shape[0], xo:xo + t.shape[1]] = t; filled[yo:yo + t.shape[0], xo:xo + t.shape[1]] = True
    atlas = bleed(atlas, filled)
    # 每個頂點八組 UV（往內縮一點，取樣不會落在輪廓線上）
    dI = 0.7
    Xi = X - N[:, 0] * dI; Zi = Z - N[:, 2] * dI; Yi = Y - np.where(N[:, 1] > 0.75, N[:, 1], 0) * dI
    UV = {}
    for d in DIRS:
        sd = src[d]; c, s = np.cos(np.radians(sd['phi'])), np.sin(np.radians(sd['phi']))
        col = sd['uc'] + (Xi * c - Zi * s) * f; row = sd['bot'] - (Yi + 0.5) * f
        U = np.zeros((len(Pm), 2), np.float32)
        for l in range(1, 7):
            sel = pid == l; q = (l, d)
            if not sel.any() or q not in tiles: continue
            t, x0c, y0c = tiles[q]; xo, yo = pos[q]
            cc = np.clip((col[sel] - x0c) * scl, 0.5, t.shape[1] - 0.5)
            rr = np.clip((row[sel] - y0c) * scl, 0.5, t.shape[0] - 0.5)
            U[sel, 0] = (xo + cc) / Wt; U[sel, 1] = (yo + rr) / Ht
        UV[d] = U
    UV5 = {'_UV5A': np.concatenate([UV[0], UV[-45]], 1), '_UV5B': np.concatenate([UV[-90], UV[-135]], 1),
           '_UV5C': np.concatenate([UV[180], UV[45]], 1), '_UV5D': np.concatenate([UV[90], UV[135]], 1)}
    # 關節：依各部位的實際形狀
    jp = {}
    for l, j in ((5, 6), (6, 7), (3, 4), (4, 5), (2, 3)):
        Q = Pm[pid == l]
        if len(Q) < 20: continue
        yl, yh = Q[:, 1].min(), Q[:, 1].max(); hh = yh - yl
        if l == 2:
            band = Q[Q[:, 1] <= yl + 0.12 * hh]; jp[j] = (float(band[:, 0].mean()), float(yl + 0.04 * hh), float(band[:, 2].mean()))
        else:
            band = Q[Q[:, 1] >= yh - 0.12 * hh]; jp[j] = (float(band[:, 0].mean()), float(yh - 0.06 * hh), float(band[:, 2].mean()))
    return dict(P=Pm.astype(np.float32), N=N.astype(np.float32), UV=UV[0], UV1=UV[-90], UV2=UV[180], UV5=UV5,
                F=faces.astype(np.uint32), OCC=None, joint_pos=jp, atlas=atlas, height=height_m, name=name, rig=rig,
                Fd=Fd, cxF=ix0, k=k_, y0=y0, float_up=float_up, proj=True,
                part_joint=np.array([PART_JOINT[int(v)] for v in pid], np.uint8) if parts else None,
                labels2d=L2, part_id=pid, phis=phis, views5=P5, calib=(0, 0), flipped=flipped, sil_iou=sil_iou)
