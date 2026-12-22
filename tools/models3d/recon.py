"""三視圖（前、側、背）→ 有貼圖、有骨架動畫的 3D 模型（.glb）。

做法：
1. 去背得到三張遮罩，對齊腳底、用同一個比例。
2. 「視覺外殼」雕刻：一個體素要同時落在前視、側視、背視的剪影裡才保留；
   每一層再用橢圓截面修圓，讓頭、身體、四肢是圓的而不是方的。
3. Marching cubes 取表面、刪碎片、減面、繞向翻成朝外、Taubin 平滑去階梯紋。
4. 依視角投影（build_proj）：貼圖＝三張原圖拼起來；每個頂點三組 UV（前／側／背），
   再沿投影方向檢查體素遮擋，被擋住的頂點用周圍看得到的顏色擴散補上（_OCCF/_OCCS/_OCCB）。
   遊戲 shader 依鏡頭方向只取其中一組（見 references/runtime.js 的 applyViewProj）。
5. 綁骨架與動畫在 rig.py。
"""
import os as _os
DEBUG_LEGS = bool(_os.environ.get("DEBUG_LEGS"))
import numpy as np, cv2, io
from scipy import ndimage as ndi
from skimage import measure
import fast_simplification
from gltf import GLB

# ---------------------------------------------------------------- 視圖準備
def crop_view(im, mask, box):
    x0, y0, x1, y1 = box
    return im[y0:y1, x0:x1].copy(), mask[y0:y1, x0:x1].copy()

def bbox(m):
    ys, xs = np.nonzero(m)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1

def intervals(row):
    """一列布林 → [(起, 迄)] 連續區段。"""
    d = np.diff(np.concatenate([[0], row.astype(np.int8), [0]]))
    s = np.nonzero(d == 1)[0]; e = np.nonzero(d == -1)[0]
    return list(zip(s, e))

def interval_maps(row, n):
    """每個位置所在區段的中心、半寬（不在區段內為 nan）。"""
    c = np.full(n, np.nan); r = np.full(n, np.nan)
    for s, e in intervals(row):
        c[s:e] = (s + e - 1) / 2; r[s:e] = max(0.5, (e - s) / 2)
    return c, r

