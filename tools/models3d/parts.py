"""人物：先分出身體各部位（頭、軀幹、左右手、左右腳）＋骨架，再依三視圖貼圖。

以前整個人是一塊網格，貼圖是「把三張圖整片投影上去」，手臂畫在身體上的那幾個像素就跟著投影到身體表面，
斜看、動作時都會露餡（身體上一條手臂的影子、手一舉身體被拉長）。現在：

1. 前視剪影 → 2D 部位圖：頭（脖子以上）、腳（胯下以下，左右分開）、手臂（腋下～肩膀、軀幹外側的部分，含手上拿的東西）、其他＝軀幹。
2. 雕刻好的體素依部位圖分成 6 塊，各自做網格（接縫處互相多長 2 格，轉動時不會裂開），每塊 100% 綁在自己的骨頭上（剛體），
   動作時不會有貼圖被拉長。
3. 貼圖：從前、後、左、右四個方向找「每個像素最前面是哪個部位」。每個部位在每個方向的貼圖，
   是原圖裡「這個部位自己看得到」的像素；被別的部位擋住的地方（例如手臂後面的身體）用周圍顏色補畫（inpaint）。
   所以身體上不會再出現手臂、手臂上也不會出現身體的花紋。
"""
import os, numpy as np, cv2
from scipy import ndimage as ndi
from skimage import measure
import fast_simplification

PART_NAMES = {1: 'torso', 2: 'head', 3: 'legL', 4: 'legR', 5: 'armL', 6: 'armR'}
PART_JOINT = {1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7}   # 0 Root,1 Hips,2 Spine,3 Head,4 LegL,5 LegR,6 ArmL,7 ArmR


def _center_iv(row, c):
    from recon import intervals
    iv = intervals(row)
    if not iv: return None
    for a, b in iv:
        if a <= c < b: return (a, b)
    return min(iv, key=lambda t: min(abs(t[0] - c), abs(t[1] - c)))