# ---------------------------------------------------------------- 雕刻
def carve(F, S, B, p=2.4, limb=0.45, limb_k=1.25, cx0=None, cz0=None, tube=True, Sdark=None):
    """F、B：(ny, nx) 前／背（背已左右翻回前視座標）；S：(ny, nz) 側視（+z＝正面）。回傳 (nx, ny, nz) 佔據量。

    每一列：前視的區段（身體、手臂、手上的東西）和側視的區段要「配對」才長出體積。
    以前是前視每段 × 側視每段全部配對：手上拿的鑰匙、權杖、槳，在前視圖在身體旁邊、在側視圖在身體前面，
    全部配對就會多長出兩片「鬼影」（身體旁邊一片、身體前面一片）。現在：
      - 身體（前視含中心那段）× 側視主體
      - 側視在身體「前面」的細段（手上的東西）× 前視身體旁的細段（寬度相近的那段；左右對稱的兩段＝雙手，都配）
      - 側視在身體後面的段（馬尾、背包、尾巴）× 前視身體，寬度限制成圓柱
      - 前視沒配到的細段（垂在身旁的手臂）× 側視主體，深度限制成圓柱
    """
    ny, nx = F.shape; nz = S.shape[1]
    vol = np.zeros((nx, ny, nz), np.float32)
    X = np.arange(nx)[:, None]; Z = np.arange(nz)[None, :]
    def split_bridges(M, k=4):
        n_, w_ = M.shape
        gap = np.zeros_like(M)
        for y in range(n_):
            xs = np.nonzero(M[y])[0]
            if len(xs) > 1:
                gap[y, xs[0]:xs[-1] + 1] = ~M[y, xs[0]:xs[-1] + 1]
        up = np.zeros_like(M); dn = np.zeros_like(M)
        for d in range(1, k + 1):
            up[d:] |= gap[:-d]; dn[:-d] |= gap[d:]
        return M & ~(up & dn)
    F = split_bridges(F & B); B = np.ones_like(F); S = split_bridges(S)

    def blob(fa, fb, sa, sb, cap_x=None, cap_z=None):
        cx = (fa + fb - 1) / 2; rx = max(0.5, (fb - fa) / 2)
        cz = (sa + sb - 1) / 2; rz = max(0.5, (sb - sa) / 2)
        if cap_x is not None: rx = min(rx, cap_x)
        if cap_z is not None: rz = min(rz, cap_z)
        if rx < limb * rz: rz = min(rz, rx * limb_k)   # 細長的東西（手臂、棍子）做成圓柱，不是板子
        val = np.abs((X - cx) / rx) ** p + np.abs((Z - cz) / rz) ** p
        m = np.zeros((nx, nz), bool)
        m[fa:fb, sa:sb] = (val <= 1.0)[fa:fb, sa:sb]
        return m

    # 軀幹在身高 35%～65% 之間的半寬 W0、半深 D0。每一列的段，中心落在軀幹範圍外的＝「旁邊的東西」
    # （前視：手臂、手上的東西；側視：手上的東西、馬尾、背包），其他（腳、裙子、帽子）都算身體。
    def half_size(M, c0):
        rows = [y for y in range(ny) if M[y].any()]
        if not rows or c0 is None: return 1e9
        lo, hi = rows[0], rows[-1]; v = []
        for y in range(int(lo + 0.35 * (hi - lo)), int(lo + 0.65 * (hi - lo)) + 1):
            for a_, b_ in intervals(M[y]):
                if a_ <= c0 < b_: v.append((b_ - a_) / 2)
        return float(np.median(v)) if v else 1e9
    # 身體中心：不能用外框中心（手上的槳、權杖會把它拉偏到兩腳之間）。用身高 40%～60% 每列最寬那段的中心中位數
    def body_center(M, c0):
        rows = [y for y in range(ny) if M[y].any()]
        if not rows: return c0
        lo, hi = rows[0], rows[-1]; v = []
        for y in range(int(lo + 0.4 * (hi - lo)), int(lo + 0.6 * (hi - lo)) + 1):
            iv = intervals(M[y])
            if iv:
                a_, b_ = max(iv, key=lambda t: t[1] - t[0]); v.append((a_ + b_ - 1) / 2)
        return float(np.median(v)) if v else c0
    cx0 = body_center(F, cx0); cz0 = body_center(S, cz0)
    W0 = half_size(F, cx0); D0 = half_size(S, cz0)
    def split(iv, c0, R):
        if c0 is None: return iv, []
        mid = lambda t: (t[0] + t[1] - 1) / 2
        return [t for t in iv if abs(mid(t) - c0) <= 1.1 * R], [t for t in iv if abs(mid(t) - c0) > 1.1 * R]

    # 每個像素在剪影裡「垂直方向連續多長」：橫著伸出去的東西（稻草人的手、平舉的棍子、環繞的燈籠）很薄，
    # 它的深度（前視）或寬度（側視）就限制成和自己的粗細差不多＝圓棍，不會被身體的深度撐成一整片橫板。
    def vrun(M):
        R = np.zeros(M.shape, np.float32)
        for c in range(M.shape[1]):
            col = M[:, c]; y = 0
            while y < len(col):
                if col[y]:
                    e = y
                    while e < len(col) and col[e]: e += 1
                    R[y:e, c] = e - y; y = e
                else: y += 1
        return R
    RF = vrun(F); RS = vrun(S)
    rows_ = np.nonzero(F.any(1))[0]; ylo, yhi = (rows_[0], rows_[-1]) if len(rows_) else (0, ny)
    # 雙腿：側視圖裡兩隻腳疊在一起（或分開），以前每隻 3D 腳都拿「兩隻腳合起來」的深度，
    # 側面原圖投影上去，遠的那隻腳的輪廓線就畫在近的這隻腳中間（腳上一條黑線）。
    # 改成：找出側視圖裡兩腳之間的輪廓線，把深度切成「近腳」「遠腳」各自的範圍；逐列結果再上下平滑，腳才不會一節一節。
    # 側視圖畫的是 +x 那一側 → 前視 x 較大的那隻是近腳。
    legz = {}
    if Sdark is not None:
        w = lambda t: t[1] - t[0]
        near_hi = None; raw = {}
        for y in range(ylo, int(ylo + 0.5 * (yhi - ylo)) + 1):
            if not F[y].any() or not S[y].any(): continue
            FB, _ = split(intervals(F[y]), cx0, W0)
            legs = [t for t in FB if w(t) < 1.1 * W0]
            if not (len(FB) == 2 and len(legs) == 2): continue
            fl, fr = sorted(legs)
            lw = max(w(fl), w(fr))
            # 真的是左右兩腳：寬度差不多、分別在身體中線兩側（不是腳＋旁邊的槳、拐杖）
            mid = lambda t: (t[0] + t[1] - 1) / 2
            if max(w(fl), w(fr)) > 1.7 * min(w(fl), w(fr)) or not (mid(fl) < cx0 < mid(fr)) \
               or abs(mid(fl) - cx0) > 1.0 * W0 or abs(mid(fr) - cx0) > 1.0 * W0: continue
            sv = [t for t in intervals(S[y]) if w(t) >= 0.5 * lw]
            if len(sv) == 1 and w(sv[0]) > 1.35 * lw:
                a, b = sv[0]
                dk = [z for z in range(a + 2, b - 2) if Sdark[y, z] and min(z - a, b - z) >= 0.25 * (b - a)]
                if not dk: continue
                pz = min(dk, key=lambda z: abs(z - (a + b) / 2))
                lo_, hi_ = (a, pz), (pz + 1, b)
                hn = (w(hi_) >= w(lo_)) if (near_hi is None or abs(w(hi_) - w(lo_)) > 0.25 * (b - a)) else near_hi
                near_hi = hn
                near = hi_ if hn else lo_
                nw = max(2, w(near))
                far = (a, min(b, a + nw)) if hn else (max(a, b - nw), b)
            elif len(sv) == 2:
                lo_, hi_ = sorted(sv)
                hn = near_hi if near_hi is not None else w(hi_) >= w(lo_)
                near, far = (hi_, lo_) if hn else (lo_, hi_)
            else:
                continue
            cr = lambda t: ((t[0] + t[1] - 1) / 2, max(0.5, (t[1] - t[0]) / 2))
            raw[y] = (fl, fr, cr(near), cr(far))
        if DEBUG_LEGS: print("legs raw rows", len(raw), sorted(raw)[:3], sorted(raw)[-3:] if raw else None, ylo, yhi)
        if len(raw) >= 4:
            ys = sorted(raw); arr = np.array([[*raw[k][2], *raw[k][3]] for k in ys])
            sm = np.stack([ndi.median_filter(arr[:, i], size=9, mode='nearest') for i in range(4)], 1)
            sm = np.stack([ndi.uniform_filter1d(sm[:, i], 5, mode='nearest') for i in range(4)], 1)
            # 中間沒切到的列（輪廓線斷掉）內插；上下沒切到的（大腿被褲管陰影蓋住）沿用最近的值，腳才不會在膝蓋折一節
            # 只用在「腳底～切到的最高列再往上一點」這段連續的雙腳區（不會跑到手上的燈籠、槳那一列）
            top = min(int(ylo + 0.55 * (yhi - ylo)), ys[-1] + int(0.06 * (yhi - ylo)))
            if ys[0] > ylo + 0.12 * (yhi - ylo): ys = []
            for y in (range(ylo, top + 1) if len(ys) else []):
                FB, _ = split(intervals(F[y]), cx0, W0) if F[y].any() else ([], [])
                legs = [t for t in FB if w(t) < 1.1 * W0]
                if not (len(FB) == 2 and len(legs) == 2): continue
                mid = lambda t: (t[0] + t[1] - 1) / 2
                a_, b_ = sorted(legs)
                if not (mid(a_) < cx0 < mid(b_)) or max(w(a_), w(b_)) > 1.7 * min(w(a_), w(b_)): continue
                v = [np.interp(y, ys, sm[:, i]) for i in range(4)]
                fl, fr = sorted(legs)
                legz[y] = (fl, fr, (v[0], v[1]), (v[2], v[3]))
    for y in range(ny):
        f = F[y]
        if not f.any() or not S[y].any():
            continue
        FB, FO = split(intervals(f), cx0, W0)
        SB, SO = split(intervals(S[y]), cz0, D0)
        if not FB: FB, FO = FO, []
        if not SB: SB, SO = SO, []
        w = lambda t: t[1] - t[0]
        mF = max(FB, key=w); mS = max(SB, key=w)
        occ = np.zeros((nx, nz), bool)
        for fb in FB:
            for sb in SB:
                if fb is mF and sb is mS: occ |= blob(*fb, *sb)
                elif sb is mS: occ |= blob(*fb, *sb)                                  # 手臂、腿 × 身體深度（細的會自動變圓柱）
                elif fb is mF:
                    # 前視這一列身體和手上的大東西連成一段（奶奶手上的燈籠）：側視多出來的那段放在「凸出軀幹的那一邊」，
                    # 不是放在整段的中間（會變成橫過身體的一條板子）
                    pr_r = fb[1] - (cx0 + 1.1 * W0); pr_l = (cx0 - 1.1 * W0) - fb[0]
                    if max(pr_r, pr_l) >= 0.4 * w(sb) and abs((sb[0] + sb[1]) / 2 - cz0) > 0.5 * D0:
                        xa, xb = (int(cx0 + 1.1 * W0 - 0.2 * w(sb)), fb[1]) if pr_r >= pr_l else (fb[0], int(cx0 - 1.1 * W0 + 0.2 * w(sb)) + 1)
                        occ |= blob(max(fb[0], xa), min(fb[1], xb), *sb)
                    else:
                        occ |= blob(*fb, *sb, cap_x=max(0.5, w(sb) / 2) * 1.3)  # 馬尾、背包 × 身體寬度 → 圓柱
        usedF = set(); usedS = set(); occ2 = np.zeros((nx, nz), bool)   # 前視旁邊 × 側視旁邊（手上的東西）配對成功的：位置已確定，不套圓棍限制
        for j, so in enumerate(SO):
            cand = sorted(range(len(FO)), key=lambda k: abs(w(FO[k]) - w(so)) / max(w(FO[k]), w(so)))
            cand = [k for k in cand if max(w(FO[k]), w(so)) <= 4 * min(w(FO[k]), w(so))]
            if not cand and len(FO) == 1: cand = [0]
            if cand:
                occ2 |= blob(*FO[cand[0]], *so); usedF.add(cand[0]); usedS.add(j)
        for k, fo in enumerate(FO):
            if k not in usedF:   # 手上的東西只出現在前視：放在身體深度中央，做成圓的
                occ |= blob(*fo, *mS, cap_z=max(0.5, w(fo) / 2) * 1.25)
        for j, so in enumerate(SO):
            if j not in usedS:   # 只出現在側視：放在身體寬度中央，做成圓的
                # 但前視這一列身體和手上的大東西連成一段（奶奶的燈籠）：放到凸出軀幹的那一邊
                pr_r = mF[1] - (cx0 + 1.1 * W0); pr_l = (cx0 - 1.1 * W0) - mF[0]
                if max(pr_r, pr_l) >= 0.35 * w(so):
                    xa, xb = (int(cx0 + 1.1 * W0 - 0.1 * w(so)), mF[1]) if pr_r >= pr_l else (mF[0], int(cx0 - 1.1 * W0 + 0.1 * w(so)) + 1)
                    occ2 |= blob(max(mF[0], xa), min(mF[1], xb), *so)
                else:
                    occ |= blob(*mF, *so, cap_x=max(0.5, w(so) / 2) * 1.25)
        lr = legz.get(y)
        if lr is not None:
            fl, fr, (nc, nr), (fc, fr_) = lr
            sm_ = S[y][None, :]
            bn = blob(*fr, int(round(nc - nr)), int(round(nc + nr)) + 1) & sm_
            bf = blob(*fl, int(round(fc - fr_)), int(round(fc + fr_)) + 1) & sm_
            # 切出來的腳要真的落在側視剪影裡，否則（平滑後跑出剪影）這一列維持原本的做法
            if bn.sum() >= 0.5 * (w(fr) * nr * 2) * 0.6 and bf.sum() >= 0.5 * (w(fl) * fr_ * 2) * 0.6:
                for t in (fl, fr): occ[t[0]:t[1], :] = False
                occ |= bn | bf
        occ &= f[:, None] & S[y][None, :]
        if tube:
            zc = (mS[0] + mS[1] - 1) / 2; xc = (mF[0] + mF[1] - 1) / 2
            if abs(zc - cz0) > 1.15 * D0: zc = cz0     # 這一列沒有身體（只有頭上的燈籠等）：以身體中心為準
            if abs(xc - cx0) > 1.15 * W0: xc = cx0
            outX = np.abs(np.arange(nx) - cx0) > 1.15 * W0
            capZ = np.maximum(1.6, RF[y] * 0.6 + 0.6)
            okX = ~outX[:, None] | (np.abs(Z - zc) <= capZ[:, None])
            outZ = np.abs(np.arange(nz) - cz0) > 1.15 * D0
            capX = np.maximum(1.6, RS[y] * 0.6 + 0.6)
            okZ = ~outZ[None, :] | (np.abs(X - xc) <= capX[None, :])
            occ &= okX & okZ
        occ |= occ2 & f[:, None] & S[y][None, :]
        vol[:, y, :] = occ
    return vol