def front_labels(Fd, cxF, name, rig_opt=None, Sd=None, img=None, s=1.0, Hc=0, creature=False):
    """人形骨架偵測（前視＋側視剪影，體素格，y 由下往上）→ 2D 部位圖。左＝+x（前視圖的右邊）。

    - 腳：從腳底往上，身體中線是空的那一段＝兩腳之間，最上面＝胯下（裙子：裙襬）。
    - 脖子：頭（含頭髮）最寬處以下、肩膀以上，前視寬度＋側視深度加起來最窄的一列。
    - 手臂：肩膀以下、沿著身體兩側外緣往內一個手臂寬。手臂寬度優先用原圖的輪廓線（手臂和身體之間的黑線），
      找不到就用身高的比例。手臂的下端＝外緣突然往內收的地方（手掌以下是裙子、褲子）。
      手臂和身體之間有空隙的列，空隙外側整段都是手（含手上拿的東西）。
    """
    from recon import intervals
    ro = rig_opt or {}
    ny, nx = Fd.shape
    rows = np.nonzero(Fd.any(1))[0]
    bot, top = int(rows[0]), int(rows[-1]); H = top - bot
    # 身體中心：40～60% 高度中間那段的中點
    cs = []
    for r in range(int(bot + 0.4 * H), int(bot + 0.6 * H) + 1):
        iv = intervals(Fd[r])
        if iv:
            a, b = max(iv, key=lambda t: t[1] - t[0]); cs.append((a + b - 1) / 2)
    ic = int(round(np.median(cs))) if cs else int(round(cxF))
    # ---- 腳
    crotch = None
    if ro.get('legs') is not False:
        r = bot; started = False
        while r < bot + 0.55 * H:
            gap = not Fd[r, max(0, ic - 1):ic + 2].any()
            iv = intervals(Fd[r])
            lr = gap and any(b <= ic for a, b in iv) and any(a > ic for a, b in iv)
            if lr: started = True; crotch = r
            elif started: break
            elif r > bot + 0.15 * H: break
            r += 1
        if crotch is not None and crotch - bot < 0.08 * H: crotch = None
    # ---- 脖子
    def width(M, r, c):
        t = _center_iv(M[r], c)
        return (t[1] - t[0]) if t else 0
    cS = None
    if Sd is not None:
        srows = [r for r in range(int(bot + 0.4 * H), int(bot + 0.6 * H)) if Sd[r].any()]
        cS = int(np.median([np.mean(np.nonzero(Sd[r])[0]) for r in srows])) if srows else Sd.shape[1] // 2
    # 由頭頂往下：寬度先變大（頭、頭髮），下巴／脖子變窄，到肩膀又突然變寬。
    # 脖子＝變窄之後最窄的那列；沒有變窄（頭髮蓋到肩膀）但寬度突然超過頭寬 1.25 倍的地方＝肩膀。
    neck = None; hm = 0; mn = None; mnr = None
    for r in range(top, int(top - 0.5 * H), -1):
        w_ = width(Fd, r, ic)
        if r > top - 0.1 * H or mn is None and w_ >= 0.92 * hm:
            hm = max(hm, w_)
            if w_ > 1.25 * hm and hm > 0: break
            if w_ >= 0.92 * hm: continue
        if mn is None or w_ < mn: mn, mnr = w_, r
        if w_ > 1.25 * mn and mnr - r >= 2:
            neck = mnr; break
        if mn is not None and w_ > 1.25 * hm:
            neck = mnr; break
    if neck is None:
        # 寬度一路沒有先變窄：找寬度第一次超過頭寬 1.3 倍的列（肩膀），脖子在它上面一點
        for r in range(int(top - 0.12 * H), int(top - 0.5 * H), -1):
            if width(Fd, r, ic) > 1.3 * max(1, hm):
                neck = r + int(0.02 * H); break
    if neck is None or not (top - 0.48 * H <= neck <= top - 0.12 * H):
        # 怪物：臉常畫在身體上，找不到脖子就不分頭（頭和身體同一塊）
        neck = int(top - 0.33 * H) if not creature else top + 1
    if os.environ.get('DEBUG_NECK'): print(name, 'neck', round((top - neck) / H, 2))
    if creature and (ro.get('head') is False or not (0.15 * H <= top - neck <= 0.5 * H)): neck = top + 1
    sh = min(neck, top) - 0.03 * H
    L = np.zeros((ny, nx), np.uint8)
    L[Fd] = 1
    yy = np.arange(ny)[:, None]
    L[(yy > neck) & Fd] = 2
    # ---- 腳的標記
    if crotch is not None:
        tw = width(Fd, int(crotch) + 2, ic) / 2
        for r in range(bot, int(crotch) + 1):
            for a, b in intervals(Fd[r]):
                c = (a + b - 1) / 2
                if abs(c - ic) > max(tw, 0.12 * H) * 1.25: continue
                L[r, a:b] = 3 if c >= ic else 4
    # ---- 手臂
    has_arms = ro.get('arms') is not False
    arm_ok = False
    if has_arms and creature:
        # 怪物：只有和身體之間看得到空隙的才算手（貼著身體的觸手、翅膀、霧氣邊緣不切）
        lo_r = int((crotch if crotch is not None else bot) + 0.02 * H)
        hi_r = int(min(neck, top) - 0.02 * H)
        seen = {5: 0, 6: 0}
        for r in range(lo_r, hi_r + 1):
            ctr = _center_iv(Fd[r], ic)
            if ctr is None or not (ctr[0] <= ic < ctr[1]): continue
            for a, b in intervals(Fd[r]):
                if (a, b) == ctr: continue
                lab = 5 if a >= ctr[1] else 6
                L[r, a:b][L[r, a:b] == 1] = lab; seen[lab] += 1
        # 只留「夠大、接在身體上、沒有碰到地面」的整塊（煙霧邊的碎片、鳥居的柱子、拄地的權杖都不算手）
        tor = ndi.binary_dilation(L == 1, iterations=2)
        arm_ok = False
        for lab in (5, 6):
            cc, n = ndi.label(L == lab)
            for k in range(1, n + 1):
                cm = cc == k
                ys_ = np.nonzero(cm.any(1))[0]
                big = cm.sum() >= 0.012 * Fd.sum() and (ys_[-1] - ys_[0]) >= 0.12 * H
                ok = big and (cm & tor).any() and ys_[0] > bot + 0.06 * H
                if ok: arm_ok = True
                else: L[cm] = 1
        has_arms = False
    if has_arms:
        lum = None
        if img is not None:
            g = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY).astype(np.float32)
            dk = (g < 100).astype(np.float32)
            h_, w_ = dk.shape
            lum = cv2.resize(dk, (max(1, round(w_ * s)), max(1, round(h_ * s))), interpolation=cv2.INTER_AREA)[::-1][:ny] > 0.2
        aw0 = 0.085 * H
        r_lo = int((crotch if crotch is not None else bot + 0.3 * H) - 0.12 * H)
        for side in (1, -1):        # +1：+x（左手）
            lab = 5 if side > 0 else 6
            edges = {}; widths = {}
            for r in range(int(sh), max(bot, r_lo), -1):
                xs = np.nonzero(Fd[r])[0]
                if not len(xs): continue
                # 外緣：這一側最外面、而且和身體連著或在身體附近的像素
                e = xs.max() if side > 0 else xs.min()
                edges[r] = e
                aw = None
                if lum is not None:
                    for d_ in range(int(0.04 * H), int(0.15 * H)):
                        x_ = e - side * d_
                        if 0 <= x_ < nx and Fd[r, x_] and lum[r, x_]:
                            aw = d_; break
                widths[r] = aw
            if not edges: continue
            ws_ = [w for w in widths.values() if w is not None]
            awm = float(np.median(ws_)) if len(ws_) >= 5 else aw0
            awm = float(np.clip(awm, 0.05 * H, 0.13 * H))
            # 手臂下端：外緣距離中心的量，往下突然內收超過半個手臂寬的地方
            rs = sorted(edges, reverse=True)
            dist = np.array([side * (edges[r] - ic) for r in rs], float)
            end = rs[-1]
            for i in range(3, len(rs)):
                if rs[i] > sh - 0.12 * H: continue
                if dist[i - 3] - dist[i] > 0.5 * awm:
                    end = rs[i - 3]; break
            end = max(end, int(sh - 0.44 * H))     # 手臂（含手掌）最長約身高的 0.44
            # 每列的手臂寬度上下平滑（輪廓線偶爾斷掉、衣服花紋誤判），內側邊界才不會鋸齒狀
            wl = np.array([(widths.get(r) if widths.get(r) is not None and 0.6 * awm <= widths.get(r) <= 1.5 * awm else awm) for r in rs], float)
            wl = ndi.uniform_filter1d(ndi.median_filter(wl, 9, mode='nearest'), 5, mode='nearest')
            wsm = dict(zip(rs, wl))
            for r in rs:
                if r < end: break
                e = edges[r]
                # 有空隙：外側那段整段是手
                iv = intervals(Fd[r])
                outer = [t for t in iv if (t[0] > ic if side > 0 else t[1] <= ic) and not (t[0] <= ic < t[1])]
                ctr = _center_iv(Fd[r], ic)
                if outer and ctr is not None and (side > 0 and outer[-1][0] >= ctr[1] or side < 0 and outer[0][1] <= ctr[0]):
                    t = outer[-1] if side > 0 else outer[0]
                    L[r, t[0]:t[1]][L[r, t[0]:t[1]] == 1] = lab
                    continue
                w = wsm[r]
                a_, b_ = (int(e - w), e + 1) if side > 0 else (e, int(e + w) + 1)
                seg_ = L[r, max(0, a_):b_]
                seg_[seg_ == 1] = lab
            arm_ok = True
    info = dict(crotch=crotch, neck=neck, sh=sh, ic=ic, bot=bot, top=top, H=H, has_legs=crotch is not None, has_arms=arm_ok)
    return L, info


def frontmost(lab3, axis, rev):
    """沿某軸找第一個（rev=False：索引最大的）有東西的體素的部位編號。"""
    occ = lab3 > 0
    n = lab3.shape[axis]
    idx = np.arange(n)
    shape = [1, 1, 1]; shape[axis] = n
    ii = idx.reshape(shape)
    if rev:
        key = np.where(occ, n - ii, 0)
    else:
        key = np.where(occ, ii + 1, 0)
    am = key.argmax(axis)
    lab = np.take_along_axis(lab3, np.expand_dims(am, axis), axis).squeeze(axis)
    return np.where(occ.any(axis), lab, 0)


def part_mesh(m, vol, tris):
    md = ndi.binary_dilation(m, iterations=2) & vol
    v = np.pad(md.astype(np.float32), 2)
    v = ndi.gaussian_filter(v, 1.0)
    if v.max() < 0.45: return None
    verts, faces, _, _ = measure.marching_cubes(v, 0.42)
    verts -= 2
    from recon import drop_islands, taubin
    verts, faces = drop_islands(verts, faces, keep=0.08)
    red = 1 - min(1.0, tris / max(1, len(faces)))
    if red > 0.02:
        verts, faces = fast_simplification.simplify(verts.astype(np.float32), faces.astype(np.int32), red)
    verts = verts.astype(np.float64); faces = faces.astype(np.int64)[:, [0, 2, 1]]
    verts = taubin(verts, faces, it=6)
    return verts, faces