# 舊版雕刻（前視每段 × 側視每段全部配對）：四足動物（側視四隻腳、前視兩隻腳）用這個比較完整
def carve_legacy(F, S, B, p=2.4, limb=0.45, limb_k=1.25):
    """F、B：(ny, nx) 前／背（背已左右翻回前視座標）；S：(ny, nz) 側視。回傳 (nx, ny, nz) 佔據量。"""
    ny, nx = F.shape; nz = S.shape[1]
    vol = np.zeros((nx, ny, nz), np.float32)
    for y in range(ny):
        f = F[y] & B[y]
        if not f.any() or not S[y].any():
            continue
        cx, rx = interval_maps(f, nx)
        cz, rz = interval_maps(S[y], nz)
        # 側視同一列有好幾段（馬尾、背包、尾巴跟頭／身體分開）：只有最大段用整個寬度，
        # 其他段做成跟自己厚度差不多寬的圓柱，不會長出一片和頭一樣寬的板子
        ivs = intervals(S[y]); main = np.zeros(nz, bool)
        if ivs:
            a, b = max(ivs, key=lambda t: t[1] - t[0]); main[a:b] = True
        X = np.arange(nx)[:, None]; Z = np.arange(nz)[None, :]
        RX = rx[:, None]; RZ = rz[None, :]
        RX = np.where(main[None, :], RX, np.minimum(RX, RZ * 1.3))
        RZe = np.where(RX < limb * RZ, np.minimum(RZ, RX * limb_k), RZ)
        val = np.abs((X - cx[:, None]) / RX) ** p + np.abs((Z - cz[None, :]) / RZe) ** p
        ins = (val <= 1.0) & f[:, None] & S[y][None, :]
        vol[:, y, :] = np.where(np.isnan(val), 0, ins)
    return vol