def build_parts(V, Hc, s, cxF, cxB, czv, nS, vol, Fd, height_m, name, tex, target_tris, float_up, rig, rig_opt=None, Sz=None, creature=False):
    from recon import smooth_normals, bleed
    nx, ny, nz = vol.shape
    L2, info = front_labels(Fd[:ny], cxF, name, rig_opt, Sd=Sz[:ny] if Sz is not None else None, img=V['front'][0], s=s, Hc=Hc, creature=creature)
    lab3 = np.where(vol, L2.T[:, :, None], 0).astype(np.uint8)
    lab3[vol & (lab3 == 0)] = 1
    tot = max(1, int(vol.sum()))
    Ps, Fs, PJ = [], [], []
    off = 0
    for l in range(1, 7):
        m = lab3 == l
        if m.sum() < 30: continue
        tris = max(300, int(target_tris * (m.sum() / tot) ** 0.85 * 1.15))
        r = part_mesh(m, vol, tris)
        if r is None: continue
        v, f = r
        Ps.append(v); Fs.append(f + off); PJ.append(np.full(len(v), l, np.int32)); off += len(v)
    verts = np.concatenate(Ps); faces = np.concatenate(Fs); pid = np.concatenate(PJ)
    X = verts[:, 0] - cxF; Y = verts[:, 1]; Z = verts[:, 2] - czv
    y0 = Y.min(); k = height_m / (Y.max() - y0)
    P = np.stack([X * k, (Y - y0) * k + float_up, Z * k], 1)
    N = smooth_normals(P, faces)

    # ---- 每個方向「最前面是哪個部位」（體素格）
    Lf = frontmost(lab3, 2, False).T      # (ny, nx)  鏡頭在 +z
    Lb = frontmost(lab3, 2, True).T       # 鏡頭在 -z
    Lsp = frontmost(lab3, 0, False)       # (ny, nz)  鏡頭在 +x
    Lsm = frontmost(lab3, 0, True)        # 鏡頭在 -x
    anyp = {l: (lab3 == l) for l in range(1, 7)}
    foot = {}
    for l, m in anyp.items():
        foot[l] = dict(f=m.any(2).T, b=m.any(2).T, sp=m.any(0), sm=m.any(0))

    imgs = {'f': V['front'][0], 'sp': V['side'][0], 'sm': V['side'][0], 'b': V['back'][0]}
    msks = {'f': V['front'][1], 'sp': V['side'][1], 'sm': V['side'][1], 'b': V['back'][1]}
    labs = {'f': Lf, 'b': Lb, 'sp': Lsp, 'sm': Lsm}

    def to_img(view, G):
        """體素格的 2D 圖 → 原圖裁切的像素格（最近鄰）。"""
        h, w = imgs[view].shape[:2]
        r = np.arange(h); c = np.arange(w)
        vy = np.clip(np.floor((Hc - r - 0.5) * s).astype(int), 0, G.shape[0] - 1)
        if view == 'f': vx = np.floor((c + 0.5) * s).astype(int)
        elif view == 'b': vx = np.floor(cxB + cxF - (c + 0.5) * s).astype(int)
        else: vx = np.floor(nS - 1 - (c + 0.5) * s + 0.5).astype(int)
        ok = (vx >= 0) & (vx < G.shape[1])
        out = np.zeros((h, w), G.dtype)
        out[:, ok] = G[vy][:, vx[ok]]
        return out

    # ---- 每個部位 × 每個方向的貼圖（被擋住的地方補畫）
    sc = tex / Hc
    tiles = {}
    for l in range(1, 7):
        if not (pid == l).any(): continue
        for vw in ('f', 'b', 'sp', 'sm'):
            fp = to_img(vw, foot[l][vw].astype(np.uint8)) > 0
            if not fp.any(): continue
            own = (to_img(vw, labs[vw]) == l) & msks[vw]
            fp = ndi.binary_dilation(fp, iterations=int(4 / max(s, 1e-3)) + 2)
            ys, xs = np.nonzero(fp)
            y0c, y1c, x0c, x1c = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
            crop = imgs[vw][y0c:y1c, x0c:x1c].copy()
            o = ndi.binary_erosion(own[y0c:y1c, x0c:x1c], iterations=1)
            if o.sum() < 20:
                # 這個方向完全看不到這個部位：拿正面看得到的顏色平均值
                fo = (to_img('f', Lf) == l) & msks['f']
                col = V['front'][0][fo].mean(0) if fo.any() else crop.reshape(-1, 3).mean(0)
                crop[:] = col.astype(np.uint8)
            else:
                crop = bleed(crop, o)
                bad = (fp[y0c:y1c, x0c:x1c] & ~o).astype(np.uint8)
                sm = cv2.resize(crop, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
                bm = cv2.resize(bad, (sm.shape[1], sm.shape[0]), interpolation=cv2.INTER_NEAREST)
                inp = cv2.inpaint(sm, bm, 6, cv2.INPAINT_TELEA)
                inp = cv2.resize(inp, (crop.shape[1], crop.shape[0]), interpolation=cv2.INTER_LINEAR)
                crop = np.where(o[:, :, None], crop, inp)
            t = cv2.resize(crop, (max(1, round(crop.shape[1] * sc)), max(1, round(crop.shape[0] * sc))), interpolation=cv2.INTER_AREA)
            tiles[(l, vw)] = (t, x0c, y0c)
    # ---- 打包成一張貼圖（由高到矮排成一列一列）
    order = sorted(tiles, key=lambda q: -tiles[q][0].shape[0])
    Wt = int(2 ** np.ceil(np.log2(max(512, np.sqrt(sum(t[0].shape[0] * t[0].shape[1] for t in tiles.values()) * 1.35)))))
    Wt = max(Wt, max(t[0].shape[1] for t in tiles.values()) + 8)
    pos = {}; x = y = rh = 0
    for q in order:
        t = tiles[q][0]; h, w = t.shape[:2]
        if x + w + 4 > Wt: x = 0; y += rh + 4; rh = 0
        pos[q] = (x, y); x += w + 4; rh = max(rh, h)
    Ht = y + rh
    Ht = int(2 ** np.ceil(np.log2(max(Ht, 64))))
    atlas = np.zeros((Ht, Wt, 3), np.uint8)
    filled = np.zeros((Ht, Wt), bool)
    for q, (xo, yo) in pos.items():
        t = tiles[q][0]; atlas[yo:yo + t.shape[0], xo:xo + t.shape[1]] = t; filled[yo:yo + t.shape[0], xo:xo + t.shape[1]] = True
    atlas = bleed(atlas, filled)

    # ---- 每個頂點的三組 UV（前、側、背），指到自己部位的那塊貼圖
    d = 0.009 * Hc * s
    ny_ = np.where(N[:, 1] > 0.75, N[:, 1], 0.0)
    Xi, Yi, Zi = X - N[:, 0] * d, Y - ny_ * d, Z - N[:, 2] * d
    row = Hc - Yi / s
    cols = {'f': (Xi + cxF) / s, 'b': (cxB - Xi) / s, 's': (nS - 1 - (Zi + czv)) / s}
    UVs = []
    for w in ('f', 's', 'b'):
        U = np.zeros((len(P), 2), np.float32)
        for l in range(1, 7):
            sel = pid == l
            if not sel.any(): continue
            for vw in ((('sp', 'sm')) if w == 's' else (w,)):
                q = (l, vw)
                if w == 's':
                    s2 = sel & ((N[:, 0] >= 0) if vw == 'sp' else (N[:, 0] < 0))
                    if q not in tiles: q = (l, 'sm' if vw == 'sp' else 'sp')
                else:
                    s2 = sel
                if q not in tiles or not s2.any():
                    continue
                t, x0c, y0c = tiles[q]; xo, yo = pos[q]
                cc = np.clip((cols[w][s2] - x0c) * sc, 0.5, t.shape[1] - 0.5)
                rr = np.clip((row[s2] - y0c) * sc, 0.5, t.shape[0] - 0.5)
                U[s2, 0] = (xo + cc) / Wt; U[s2, 1] = (yo + rr) / Ht
        UVs.append(U)
    # ---- 關節位置：依各部位的實際形狀（手：最上面那圈的中心＝肩膀；腳：最上面＝髖；頭：最下面＝脖子）
    jp = {}
    for l, j in ((5, 6), (6, 7), (3, 4), (4, 5), (2, 3)):
        Q = P[pid == l]
        if len(Q) < 20: continue
        yl, yh = Q[:, 1].min(), Q[:, 1].max(); hh = yh - yl
        if l == 2:
            band = Q[Q[:, 1] <= yl + 0.12 * hh]; jp[j] = (float(band[:, 0].mean()), float(yl + 0.04 * hh), float(band[:, 2].mean()))
        else:
            band = Q[Q[:, 1] >= yh - 0.12 * hh]; jp[j] = (float(band[:, 0].mean()), float(yh - 0.06 * hh), float(band[:, 2].mean()))
    return dict(P=P.astype(np.float32), N=N.astype(np.float32), UV=UVs[0], UV1=UVs[1], UV2=UVs[2], F=faces.astype(np.uint32), OCC=None, joint_pos=jp,
                atlas=atlas, height=height_m, name=name, rig=rig, Fd=Fd, k=k, cxF=cxF, y0=y0, float_up=float_up, proj=True,
                part_joint=np.array([PART_JOINT[int(v)] for v in pid], np.uint8), labels2d=L2, part_id=pid)