# 純視覺外殼＋3D 開運算：盤繞的蛇、翅膀、彎曲的身體（前／側每列有很多段、不是「身體＋手臂」的結構）
# 用逐列超橢圓配對會在每一圈的上下緣長出一片片橫向薄板；改成三視圖直接交集，再用球形開運算把
# 比 open_r 還薄的板子、尖刺去掉（真正的身體、尾巴比它粗，會留下來），最後高斯模糊讓截面變圓。
def carve_hull(F, S, B, open_r=3, round_r=2, blur=1.0):
    ny, nx = F.shape; nz = S.shape[1]
    f = (F & B).T[:, :, None]          # (nx, ny, 1)
    vol = np.broadcast_to(f, (nx, ny, nz)) & np.broadcast_to(S[None, :, :], (nx, ny, nz))
    if open_r > 0:
        r = open_r; g = np.mgrid[-r:r + 1, -r:r + 1, -r:r + 1]
        ball = (g ** 2).sum(0) <= r * r + 0.5
        vol = ndi.binary_opening(vol, structure=ball)
    if round_r > 0:
        r = round_r; g = np.mgrid[-r:r + 1, -r:r + 1, -r:r + 1]
        ball = (g ** 2).sum(0) <= r * r + 0.5
        # 稍微磨圓：腐蝕後膨脹回來的距離較小（方形外殼的稜角變圓）
        vol = ndi.binary_opening(vol, structure=ball)
    return vol.astype(np.float32)

# ---------------------------------------------------------------- 主流程
def prep(img, m, Hpx, pad):
    """把一張視圖放到統一高度的畫布上：腳底（遮罩下緣）對齊，水平以外框中心為中心。"""
    x0, y0, x1, y1 = bbox(m)
    top = y1 - Hpx
    X0, X1, Y0, Y1 = x0 - pad, x1 + pad, top - pad, y1 + pad
    H, W = m.shape
    cm = np.zeros((Y1 - Y0, X1 - X0), bool); ci = np.zeros((Y1 - Y0, X1 - X0, 3), np.uint8)
    sy0, sy1, sx0, sx1 = max(Y0, 0), min(Y1, H), max(X0, 0), min(X1, W)
    cm[sy0 - Y0:sy1 - Y0, sx0 - X0:sx1 - X0] = m[sy0:sy1, sx0:sx1]
    ci[sy0 - Y0:sy1 - Y0, sx0 - X0:sx1 - X0] = img[sy0:sy1, sx0:sx1]
    return ci, cm, (x0 + x1) / 2 - X0

def build(views, height_m, rig='human', name='model', target_tris=7000, ny=150, tex=1024, float_up=0.0, p=2.4, side_left=None, proj=True, legacy=False, hull=None, legsplit=True, parts=False, rig_opt=None):
    """views: dict front/side/back → (rgb, mask)。回傳網格、貼圖等資料。
    側視圖統一成「臉朝左」；朝右的自動左右翻轉（side_left 可強制指定）。"""
    # 背視圖應該是正面的鏡像（拿在右手的東西，背面看在左邊）。有些圖是直接照抄正面（沒有鏡像）：
    # 這種情況直接拿去鏡像對齊，正、背交集會把身體挖空。比較兩種對齊方式，抄的就先左右翻回來。
    def _norm(m):
        x0_, y0_, x1_, y1_ = bbox(m)
        return cv2.resize(m[y0_:y1_, x0_:x1_].astype(np.uint8), (96, 128), interpolation=cv2.INTER_AREA) > 0
    fN = _norm(views['front'][1]); bN = _norm(views['back'][1])
    iou = lambda a, b: (a & b).sum() / max(1, (a | b).sum())
    i_mir, i_copy = iou(fN, bN[:, ::-1]), iou(fN, bN)
    back_ok = True
    if i_copy > i_mir + 0.04:
        bi, bm = views['back']
        views = dict(views, back=(bi[:, ::-1].copy(), bm[:, ::-1].copy()))
    if max(i_mir, i_copy) < 0.55:
        back_ok = False
    if side_left is None:
        side_left, _ = side_faces_left(views)
    if not side_left:
        si, sm = views['side']
        views = dict(views, side=(si[:, ::-1].copy(), sm[:, ::-1].copy()))
    Hpx = max(bbox(v[1])[3] - bbox(v[1])[1] for v in views.values())
    s = ny / Hpx
    pad = int(3 / s) + 2
    V = {k: prep(*views[k], Hpx, pad) for k in ('front', 'side', 'back')}
    Hc = V['front'][1].shape[0]

    def down(m):
        h, w = m.shape
        return cv2.resize(m.astype(np.float32), (max(1, round(w * s)), max(1, round(h * s))), interpolation=cv2.INTER_AREA)[::-1] > 0.38
    Fd, Sd, Bd = (down(V[k][1]) for k in ('front', 'side', 'back'))
    nyv = min(Fd.shape[0], Sd.shape[0], Bd.shape[0])
    Fd, Sd, Bd = Fd[:nyv], Sd[:nyv], Bd[:nyv]
    cxF = V['front'][2] * s; cxB = V['back'][2] * s; cxS = V['side'][2] * s
    nx = Fd.shape[1]
    # 背視：世界 x = cxB - 欄 → 轉到前視欄位
    Bal = np.zeros_like(Fd)
    for i in range(nx):
        c = int(round(cxB - (i - cxF)))
        if 0 <= c < Bd.shape[1]:
            Bal[:, i] = Bd[:, c]
    Bal |= ~Fd
    if not back_ok: Bal[:] = True
    # 側視：欄 c 往右 = -z；z 索引 k = nS-1-c
    nS = Sd.shape[1]
    Sz = Sd[:, ::-1]
    czv = nS - 1 - cxS
    if hull is not None:
        vol = carve_hull(Fd, Sz, Bal, **{k_: v_ for k_, v_ in hull.items() if k_ != 'blur'})
    else:
        # 側視圖的輪廓線（深色）對到體素格：用來切開疊在一起的兩隻腳
        lum = cv2.cvtColor(V['side'][0], cv2.COLOR_RGB2GRAY)
        dk = ((lum < 105) & V['side'][1]).astype(np.float32)
        h_, w_ = dk.shape
        Sdark = (cv2.resize(dk, (max(1, round(w_ * s)), max(1, round(h_ * s))), interpolation=cv2.INTER_AREA)[::-1] > 0.16)[:nyv, ::-1]
        vol = carve_legacy(Fd, Sz, Bal, p=p) if legacy else carve(Fd, Sz, Bal, p=p, cx0=cxF, cz0=czv, Sdark=Sdark if legsplit else None)
    # 逐列配對偶爾某幾列分類不同（手上的燈籠和手臂連在一起那幾列），會切成一條條橫紋：
    # 垂直方向閉運算補起 8 列以內的縫，但只補在前、側剪影都有的地方
    if hull is None:
        vb = vol > 0.5
        vc = ndi.binary_closing(vb, structure=np.ones((1, 9, 1), bool))
        vc &= Fd.T[:, :, None] & Sz[None, :, :] & Bal.T[:, :, None]
        vol = (vb | vc).astype(np.float32)
    if parts:
        # 人物：分部位建模＋剛體骨架＋部位各自的貼圖（見 parts.py）
        from parts import build_parts
        return build_parts(V, Hc, s, cxF, cxB, czv, nS, vol > 0.5, Fd, height_m, name, tex, target_tris, float_up, rig, rig_opt, Sz=Sz, creature=parts == 'creature')
    vol = np.pad(vol, 2)
    vol = ndi.gaussian_filter(vol, (hull or {}).get('blur', 1.0))
    verts, faces, _, _ = measure.marching_cubes(vol, 0.5 if hull is not None else 0.42)
    verts -= 2
    verts, faces = drop_islands(verts, faces)
    red = 1 - min(1.0, target_tris / max(1, len(faces)))
    if red > 0.02:
        verts, faces = fast_simplification.simplify(verts.astype(np.float32), faces.astype(np.int32), red)
    verts = verts.astype(np.float64); faces = faces.astype(np.int64)
    # marching cubes 的三角形繞向在我們的座標軸裡是朝內的：翻轉成朝外（逆時針＝正面），
    # 否則背面剔除會畫到模型內側的遠端牆面，前面有東西時看起來像透明
    faces = faces[:, [0, 2, 1]]
    # 輕微 Taubin 平滑：每一層剖面各自算，表面會有一圈圈的階梯紋；平滑掉但不縮小體積
    verts = taubin(verts, faces, it=6)
    X = verts[:, 0] - cxF; Y = verts[:, 1]; Z = verts[:, 2] - czv
    y0 = Y.min(); k = height_m / (Y.max() - y0)
    P = np.stack([X * k, (Y - y0) * k + float_up, Z * k], 1)

    if proj:
        return build_proj(V, Hc, s, cxF, cxB, czv, nS, P, faces, X, Y, Z, k, y0, tex, height_m, name, rig, Fd, float_up,
                          occ=vol > 0.5, vpad=verts + 2, cxpad=cxF + 2)
    # ---------- 展 UV ＋ 烘焙貼圖：每個貼圖像素依法線方向混合前／側／背三張圖
    import xatlas
    Nv = smooth_normals(P, faces)
    vmap, idx, uvs = xatlas.parametrize(P.astype(np.float32), faces.astype(np.uint32))
    P2, N2 = P[vmap], Nv[vmap]
    VX, VY, VZ = X[vmap], Y[vmap], Z[vmap]
    T = tex
    pos, nrm, filled = raster_uv(uvs, idx, np.stack([VX, VY, VZ], 1), N2, T)
    crops = [bleed(V[kk][0], ndi.binary_erosion(V[kk][1], iterations=1)) for kk in ('front', 'side', 'back')]
    q = pos[filled]; nn = nrm[filled]
    nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9
    row = Hc - q[:, 1] / s
    cols = [(q[:, 0] + cxF) / s, (nS - 1 - (q[:, 2] + czv)) / s, (cxB - q[:, 0]) / s]
    # 斜看的那一面會拉長、碰到輪廓線：往物體內側偏一點取樣
    inset = 0.006 * Hc
    offs_c = [-nn[:, 0] * inset, nn[:, 2] * inset, nn[:, 0] * inset]
    wts = np.stack([np.clip((nn[:, 2] + 0.45) / 1.45, 0, 1), np.abs(nn[:, 0]) * 0.7, np.clip((0.45 - nn[:, 2]) / 1.45, 0, 1) * 0.97], 1) ** 6 + 1e-5
    wts /= wts.sum(1, keepdims=True)
    acc = np.zeros((len(q), 3))
    for w in range(3):
        smp = sample(crops[w], cols[w] + offs_c[w], row + np.clip(nn[:, 1], 0, 1) ** 2 * 0.035 * Hc - np.clip(-nn[:, 1], 0, 1) ** 2 * 0.03 * Hc + nn[:, 1] * inset)
        acc += smp * wts[:, w:w + 1]
    img = np.zeros((T, T, 3), np.uint8)
    img[filled] = np.clip(acc, 0, 255).astype(np.uint8)
    img = bleed(img, filled)
    return dict(P=P2.astype(np.float32), N=N2.astype(np.float32), UV=uvs.astype(np.float32), F=idx.astype(np.uint32), atlas=img,
                height=height_m, name=name, rig=rig, Fd=Fd, k=k, cxF=cxF, y0=y0, float_up=float_up)

def build_proj(V, Hc, s, cxF, cxB, czv, nS, P, faces, X, Y, Z, k, y0, tex, height_m, name, rig, Fd, float_up, occ=None, vpad=None, cxpad=0):
    """依視角投影：貼圖就是三張原圖拼起來，每個頂點有三組 UV（前、側、背）。
    遊戲裡依「鏡頭從哪個方向看這個模型」混合三組 UV：正面看就是正面原圖、側面看就是側面原圖，
    臉和細節跟三視圖一模一樣，不會有兩張臉疊在一起。"""
    N = smooth_normals(P, faces)
    crops = [bleed(V[kk][0], ndi.binary_erosion(V[kk][1], iterations=1)) for kk in ('front', 'side', 'back')]
    sc = tex / Hc
    tiles = [cv2.resize(c, (max(1, round(c.shape[1] * sc)), tex), interpolation=cv2.INTER_AREA) for c in crops]
    Wt = sum(t.shape[1] for t in tiles) + 8 * len(tiles)
    atlas = np.zeros((tex, Wt, 3), np.uint8); offs = []; xo = 0
    for t in tiles:
        atlas[:, xo:xo + t.shape[1]] = t
        atlas[:, xo + t.shape[1]:xo + t.shape[1] + 8] = t[:, -1:]   # 間隔，避免取樣時滲到隔壁
        offs.append(xo); xo += t.shape[1] + 8
    # 往物體內側縮一點再投影：斜面、頭頂不會拉到外框的黑線
    d = 0.009 * Hc * s
    # 只往水平方向縮；垂直方向只在頭頂這種幾乎朝上的面才縮（不然額頭會取樣到眼睛，臉上出現一條帶子）
    ny_ = np.where(N[:, 1] > 0.75, N[:, 1], 0.0)
    Xi, Yi, Zi = X - N[:, 0] * d, Y - ny_ * d, Z - N[:, 2] * d
    # 斜面（臉頰、下巴側面）用正面圖投影時，取樣點正好落在輪廓黑線上，會拉成一片黑影：
    # 越斜的面往內多縮一點（只影響前／背用的 x、側用的 z），取到裡面的膚色、髮色
    dg = 0.022 * Hc * s
    Xf = Xi - N[:, 0] * np.clip(np.abs(N[:, 0]) - 0.35, 0, 1) ** 1.5 * dg
    Zs = Zi - N[:, 2] * np.clip(np.abs(N[:, 2]) - 0.35, 0, 1) ** 1.5 * dg
    row = Hc - Yi / s
    cols = [(Xf + cxF) / s, (nS - 1 - (Zs + czv)) / s, (cxB - Xf) / s]
    UVs = []
    for w in range(3):
        cw = crops[w].shape[1]
        u = (offs[w] + np.clip(cols[w], 0.5, cw - 1.5) * sc) / Wt
        v = np.clip(row, 0.5, Hc - 1.5) * sc / tex
        UVs.append(np.stack([u, v], 1).astype(np.float32))
    OCC = None
    if occ is not None:
        OCC = [occluded_colors(w, occ, vpad, cxpad, faces, sample(crops[w], cols[w], row), nrm=N) for w in range(3)]
    return dict(P=P.astype(np.float32), N=N.astype(np.float32), UV=UVs[0], UV1=UVs[1], UV2=UVs[2], F=faces.astype(np.uint32), OCC=OCC,
                atlas=atlas, height=height_m, name=name, rig=rig, Fd=Fd, k=k, cxF=cxF, y0=y0, float_up=float_up, proj=True)

def taubin(V, F, it=6, lam=0.5, mu=-0.53):
    from scipy.sparse import coo_matrix, diags
    n = len(V)
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
    A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)).tocsr(); A.data[:] = 1
    Dinv = diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1))
    M = Dinv @ A
    V = V.copy()
    for _ in range(it):
        V = V + lam * (M @ V - V)
        V = V + mu * (M @ V - V)
    return V

def occluded_colors(w, occ, vp, cxp, F, own, tol=3.0, soft=3.0, nrm=None):
    """被擋住的頂點：投影圖上那個位置畫的是「擋在前面的東西」（例如手臂、權杖），不是它自己。
    沿投影方向檢查體素，找出被擋住的頂點；它們的顏色改用周圍「看得到的同一塊表面」往內擴散補上。
    回傳 (n,4) uint8：rgb＝補上的顏色，a＝看得到的程度（遊戲 shader 依此把原圖換成補色）。"""
    from scipy.sparse import coo_matrix, diags
    from scipy.sparse.linalg import spsolve
    nx, ny, nz = occ.shape
    ai = np.clip(np.round(vp).astype(int), 0, np.array(occ.shape) - 1)
    ix, iy, iz = ai[:, 0], ai[:, 1], ai[:, 2]
    zr = np.arange(nz)[None, None, :]; xr = np.arange(nx)[:, None, None]
    if w == 0:   # 正面：鏡頭在 +z
        dmap = np.where(occ, zr, -1e9).max(2); depth = dmap[ix, iy] - vp[:, 2]
    elif w == 2:  # 背面：鏡頭在 -z
        dmap = np.where(occ, zr, 1e9).min(2); depth = vp[:, 2] - dmap[ix, iy]
    else:        # 側面：三視圖畫的是 +x 那一側；-x 那一側用鏡像，從各自那一側檢查
        dp = np.where(occ, xr, -1e9).max(0); dn = np.where(occ, xr, 1e9).min(0)
        # 從哪一側看：依法線朝向（朝 +x 的面由 +x 那台鏡頭看）。以前用「在中心線哪一邊」，
        # 拿大燈籠、背大背包的人物外框中心偏掉，半張臉被判成被自己擋住 → 側面臉糊掉
        plus = (nrm[:, 0] >= 0) if nrm is not None else (vp[:, 0] >= cxp)
        depth = np.where(plus, dp[iy, iz] - vp[:, 0], vp[:, 0] - dn[iy, iz])
    a = np.clip((depth - tol) / soft, 0, 1)
    col = own.copy()
    unk = a > 0.5
    if unk.any() and (~unk).any():
        n = len(vp)
        e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
        A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)).tocsr(); A.data[:] = 1
        L = diags(np.asarray(A.sum(1)).ravel()) - A
        u = np.where(unk)[0]; kn = np.where(~unk)[0]
        Luu = L[u][:, u].tocsc(); Luk = L[u][:, kn]
        for c in range(3):
            col[u, c] = spsolve(Luu + diags(np.full(len(u), 1e-6)), -(Luk @ own[kn, c]))
    # a 存「看得到的程度」：沒有這個屬性的舊模型，WebGL 預設值 (0,0,0,1) 就等於完全看得到
    return np.concatenate([np.clip(col, 0, 255), (1 - a[:, None]) * 255], 1).round().astype(np.uint8)

def sample(img, x, y):
    n = len(x); m = -(-n // 1024) * 1024
    mx = np.zeros(m, np.float32); my = np.zeros(m, np.float32); mx[:n] = x; my[:n] = y
    out = cv2.remap(img, mx.reshape(-1, 1024), my.reshape(-1, 1024), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return out.reshape(-1, 3)[:n].astype(np.float64)

def drop_islands(V, F, keep=0.03):
    """刪掉很小的漂浮碎片（煙霧邊緣、星星）。"""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    n = len(V)
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]])
    g = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n))
    nc, lab = connected_components(g, directed=False)
    if nc <= 1: return V, F
    fl = lab[F[:, 0]]
    cnt = np.bincount(fl, minlength=nc)
    ok = cnt >= keep * cnt.max()
    F2 = F[ok[fl]]
    used = np.unique(F2); remap = -np.ones(n, np.int64); remap[used] = np.arange(len(used))
    return V[used], remap[F2]

def smooth_normals(P, F):
    acc = np.zeros_like(P)
    fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    for i in range(3): np.add.at(acc, F[:, i], fn)
    return acc / (np.linalg.norm(acc, axis=1, keepdims=True) + 1e-12)

def raster_uv(uvs, idx, attr, nrm, T):
    """在 UV 空間把三角形畫出來，內插每個貼圖像素的 3D 座標與法線。"""
    pos = np.zeros((T, T, 3)); nm = np.zeros((T, T, 3)); filled = np.zeros((T, T), bool)
    U = uvs * T
    for f in idx:
        a, b, c = U[f]
        x0, x1 = int(np.floor(min(a[0], b[0], c[0]) - 1)), int(np.ceil(max(a[0], b[0], c[0]) + 1))
        y0, y1 = int(np.floor(min(a[1], b[1], c[1]) - 1)), int(np.ceil(max(a[1], b[1], c[1]) + 1))
        x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, T), min(y1, T)
        if x1 <= x0 or y1 <= y0: continue
        gx, gy = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5)
        d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(d) < 1e-12: continue
        l1 = ((b[1] - c[1]) * (gx - c[0]) + (c[0] - b[0]) * (gy - c[1])) / d
        l2 = ((c[1] - a[1]) * (gx - c[0]) + (a[0] - c[0]) * (gy - c[1])) / d
        l3 = 1 - l1 - l2
        e = -0.02
        ins = (l1 >= e) & (l2 >= e) & (l3 >= e)
        if not ins.any(): continue
        L = np.stack([l1[ins], l2[ins], l3[ins]], 1)
        yy, xx = np.nonzero(ins); yy += y0; xx += x0
        pos[yy, xx] = L @ attr[f]; nm[yy, xx] = L @ nrm[f]; filled[yy, xx] = True
    return pos, nm, filled

def vertex_normals(P, Fc, vid):
    """以原始頂點（vid）合併計算平滑法線，避免換視圖的接縫出現硬邊。"""
    nV = vid.max() + 1
    acc = np.zeros((nV, 3))
    v0, v1, v2 = P[Fc[:, 0]], P[Fc[:, 1]], P[Fc[:, 2]]
    fn = np.cross(v1 - v0, v2 - v0)
    for i in range(3):
        np.add.at(acc, vid[Fc[:, i]], fn)
    acc /= np.linalg.norm(acc, axis=1, keepdims=True) + 1e-12
    return acc[vid]

def bleed(img, m):
    """背景像素用最近的前景顏色補滿，避免貼圖邊緣出現背景色。"""
    if not m.any():
        return img
    _, (iy, ix) = ndi.distance_transform_edt(~m, return_indices=True)
    return img[iy, ix]

def side_faces_left(views):
    """側視圖的臉朝左（True）還是朝右？比較側視左右邊緣的顏色和前視／背視中線的顏色。"""
    (fi, fm), (si, sm), (bi, bm) = views['front'], views['side'], views['back']
    fb, sb, bb = bbox(fm), bbox(sm), bbox(bm)
    H = sb[3] - sb[1]; inset = max(3, int(0.012 * H))
    cF = (fb[0] + fb[2]) // 2; cB = (bb[0] + bb[2]) // 2
    dL = dR = 0.0; n = 0
    for t in np.linspace(0.05, 0.95, 40):
        ys = int(sb[1] + t * H)
        yf = int(fb[3] - (sb[3] - ys)); yb = int(bb[3] - (sb[3] - ys))
        if not (0 <= yf < fm.shape[0] and 0 <= yb < bm.shape[0]): continue
        xs = np.nonzero(sm[ys])[0]
        if len(xs) < 2 * inset + 2 or not fm[yf, cF] or not bm[yb, cB]: continue
        lc = si[ys, xs[0] + inset:xs[0] + 2 * inset].astype(float).mean(0)
        rc = si[ys, xs[-1] - 2 * inset:xs[-1] - inset].astype(float).mean(0)
        f = fi[yf, cF - inset:cF + inset].astype(float).mean(0)
        b = bi[yb, cB - inset:cB + inset].astype(float).mean(0)
        dL += np.linalg.norm(lc - f) + np.linalg.norm(rc - b)
        dR += np.linalg.norm(rc - f) + np.linalg.norm(lc - b)
        n += 1
    return dL <= dR, (dL / max(n, 1), dR / max(n, 1))
