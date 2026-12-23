"""先骨架 → 沿骨頭長出封閉多邊形 → 依五視圖烤一張固定貼圖。
- 頭、軀幹、左右手（上臂＋前臂）、左右腳，各是一段「一圈圈截面」的封閉網格；關節處的兩端是圓球並互相包住，轉動時不會破洞。
- 截面的寬度貼合 0°/180° 剪影、深度貼合 90° 剪影，截面的圓方程度用 45°/135° 剪影校正。
- 貼圖展開成（繞骨頭的角度 × 沿骨頭的長度），每個點依表面朝向取正／側／背圖；被擋住的地方用 45°/135° 補，再不行才補畫。
  頭、軀幹、腳、背上的東西：五張原圖各自完整貼一份（五層，不互相混合），遊戲依身體面對鏡頭的角度選層；
  手臂和手上的道具會大幅轉動，五層用同一份貼圖。UV 只有一套（左右鏡像另一套），所以手腳怎麼動都不會拉扯。"""
import os, sys, csv, json, struct, numpy as np, cv2
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from five import split5, prep
from gltf import GLB
from skeletons import SK
from armtrace import arm_uv, hand_uv, FAR
import build93 as B

PHI = [0, -45, -90, -135, 180]
BONES = ['Root', 'Hips', 'Spine', 'Head', 'LegL', 'LegR', 'ArmL', 'ArmR', 'ForeL', 'ForeR', 'PropL', 'PropR']
PAR = {1: 0, 2: 1, 3: 2, 4: 1, 5: 1, 6: 2, 7: 2, 8: 6, 9: 7, 10: 8, 11: 9}
BI = {n: i for i, n in enumerate(BONES)}
NA = 28

class Views:
    def __init__(s, P5, Hf):
        s.v = P5; s.u = Hf / 100.0; s.du = [0.] * 5
        v = P5[0]; q = np.abs(v['im'].astype(np.int16) - np.median(v['im'][:8].reshape(-1, 3), 0)).max(2) < 16; t = slice(int(v['bot'] - .7 * Hf), int(v['bot'] - .3 * Hf))
        white = (q[t] & v['m'][t]).sum() > .10 * v['m'][t].sum()     # 白衣服的人不做
        for v in P5:                                       # 手臂和身體之間露出來的底色：不是人物
            im = v['im'].astype(np.int16); h, w = v['m'].shape; bg = np.median(np.concatenate([im[:8].reshape(-1, 3), im[:, :4].reshape(-1, 3)]), 0)
            q = (np.abs(im - bg).max(2) < 9) & v['m']; q = cv2.morphologyEx(q.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); nn, lb, st, cc = cv2.connectedComponentsWithStats(q)
            for j in range(1, nn):
                x_, y_, w_, h_, a_ = st[j]
                if a_ < 30: continue
                f = im[lb == j].std(0).max(); H_ = (v['bot'] - cc[j][1]) / Hf
                if f < 3.5 and .13 < H_ < .66 and not white: v['m'] = v['m'] & (cv2.dilate((lb == j).astype(np.uint8), np.ones((3, 3), np.uint8)) == 0)
        s.m = [cv2.erode(v['m'].astype(np.uint8), np.ones((3, 3), np.uint8)) for v in P5]
    def px(s, k, P):       # 3D（1/100 身高）→ 像素
        a = np.radians(PHI[k]); uu = P[..., 0] * np.cos(a) - P[..., 2] * np.sin(a)
        return s.v[k]['uc'] + (uu + s.du[k]) * s.u, s.v[k]['bot'] - P[..., 1] * s.u
    def run(s, k, y, c):   # 剪影在高度 y、包含（或最接近）c 的那段 [a,b]
        r = int(round(s.v[k]['bot'] - y * s.u)); m = s.v[k]['m']
        if not 0 <= r < m.shape[0]: return None
        d = np.diff(np.r_[0, m[r].astype(np.int8), 0]); A = np.nonzero(d == 1)[0]; E = np.nonzero(d == -1)[0]
        best = None
        for a, b in zip(A, E):
            if b - a < 1.0 * s.u: continue
            a_, b_ = (a - s.v[k]['uc']) / s.u, (b - s.v[k]['uc']) / s.u
            q = 0 if a_ <= c <= b_ else min(abs(a_ - c), abs(b_ - c))
            if best is None or q < best[0]: best = (q, a_, b_)
        return best and best[1:]

def ring(cx0, cx1, cz0, cz1, y, p, cx=None, cz=None):
    t = np.arange(NA) / NA * 2 * np.pi; s, c = np.sin(t), np.cos(t)
    r = (np.abs(s) ** p + np.abs(c) ** p) ** (-1 / p); s, c = s * r, c * r
    mx = (cx0 + cx1) / 2 if cx is None else cx; mz = (cz0 + cz1) / 2 if cz is None else cz
    x = mx + np.where(s > 0, s * (cx1 - mx), s * (mx - cx0)); z = mz + np.where(c > 0, c * (cz1 - mz), c * (mz - cz0))
    return np.stack([x, np.full(NA, y) if np.isscalar(y) else y, z], 1)

def sm(a, s): return ndi.gaussian_filter1d(np.asarray(a, float), s, axis=0, mode='nearest')

def cap(rows, top=True):
    """兩端收成圓頂（多三圈往內縮）"""
    R = rows[0] if top else rows[-1]; c = R.mean(0); h = min(np.ptp(R[:, 0]), np.ptp(R[:, 2])) * .16
    out = []
    for k, (q, e) in enumerate(((.9, .45), (.62, .85), (.02, 1.0))):
        X = c + (R - c) * q; X[:, 1] = R[:, 1] + (1 if top else -1) * h * e + (0); out.append(X)
    return out

def hem_cap(R):
    """衣襬、裙襬：邊緣是利落的一圈，裡面往上凹（不會縮成圓球）"""
    c = R.mean(0); out = []
    for q, dy in ((.965, -.15), (.93, .5), (.5, 2.0), (.02, 2.4)):
        X = c + (R - c) * q; X[:, 1] = R[:, 1] + dy; out.append(X)
    return out

def body_rows(ys, ext, p): return [ring(*e, y, p) for y, e in zip(ys, ext)]

def torso(V, s, p):
    T = sorted(s['torso'], key=lambda t: -t[0]); y0, y1 = T[0][0], T[-1][0]
    ys = np.linspace(y0, y1, 26); ty = [-t[0] for t in T]
    E = np.stack([np.interp(-ys, ty, [t[i] for t in T]) for i in (1, 2, 3, 4)], 1)
    raw = E.copy()
    for i, y in enumerate(ys):
        if y > s['neck'] - 1 or y < y1 + 1.6: continue
        for k, a, b in ((0, 0, 1), (2, 2, 3)):
            r = V.run(k, y, (E[i, a] + E[i, b]) / 2)
            if not r: continue
            for j, v in ((a, r[0]), (b, r[1])):
                if abs(v - E[i, j]) < 2.2: raw[i, j] = v
    d = raw - E; low = ys < y1 + 1.6; d[low] = d[~low][-1]; E = E + sm(ndi.median_filter(d, (3, 1), mode='nearest'), 1.2)
    return ys, E

def head(V, s, p):
    ys = np.linspace(s['top'] - .6, s['neck'], 22); E = []; prev = None
    cx, cz = 0, (s['torso'][0][3] + s['torso'][0][4]) / 2 + 1
    for y in ys:
        f = V.run(0, y, cx); g = V.run(2, y, cz)
        if f is None or g is None: E.append(prev or (-2, 2, cz - 2, cz + 2)); continue
        e = (*f, *g); prev = e; E.append(e); cx = (f[0] + f[1]) / 2; cz = (g[0] + g[1]) / 2
    E = np.array(E, float); n = len(E)
    if s.get('hat'):                                       # 帽子、花環：羽毛和它連在一起，外形直接量
        T = s['hat']
        for i, y in enumerate(ys):
            if y >= T[-1][0]: E[i] = [np.interp(-y, [-t[0] for t in T], [t[j] for t in T]) for j in (1, 2, 3, 4)]
    iu = int(n * .38); il = int(n * .64)
    for a, b in ((0, 1), (2, 3)):
        for i in range(iu, -1, -1):                        # 往頭頂只會變窄（羽毛不算頭）
            E[i, a] = max(E[i, a], E[i + 1, a] - .25); E[i, b] = min(E[i, b], E[i + 1, b] + .25)
        for i in range(il, n):                             # 往下巴不會突然變寬（那是肩膀、項鍊）
            E[i, a] = max(E[i, a], E[i - 1, a] - .3); E[i, b] = min(E[i, b], E[i - 1, b] + .3)
    E[:, 2:] = sm(E[:, 2:], .8); E[:, :2] = sm(E[:, :2], .5)
    return ys, E

def limb(J, rad, n, flat=None):
    """沿折線骨頭長出管子。截面垂直骨頭；角度 0＝朝前。回傳 (n, NA, 3) 與沿骨頭的 t"""
    J = np.array(J, float); seg = np.linalg.norm(np.diff(J, axis=0), axis=1); L = np.r_[0, np.cumsum(seg)]
    t = np.linspace(0, L[-1], n); C = np.stack([np.interp(t, L, J[:, i]) for i in range(3)], 1); C = sm(C, .9); C[0], C[-1] = J[0], J[-1]
    D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True)
    R = np.interp(t, L, rad) if not callable(rad) else rad(t, L, C, D)
    rows = []; th = np.arange(NA) / NA * 2 * np.pi
    for i in range(n):
        d = D[i]
        if i == 0:
            f = np.array([0, 0, 1.]) - d * d[2]
            if np.linalg.norm(f) < .35: f = np.array([0, 1., 0]) - d * d[1]
        else: f = pf - d * (pf @ d)                       # 沿骨頭平移同一個方向，手肘彎了截面也不會扭轉、翻面
        f /= np.linalg.norm(f); pf = f; sd = np.cross(-d, f); sd /= np.linalg.norm(sd)
        a, b = (R[i], R[i]) if np.ndim(R[i]) == 0 else R[i]
        rows.append(C[i] + np.outer(np.sin(th) * a, sd) + np.outer(np.cos(th) * b, f))
    return np.array(rows), t / L[-1], L / L[-1], C, D, R

def ball_ends(rows, C, D, R, top=1.0, bot=.8):
    a = []; b = []
    for q, e in ((.02, 1), (.5, .87), (.87, .5)):
        a.append(C[0] + (rows[0] - C[0]) * q - D[0] * R[0] * e * top)
        b.append(C[-1] + (rows[-1] - C[-1]) * q + D[-1] * R[-1] * e * bot)
    return np.concatenate([np.array(a), rows, np.array(b[::-1])])

def arm_part(V, s, side, gid):
    """手臂：照側面圖描出的截面（袖子、袖口、前臂）沿骨頭長出來。回傳網格、手肘權重、每圈對應的原圖後緣／前緣"""
    J = np.array(s[side], float)[:3]; A = arm_uv(gid); sg = 1 if side == 'L' else -1
    c = A.mean(1); hw = np.linalg.norm(A[:, 1] - A[:, 0], axis=1) / 2; ds = np.linalg.norm(np.diff(c, axis=0), axis=1); a = np.r_[0, np.cumsum(ds)]
    # 袖口（前後兩截面幾乎同一位置、粗細不同）：做成一階
    step = [k for k in range(1, len(a)) if ds[k - 1] < 1.9 and hw[k] < hw[k - 1] * .86]
    for k in step: a[k] = a[k - 1] + .06
    a = np.maximum.accumulate(a); t = a / a[-1]
    T = [t[0]]; 
    for k in range(1, len(t)):
        n = 1 if k in step else max(1, int(np.ceil((a[k] - a[k - 1]) / 1.5))); T += list(t[k - 1] + (t[k] - t[k - 1]) * np.arange(1, n + 1) / n)
    T = np.array(T); hr = np.interp(T, t, hw); AL = np.stack([np.interp(T, t, A[:, q, r]) for q in (0, 1) for r in (0, 1)], 1).reshape(-1, 2, 2)
    # 3D 骨頭線
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(J, axis=0), axis=1))]; L = L / L[-1]; q = np.linspace(0, 1, 60)
    C = sm(np.stack([np.interp(q, L, J[:, i]) for i in range(3)], 1), 3.0); C += (J[0] - C[0]) * (1 - q)[:, None] ** 6 + (J[2] - C[-1]) * q[:, None] ** 6
    D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); f = np.array([0, 0, 1.]) - D[0] * D[0, 2]; f /= np.linalg.norm(f); Fr = []
    for d in D: f = f - d * (f @ d); f /= np.linalg.norm(f); Fr.append(f)
    ip = lambda M: np.stack([np.interp(T, q, M[:, i]) for i in range(3)], 1)
    C_, D_, F_ = ip(C), ip(D), ip(np.array(Fr)); D_ /= np.linalg.norm(D_, axis=1, keepdims=True); F_ -= D_ * (F_ * D_).sum(1, keepdims=True); F_ /= np.linalg.norm(F_, axis=1, keepdims=True); S_ = np.cross(-D_, F_)
    th = np.arange(NA) / NA * 2 * np.pi; xr = hr * np.interp(T, [0, .5, 1], [.84, .80, .72])
    rows = C_[:, None] + np.sin(th)[None, :, None] * xr[:, None, None] * S_[:, None] + np.cos(th)[None, :, None] * hr[:, None, None] * F_[:, None]
    top = [C_[0] + (rows[0] - C_[0]) * k - D_[0] * hr[0] * e * .8 for k, e in ((.02, 1), (.5, .87), (.87, .5))]
    end = [C_[-1] + (rows[-1] - C_[-1]) * k + D_[-1] * e for k, e in ((.93, .12), (.5, .1), (.02, 0))]
    g = np.concatenate([np.array(top), rows, np.array(end)]); AL = np.concatenate([AL[:1]] * 3 + [AL] + [AL[-1:]] * 3); Tt = np.r_[[0] * 3, T, [1] * 3]
    m = V.v[0]['m']; jy = J[0][1]; xs_ = np.arange(-22, 22.1, .5); tp = np.full(len(xs_), np.nan)     # 肩膀不高出原圖的肩線
    for q_, x in enumerate(xs_):
        X, Y = V.px(0, np.array([x, jy - 5, 0.])); xi, yi = int(round(X)), int(round(Y))
        if x * sg < 6 or not 0 <= xi < m.shape[1] or not m[yi, xi]: continue
        while yi > 0 and m[yi, xi]: yi -= 1
        tp[q_] = min((V.v[0]['bot'] - yi) / V.u - .6, jy + 5)
    ok = ~np.isnan(tp)
    if ok.sum() > 4:
        tp = sm(np.interp(xs_, xs_[ok], tp[ok]), 2); lim = np.interp(g[..., 0], xs_, tp); dy = np.minimum(0, lim - g[..., 1]); dy = np.maximum(dy, jy - 3 - g[..., 1]) * (g[..., 1] > jy - 3)
        dy[9:] = 0; dy = ndi.gaussian_filter(dy, (1.2, 1.5), mode=('nearest', 'wrap')); g[..., 1] += dy
    return g, np.clip((Tt - L[1]) / .12 + .5, 0, 1), AL

def arm_tile(V, p):
    """手臂貼圖：側面原圖的這隻手臂，從後緣到前緣包半圈，內側對稱"""
    AL = p['art']; n = len(AL); u = V.u; W = int(np.clip(np.linalg.norm(AL[:, 1] - AL[:, 0], axis=1).max() * u * 2.6, 40, 400)); H = int(np.clip(np.linalg.norm(np.diff(p['g'].mean(1), axis=0), axis=1).sum() * u, 40, 700))
    vi = np.linspace(0, n - 1, H); a = np.stack([np.interp(vi, np.arange(n), AL[:, i, j]) for i in (0, 1) for j in (0, 1)], 1)
    get = lambda f: samp(V.v[2]['im'], V.v[2]['uc'] + (a[:, 0:1] * (1 - f) + a[:, 2:3] * f) * u, V.v[2]['bot'] - (a[:, 1:2] * (1 - f) + a[:, 3:4] * f) * u)
    # 每一列從中間往兩側找到輪廓黑線，只取黑線以內
    f0 = np.linspace(0, 1, 61); g_ = cv2.GaussianBlur(cv2.cvtColor(get(np.repeat(f0[None], H, 0)), cv2.COLOR_RGB2GRAY), (3, 3), 0).astype(int); md = np.median(g_[:, 18:43], 1); lim = np.zeros((2, H))
    for i in range(H):
        for q, rg in ((0, range(12, -1, -1)), (1, range(48, 61))):
            e = .40
            for c in rg:
                if g_[i, c] < md[i] - 42: e = max(.24, min(.40, abs(f0[c] - .5) - .07)); break
            lim[q, i] = e
    lim = np.stack([sm(ndi.minimum_filter1d(ndi.median_filter(l, 9, mode='nearest'), 7, mode='nearest'), 5) for l in lim])
    c = np.cos((np.arange(W) + .5) / W * 2 * np.pi)[None]; T = get(np.where(c > 0, .5 + c * lim[1][:, None], .5 + c * lim[0][:, None]))
    g2 = cv2.GaussianBlur(cv2.cvtColor(T, cv2.COLOR_RGB2GRAY), (3, 3), 0).astype(int); dk = (g2 < ndi.median_filter(md, 9, mode='nearest')[:, None] - 34) & (np.abs(c) > .62)      # 正面、背面殘留的黑線用同一列的布料、皮膚蓋掉
    dk = cv2.dilate(dk.astype(np.uint8), np.ones((5, 7), np.uint8)) > 0
    if dk.any() and not dk.all():
        d3 = np.concatenate([dk] * 3, 1); ix = ndi.distance_transform_edt(d3, sampling=(4, 1), return_distances=False, return_indices=True); o = np.concatenate([T] * 3, 1)[ix[0], ix[1]]
        w = cv2.GaussianBlur(d3.astype(np.float32), (0, 0), 1.5)[..., None]; T = (o * (1 - w) + cv2.GaussianBlur(o, (0, 0), 3) * w)[:, W:2 * W].astype(np.uint8)
    return T

def hand_part(V, s, side, gid):
    """手掌：照側面圖描出的手形（含手指），做成中間厚、邊緣薄的立體手，兩面都用原圖的手"""
    from scipy.spatial import Delaunay
    h = hand_uv(gid, gid in FAR and side != s['near']); L, R, q = h['L'], h['R'], h['p']; J = np.array(s[side], float)
    e = (R - L) / np.linalg.norm(R - L); d = np.array([e[1], -e[0]]); o = (L + R) / 2
    pts = [q[0]]
    for a, b in zip(q[:-1], q[1:]): n = max(1, int(np.ceil(np.linalg.norm(b - a) / .55))); pts += list(a + (b - a) * np.arange(1, n + 1)[:, None] / n)
    pts = np.array(pts); hw = np.linalg.norm(R - L) / 2
    ext = np.array([o + e * hw * k - d * m for k, m in ((.92, .7), (.8, 1.4), (.3, 1.5), (-.3, 1.5), (-.8, 1.4), (-.92, .7))]); uve = np.array([o + e * hw * k + d * .25 for k in (.85, .75, .3, -.3, -.75, -.85)])
    con = np.concatenate([pts, ext]); uvc = np.concatenate([pts, uve]); K = 24; lo = con.min(0) - 1; sz = np.ceil((con.max(0) - lo + 1) * K).astype(int)
    M = np.zeros((sz[1], sz[0]), np.uint8); cv2.fillPoly(M, [np.round((con - lo) * K).astype(np.int32)], 1); dt = cv2.distanceTransform(M, cv2.DIST_L2, 5) / K
    at = lambda P: samp(dt.astype(np.float32), ((P[:, 0] - lo[0]) * K)[None], ((P[:, 1] - lo[1]) * K)[None])[0]
    gx, gy = np.meshgrid(np.arange(lo[0], lo[0] + sz[0] / K, .62), np.arange(lo[1], lo[1] + sz[1] / K, .62)); gx[1::2] += .31; I = np.stack([gx.ravel(), gy.ravel()], 1); I = I[at(I) > .3]
    al = (I - o) @ d; uvi = I + d * np.maximum(0, .25 - al)[:, None]
    A2 = np.concatenate([con, I]); uv = np.concatenate([uvc, uvi]); T = Delaunay(A2).simplices; T = T[at(A2[T].mean(1)) > .04]; nc = len(con)
    prof = lambda P: 1.3 * np.sqrt(np.clip(1 - (1 - np.minimum(at(P) / 1.5, 1)) ** 2, 0, 1)); z = prof(A2); z[:nc] = 0
    for _ in range(3):                                     # 貼圖取樣點往內移，避開輪廓黑線（外框由描邊層畫）
        for A_ in (uvc, uv):
            d0 = at(A_); g_ = np.stack([at(A_ + [.08, 0]) - at(A_ - [.08, 0]), at(A_ + [0, .08]) - at(A_ - [0, .08])], 1); g_ /= np.maximum(1e-6, np.linalg.norm(g_, axis=1, keepdims=True)); A_ += g_ * np.maximum(0, .55 - d0)[:, None]
    D = J[2] - J[1]; D /= np.linalg.norm(D); D3 = J[3] - J[2]; D3 /= np.linalg.norm(D3); D = D + D3 * .6; D /= np.linalg.norm(D)
    E = np.array([0, e[1], e[0]]); E = E - D * (E @ D); E /= np.linalg.norm(E); N = np.cross(D, E); N *= np.sign(N[0]) or 1
    P2 = J[2] + np.outer((A2 - o) @ d, D) + np.outer((A2 - o) @ e, E); n = len(A2)
    P = np.concatenate([P2 + np.outer(z, N), P2[nc:] - np.outer(z[nc:], N)]); back = np.r_[np.arange(nc), np.arange(nc, n) + n - nc]
    a = P2[T]; f = (np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]) @ N) < 0; T[f] = T[f][:, ::-1]; F = np.concatenate([T, back[T[:, ::-1]]])
    h_ = .12; g2 = np.stack([(prof(A2 + [h_, 0]) - prof(A2 - [h_, 0])), (prof(A2 + [0, h_]) - prof(A2 - [0, h_]))], 1) / (2 * h_); g3 = np.outer(g2 @ d, D) + np.outer(g2 @ e, E); NN = np.concatenate([N - g3, (-N - g3)[nc:]])
    tg = np.roll(con, -1, 0) - np.roll(con, 1, 0); ot = np.stack([tg[:, 1], -tg[:, 0]], 1); ot /= np.maximum(1e-6, np.linalg.norm(ot, axis=1, keepdims=True)); ar = (con[:, 0] * np.roll(con[:, 1], -1) - np.roll(con[:, 0], -1) * con[:, 1]).sum(); ot *= np.sign(ar)
    NN[:nc] = np.outer(ot @ d, D) + np.outer(ot @ e, E); NN /= np.maximum(1e-6, np.linalg.norm(NN, axis=1, keepdims=True))
    px = np.stack([V.v[2]['uc'] + uv[:, 0] * V.u, V.v[2]['bot'] - uv[:, 1] * V.u], 1); M2 = np.zeros(V.v[2]['m'].shape, np.uint8); cv2.fillPoly(M2, [np.round(np.stack([V.v[2]['uc'] + pts[:, 0] * V.u, V.v[2]['bot'] - pts[:, 1] * V.u], 1)).astype(np.int32)], 1)
    return dict(P=P, F=F, NN=NN, px=np.concatenate([px, px[nc:]]), view=2, mask=M2, holes=None, sidev=np.zeros(len(P), bool), grip=J[2] + D * 4.4)

def leg_part(V, s, side):
    hem = s['torso'][-1][0]; sg = 1 if side == 'L' else -1
    T = s['torso'][-1]; zc = (T[3] + T[4]) / 2
    # 腳長：取離地 2.5～5 幾列的中位數並限制長度（最底下一兩列常混到地面陰影、地平線）
    fr = [r for r in (V.run(2, y, zc) for y in (2.5, 3.2, 4, 5)) if r]
    foot = tuple(np.median(np.array(fr), 0)) if fr else (zc - 6, zc + 8)
    foot = (max(foot[0], zc - 9), min(foot[1], zc + 11))
    top = min(hem + 7, 48); ys = np.r_[np.linspace(top, 9, 14), np.linspace(7.5, .4, 7)]
    E = []; prev = None; mid = 0.0
    for y in ys:
        yy = min(y, hem - 1.2) if hem > 6 else y
        a = V.run(0, yy, sg * 5 + mid); e = None
        if a:
            if a[0] < -2 and a[1] > 2: a = (a[0], (a[0] + a[1]) / 2 - .15) if sg < 0 else ((a[0] + a[1]) / 2 + .15, a[1])
            if 2 < a[1] - a[0] < 17 and abs((a[0] + a[1]) / 2) < 15: e = a
        e = e or prev or ((2, 9) if sg > 0 else (-9, -2)); prev = e
        E.append(e)
    E = np.array(E); an = E[(ys > 9) & (ys < 16)] if ((ys > 9) & (ys < 16)).any() else E[-8:-6]; ca = an.mean(); ha = np.ptp(an, axis=1).mean() / 2
    lo_ = ys < 9; lim = min(max(ha * 1.35, 3.8), 5.2); E[lo_, 0] = np.maximum(E[lo_, 0], ca - lim - (1.2 if sg < 0 else 0)); E[lo_, 1] = np.minimum(E[lo_, 1], ca + lim + (1.2 if sg > 0 else 0))
    hw = max(T[2], -T[1]) + .6; up_ = ys > 24; E[up_] = np.clip(E[up_], T[1] - .3, T[2] + .3); E = np.clip(E, -hw - 4, hw + 4)
    i3 = int(np.argmin(np.abs(ys - 3.6))); E[i3 + 1:] = E[i3]            # 最底下幾列常混到地面陰影，用 3.6 高度的寬度
    q_ = ys < 6; c_ = E[q_].mean(1); h_ = np.maximum(np.ptp(E[q_], axis=1) / 2, ha * 1.12); E[q_] = np.stack([c_ - h_, c_ + h_], 1)
    if sg > 0: E[:, 0] = np.maximum(E[:, 0], -.5)
    else: E[:, 1] = np.minimum(E[:, 1], .5)
    E = sm(E, .7); rows = []; cz_leg = foot[0] + (foot[1] - foot[0]) * .38
    for y, (a, b) in zip(ys, E):
        r = (b - a) / 2; k = np.clip((9 - y) / 4.5, 0, 1)
        z0 = (1 - k) * (cz_leg - r * 1.08) + k * foot[0]; z1 = (1 - k) * (cz_leg + r * 1.08) + k * foot[1]
        q = np.clip((3.2 - y) / 3.2, 0, 1); shrink = 1 - .10 * q * q
        c = (a + b) / 2; R = ring(c - r * shrink, c + r * shrink, z0, z1 * 1.0, y, 2.2, cz=cz_leg if k < 1 else (z0 + z1) / 2)
        if k > 0:                                        # 鞋面：前端比腳踝低
            f = np.clip((R[:, 2] - cz_leg) / max(1e-3, z1 - cz_leg), 0, 1); R[:, 1] = y * (1 - .35 * k * f)
        rows.append(R)
    g = np.array(rows); g = np.concatenate([np.array(cap(rows, True)[::-1]), g, np.array([rows[-1].mean(0) + (rows[-1] - rows[-1].mean(0)) * q for q in (.6, .02)])])
    return g, (float(E[0].mean()), float(min(hem + 3, 46)), float(cz_leg))

def closed(rows): return np.concatenate([np.array(cap(rows, True)[::-1]), np.array(rows), np.array(cap(rows, False))])

def slab_part(V, q):
    import mapbox_earcut as earcut
    k = q['view']; m = V.v[k]['m']; u = V.u
    poly = np.array([[V.v[k]['uc'] + a * u, V.v[k]['bot'] - b * u] for a, b in q['poly']])
    M = np.zeros(m.shape, np.uint8); cv2.fillPoly(M, [np.round(poly).astype(np.int32)], 1)
    if q.get('solid') or q.get('holes'):
        im = V.v[k]['im'].astype(np.int16); e = (np.abs(im - np.median(im[:8].reshape(-1, 3), 0)).max(2) > 14).astype(np.uint8) & M
        M = ndi.binary_fill_holes(cv2.morphologyEx(e, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))).astype(np.uint8) if q.get('solid') else e
    else: M &= m.astype(np.uint8)
    M = cv2.morphologyEx(M, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    cs, _ = cv2.findContours(M, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    cs = [c for c in cs if cv2.contourArea(c) > 25]
    if not cs: return None
    cs = sorted(cs, key=cv2.contourArea)[::-1]; cs = [c for c in cs if cv2.contourArea(c) > .04 * cv2.contourArea(cs[0])]
    P = []; F = []; uvp = []; off = 0; NN = []
    for c in cs:
        c = cv2.approxPolyDP(c, .9, True)[:, 0].astype(float)
        if len(c) < 3: continue
        U = (c[:, 0] - V.v[k]['uc']) / u; Y = (V.v[k]['bot'] - c[:, 1]) / u; n = len(c); h = q['th'] / 2
        if q.get('dir'):
            x0, z0, u0 = q['at']; dx, dz = q['dir']; base = np.stack([x0 + (U - u0) * dx, Y, z0 + (U - u0) * dz], 1); nrm = np.array([-dz, 0, dx])
        elif k == 0: base = np.stack([U, Y, np.full(n, q['at'])], 1); nrm = np.array([0, 0, 1.])
        else: base = np.stack([np.full(n, q['at']), Y, U], 1); nrm = np.array([-1., 0, 0])
        tri = earcut.triangulate_float64(np.stack([U, Y], 1), np.array([n], np.uint32)).reshape(-1, 3)
        A, B_ = base + nrm * h, base - nrm * h
        a = tri.copy(); N = np.cross(A[a[:, 1]] - A[a[:, 0]], A[a[:, 2]] - A[a[:, 0]]).sum(0)
        if N @ nrm < 0: a = a[:, ::-1]
        P += [A, B_]; uvp += [c, c]; F += [a + off, a[:, ::-1] + off + n]
        cc = c.mean(0); ins = c + (cc - c) / np.maximum(1, np.linalg.norm(cc - c, axis=1, keepdims=True)) * 1.5
        i = np.arange(n); j = (i + 1) % n; P += [A, B_]; uvp += [ins, ins]
        o = off + 2 * n; side = np.concatenate([np.stack([i + o, j + o, i + n + o], 1), np.stack([j + o, j + n + o, i + n + o], 1)])
        t0 = side[0]; PP = np.concatenate([A, B_]); nn = np.cross(PP[t0[1] - o] - PP[t0[0] - o], PP[t0[2] - o] - PP[t0[0] - o])
        ar = (U * np.roll(Y, -1) - np.roll(U, -1) * Y).sum(); e2 = np.array([Y[1] - Y[0], -(U[1] - U[0])]) * np.sign(ar)   # 輪廓邊的朝外方向
        ax = (base[np.argmax(U)] - base[np.argmin(U)]) * [1, 0, 1]; ax = ax / np.linalg.norm(ax)
        if nn @ (ax * e2[0] + np.array([0, e2[1], 0])) < 0: side = side[:, ::-1]
        F.append(side); off += 4 * n
        e_ = np.stack([np.roll(Y, -1) - np.roll(Y, 1), -(np.roll(U, -1) - np.roll(U, 1))], 1) * np.sign(ar); e_ /= np.maximum(1e-6, np.linalg.norm(e_, axis=1, keepdims=True))
        o_ = np.outer(e_[:, 0], ax) + np.outer(e_[:, 1], [0, 1, 0]); NN += [o_ + nrm * .5, o_ - nrm * .5] * 2
    sv = np.concatenate([np.full(len(a), (i % 4) >= 2) for i, a in enumerate(P)])
    return dict(P=np.concatenate(P), F=np.concatenate(F), px=np.concatenate(uvp).astype(float), view=k, mask=M, sidev=sv, NN=np.concatenate(NN), holes=q.get('holes'))

def grid_faces(n):
    i, j = np.meshgrid(np.arange(n - 1), np.arange(NA), indexing='ij'); a = i * (NA + 1) + j; b = a + 1; c = a + NA + 1; d = c + 1
    return np.concatenate([np.stack([a, c, b], -1).reshape(-1, 3), np.stack([b, c, d], -1).reshape(-1, 3)])

def wrapg(g): return np.concatenate([g, g[:, :1]], 1)
def grid_normals(g):
    du = np.roll(g, -1, 1) - np.roll(g, 1, 1); dv = np.gradient(g, axis=0); n = np.cross(dv, du); l = np.linalg.norm(n, axis=2, keepdims=True)
    n = n / np.maximum(l, 1e-9); c = g.mean(1, keepdims=True)
    if ((g - c) * n).sum() < 0: n = -n
    return n

def raster_ids(V, k, parts):
    h, w = V.v[k]['m'].shape; Im = np.zeros((h, w), np.uint8); a = np.radians(PHI[k]); T = []
    for i, p in enumerate(parts):
        P, F = p['P'], p['F']; X, Y = V.px(k, P); D = P[:, 0] * np.sin(a) + P[:, 2] * np.cos(a)
        q = np.stack([X, Y], 1)[F]; T.append((D[F].mean(1), q, np.full(len(F), i + 1)))
    d = np.concatenate([t[0] for t in T]); q = np.round(np.concatenate([t[1] for t in T]) * 8).astype(np.int32); c = np.concatenate([t[2] for t in T])
    for i in np.argsort(d): cv2.fillConvexPoly(Im, q[i], int(c[i]), shift=3)
    return Im

def swapped(parts):
    M_ = np.array([-1, 1, 1.]); out = []
    for p in parts:
        if p['bone'][:3] in ('Arm', 'For', 'Pro'): p = dict(p, P=p['P'] * M_)
        out.append(p)
    return out

def samp(im, X, Y): return cv2.remap(im, X.astype(np.float32), Y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

def bake(V, parts, p, idx, scale):
    """一個部位的貼圖：列＝沿骨頭、欄＝繞骨頭角度（0＝正面，中央欄；接縫在背後）"""
    g = p['g']; n = len(g); per = np.linalg.norm(np.diff(wrapg(g), axis=1), axis=2).sum(1).max(); ln = np.linalg.norm(np.diff(g, axis=0), axis=2).mean(1).sum()
    W = int(np.clip(per * V.u * scale, 24, 700)); H = int(np.clip(ln * V.u * scale, 16, 700))
    vi = np.linspace(0, n - 1, H); ui = (np.arange(W) + .5) / W * NA
    MX, MY = np.meshgrid(ui, vi)
    def up(a):
        a = np.concatenate([a, a[:, :1]], 1).astype(np.float32); return cv2.remap(a, MX.astype(np.float32), MY.astype(np.float32), cv2.INTER_LINEAR)
    N = grid_normals(g); G = up(g); Nn = up(N); Nn /= np.maximum(1e-6, np.linalg.norm(Nn, axis=2, keepdims=True))
    m = p.get('mirror_g'); mi = (-np.arange(NA)) % NA
    gm = (g if m is None else m)[:, mi]; Nm = grid_normals(g if m is None else m)[:, mi]; Gm = up(gm); Nmm = up(Nm)
    Nmm /= np.maximum(1e-6, np.linalg.norm(Nmm, axis=2, keepdims=True)); midx = p.get('mirror_id', idx)
    acc = np.zeros((H, W, 3), np.float32); ws = np.zeros((H, W), np.float32)
    lo = np.zeros((H, W, 3), np.float32); lw = np.zeros((H, W), np.float32)
    def add(k, G_, N_, id_, pw):
        nonlocal acc, ws, lo, lw
        a = np.radians(PHI[k]); c = N_[..., 0] * np.sin(a) + N_[..., 2] * np.cos(a)
        G2 = G_ - N_ * .55 * np.clip(1.35 - c, 0, 1)[..., None]     # 邊緣往內取樣，避開輪廓黑線
        if p['name'][:3] == 'arm': cen = G_.mean(1, keepdims=True); G2 = cen + (G_ - cen) * (.62 if k == 2 else .75)   # 手臂細、旁邊就是衣服：只取靠近骨頭中線的顏色
        X, Y = V.px(k, G2); col = samp(V.v[k]['im'], X, Y).astype(np.float32)
        own = V.dist[k][id_ + 1] if id_ + 1 in V.dist[k] else None
        if own is None: return
        d = samp(own, X, Y); vis = np.clip((d - 1.5) / 3, 0, 1)
        if p.get('holes'): vis = vis * (col.min(-1) < 205)
        if p['name'][:3] == 'arm':                        # 朝身體內側的半邊不從正／背面取色（會沾到衣服），改用外側對摺
            sg = 1 if (N_ is Nmm) != (p['name'][3] == 'L') else -1; vis = vis * np.clip(1 + (N_[..., 0] * sg + .05) / .2, 0, 1) if k in (0, 4) else vis
        if p['name'] == 'head' and k == 2: pw = .12        # 臉以正面圖為主，側面圖從耳朵開始
        w = np.clip(c - .25, 0, 1) ** 1 * vis; ww = (w ** 7) * pw + 1e-9 * (w > 0)
        acc += col * ww[..., None]; ws += ww
        w2 = np.clip(c + .15, 0, 1) * np.clip(d - .5, 0, 1) * 1e-3 * ((col.min(-1) < 205) if p.get('holes') else 1); lo += col * w2[..., None]; lw += w2
    if p.get('swap'):                                      # 側面圖拍到的是另一隻手
        M_ = np.array([-1, 1, 1.]); add(0, G, Nn, idx, 1.); add(4, G, Nn, idx, 1.); add(2, G * M_, Nn * M_, idx, .8)
        if p['name'][3] != p['swap']: add(2, Gm * M_, Nmm * M_, midx, .25)
    elif p.get('fold'):
        Gf = G.copy(); cz = g[..., 2].mean(); Gf[..., 2] = cz + np.abs(G[..., 2] - cz); Nf = Nn.copy(); Nf[..., 2] = np.maximum(.3, np.abs(Nn[..., 2]))
        c0 = G.mean(1, keepdims=True); Gf[..., 0] = c0[..., 0] + (Gf[..., 0] - c0[..., 0]) * .93; add(0, Gf, Nf, idx, 1)
    else:
        for k, pw in ((0, 1.), (1, .02), (2, .8), (3, .02), (4, 1.)):
            if k in (1, 3) and p['name'][:3] == 'arm': continue   # 斜的兩張圖手臂和衣服疊在一起，不拿來畫手臂
            if k in (0, 4): add(k, G, Nn, idx, pw)
            else:
                nr = p.get('near', True)
                if nr: add(k, G, Nn, idx, pw)              # 原圖：角色右側
                add(k, Gm, Nmm, midx, pw)                  # 鏡像：左側
                if not nr and k != 2: add(k, G, Nn, idx, pw * .3)
    img = np.where((ws > 1e-7)[..., None], acc / np.maximum(ws, 1e-12)[..., None], lo / np.maximum(lw, 1e-12)[..., None])
    bad = (ws <= 1e-7) & (lw <= 1e-6)
    if p['name'][:3] in ('arm', 'leg', 'tor'):                   # 手腳朝內的那面圖上看不到：用同一隻手腳外側的顏色（左右對摺）
        weak = ws < 2e-4; fl = img[:, ::-1]; ok = ~weak[:, ::-1]
        img = np.where((weak & ok)[..., None], fl, img); bad = weak & ~ok
    img = np.clip(img, 0, 255).astype(np.uint8)
    if p['name'][:3] == 'arm':                            # 手臂內側會取到手和身體之間的輪廓線：細黑線用旁邊的布料蓋掉
        sg = 1 if p['name'][3] == 'L' else -1; k_ = max(5, int(W * .12)) | 1; cl = cv2.morphologyEx(img, cv2.MORPH_CLOSE, np.ones((1, k_), np.uint8))
        dk = (cv2.cvtColor(cl, cv2.COLOR_RGB2GRAY).astype(int) - cv2.cvtColor(img, cv2.COLOR_RGB2GRAY) > 38) & (Nn[..., 0] * sg < .55)
        dk = cv2.morphologyEx(cv2.dilate(dk.astype(np.uint8), np.ones((1, 3), np.uint8)), cv2.MORPH_OPEN, np.ones((max(7, int(H * .05)), 1), np.uint8))   # 只處理沿著手臂的長線，袖子的花紋不動
        dk = cv2.dilate(dk.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0; img = np.where(dk[..., None], cl, img)
    if 'w' in p:                                          # 手掌（短袖的人：整段前臂）：和手臂中線膚色差太多的＝旁邊衣服、輪廓線，補回膚色
        L_ = np.linalg.norm(np.diff(g.mean(1), axis=0), axis=1).cumsum(); L_ = np.r_[0, L_] / L_[-1]; tv = np.interp(vi, np.arange(n), L_)
        zones = [tv > .87] + ([np.interp(vi, np.arange(n), p['w']) > (-1 if p['bare'] == 'all' else .3)] if p.get('bare') else [])
        lab = lambda c: cv2.cvtColor(c.astype(np.uint8), cv2.COLOR_RGB2LAB).astype(np.float32); cen = G.mean(1); X, Y = V.px(0, cen)
        for zi, rw_ in enumerate(zones):
            r2 = rw_ & (tv < .97); ref = np.median(samp(V.v[0]['im'], X[None], Y[None])[0][r2], 0)
            if p.get('glove') and zi == 0: ref = np.array([238., 238., 232.])
            elif V.skin is not None:
                a_, b_ = lab(ref.reshape(1, 1, 3))[0, 0], lab(V.skin.reshape(1, 1, 3))[0, 0]
                if abs(a_[0] - b_[0]) > 18 or np.hypot(*(a_ - b_)[1:]) > 12: ref = V.skin
            d_ = lab(img) - lab(ref.reshape(1, 1, 3)); off = (np.abs(d_[..., 0]) > (45 if zi == 0 else 62)) | (np.hypot(d_[..., 1], d_[..., 2]) > 17)
            off = cv2.dilate(off.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0; img[off & rw_[:, None]] = ref
    if bad.all():
        img[:] = 150; return img
    if bad.any():
        pad = min(W, 40); I = np.concatenate([img[:, -pad:], img, img[:, :pad]], 1); Bm = np.concatenate([bad[:, -pad:], bad, bad[:, :pad]], 1).astype(np.uint8)
        q = .5; Is = cv2.resize(I, None, fx=q, fy=q, interpolation=cv2.INTER_NEAREST); Bs = (cv2.resize(Bm.astype(np.float32), (Is.shape[1], Is.shape[0]), interpolation=cv2.INTER_AREA) > 0).astype(np.uint8)
        f = cv2.resize(cv2.inpaint(Is, Bs, 4, cv2.INPAINT_TELEA), (I.shape[1], I.shape[0])); I = np.where(Bm[..., None] > 0, f, I); img = I[:, pad:pad + W]
    return img

def bake_view(V, parts, p, idx, k, shape):
    """第 k 張原圖直接貼到這個部位（不和其他張混合）。每一列依原圖和模型的左右邊緣對齊，
    背對鏡頭的那半邊沿用邊緣的顏色；被手臂、道具擋住的地方才補畫。"""
    g = p['g']; n = len(g); H, W = shape
    vi = np.linspace(0, n - 1, H); ui = (np.arange(W) + .5) / W * NA; MX, MY = np.meshgrid(ui, vi)
    up = lambda a: cv2.remap(np.concatenate([a, a[:, :1]], 1).astype(np.float32), MX.astype(np.float32), MY.astype(np.float32), cv2.INTER_LINEAR)
    G = up(g); N = up(grid_normals(g)); N /= np.maximum(1e-6, np.linalg.norm(N, axis=2, keepdims=True))
    a = np.radians(PHI[k]); ca, sa = np.cos(a), np.sin(a); c = N[..., 0] * sa + N[..., 2] * ca
    U = G[..., 0] * ca - G[..., 2] * sa; Yv = G[..., 1]
    lo, hi = U.min(1), U.max(1); yr = Yv.mean(1); dl = np.full(H, np.nan); dh = np.full(H, np.nan)
    lim_ = 4.0 if p['name'] == 'head' else 2.6
    for i in range(H):
        if yr[i] > p.get('hat', 999): continue
        r = V.run(k, yr[i], (lo[i] + hi[i]) / 2 + V.du[k])
        if not r: continue
        r = (r[0] - V.du[k], r[1] - V.du[k])
        if abs(r[0] - lo[i]) < lim_: dl[i] = r[0] - lo[i]
        if abs(r[1] - hi[i]) < lim_: dh[i] = r[1] - hi[i]
    def fillsm(d):
        ok = ~np.isnan(d)
        return np.zeros(H) if ok.sum() < 3 else sm(ndi.median_filter(np.interp(np.arange(H), np.nonzero(ok)[0], d[ok]), 9, mode='nearest'), max(3.0, H * .022))
    dl, dh = fillsm(dl) + .75, fillsm(dh) - .75           # 往內 0.75：不要取到原圖的輪廓黑線（外輪廓由描邊層畫）
    wd = np.maximum(hi - lo, 1e-3); q = (U - lo[:, None]) / wd[:, None]; U2 = U + dl[:, None] * (1 - q) + dh[:, None] * q
    # 背面：同一列、最近的可見點
    vis_side = c > .06; X = V.v[k]['uc'] + (U2 + V.du[k]) * V.u; Y = V.v[k]['bot'] - Yv * V.u
    img = samp(V.v[k]['im'], X, Y); own = V.dist[k].get(idx + 1)
    d = samp(own, X, Y) if own is not None else np.zeros((H, W), np.float32)
    good = vis_side & (d > .8); hidden = vis_side & ~good
    m3 = np.concatenate([good | hidden] * 3, 1); ind = ndi.distance_transform_edt(~m3, sampling=(6, 1), return_distances=False, return_indices=True)
    I3 = np.concatenate([img] * 3, 1); h3 = np.concatenate([hidden] * 3, 1)
    img = I3[ind[0], ind[1]][:, W:2 * W]; bad = h3[ind[0], ind[1]][:, W:2 * W]
    return img, bad, good & (c > .3) & (d > 2)

def fill(img, bad, mode=None):
    if not bad.any() or bad.all(): return img
    if mode:                                              # 衣服：沿同一列（直條紋沿同一欄）延伸，織帶花紋不會糊掉
        W = bad.shape[1]; b3 = cv2.dilate(np.concatenate([bad] * 3, 1).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
        ix = ndi.distance_transform_edt(b3, sampling=(7, 1) if mode == 'h' else (1, 5), return_distances=False, return_indices=True); o = np.concatenate([img] * 3, 1)[ix[0], ix[1]]
        sf = cv2.GaussianBlur(o, (0, 0), 2.0); w = cv2.GaussianBlur(b3.astype(np.float32), (0, 0), 1.5)[..., None]; return (o * (1 - w) + sf * w)[:, W:2 * W].astype(np.uint8)
    H, W = bad.shape; pad = min(W, 40); I = np.concatenate([img[:, -pad:], img, img[:, :pad]], 1); B_ = np.concatenate([bad[:, -pad:], bad, bad[:, :pad]], 1).astype(np.uint8)
    B_ = cv2.dilate(B_, np.ones((7, 7), np.uint8)); Is = cv2.resize(I, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)
    Bs = (cv2.resize(B_.astype(np.float32), (Is.shape[1], Is.shape[0]), interpolation=cv2.INTER_AREA) > 0).astype(np.uint8)
    f = cv2.resize(cv2.inpaint(Is, Bs, 4, cv2.INPAINT_TELEA), (I.shape[1], I.shape[0])); return np.where(B_[..., None] > 0, f, I)[:, pad:pad + W].astype(np.uint8)

def build(gid, path, Hm=1.4, dbg=False):
    s = SK[gid]; P5, Hf = prep(split5(path))
    if s.get('hairfix'):
        u = Hf / 100
        for k in range(5):
            f = {0: 0, 1: .5, 2: 1, 3: .5, 4: 0}[k]; L_, R_ = [], []
            for y, x0, x1, z0, z1 in s['hat']:
                a, b = (-x1, -x0) if k == 4 else (x0, x1); L_.append((P5[k]['uc'] + (a * (1 - f) + z0 * f) * u, P5[k]['bot'] - y * u)); R_.append((P5[k]['uc'] + (b * (1 - f) + z1 * f) * u, P5[k]['bot'] - y * u))
            m_ = P5[k]['m'].astype(np.uint8); cv2.fillPoly(m_, [np.round(L_ + R_[::-1]).astype(np.int32)], 1); P5[k]['m'] = m_ > 0
    V = Views(P5, Hf)
    y_ = np.linspace(s['neck'] + 2, s['neck'] + (100 - s['neck']) * .55, 60); x_ = np.linspace(-5, 5, 41); X, Y = np.meshgrid(x_, y_)   # 臉的膚色
    c_ = samp(P5[0]['im'], P5[0]['uc'] + X * V.u, P5[0]['bot'] - Y * V.u).reshape(-1, 3); l_ = cv2.cvtColor(c_[None], cv2.COLOR_RGB2LAB)[0].astype(int)
    ok_ = (l_[:, 0] > 90) & (l_[:, 1] > 133) & (l_[:, 1] < 165) & (l_[:, 2] > 138); V.skin = np.median(c_[ok_], 0) if ok_.sum() > 200 else None
    def assemble(pT, pH):
        parts = []
        ty, tE = torso(V, s, pT); hy, hE = head(V, s, pH)
        tr = body_rows(ty, tE, pT); parts.append(dict(name='torso', bone='Spine', g=np.concatenate([np.array(cap(tr, True)[::-1]), np.array(tr), np.array(hem_cap(tr[-1]))])))
        parts.append(dict(name='head', bone='Head', hat=s['hat'][-1][0] if s.get('hat') and not s.get('hatwarp') else 999, g=closed(body_rows(hy, hE, pH))))
        joints = {}
        gl, jl = leg_part(V, s, 'L'); gr, jr = leg_part(V, s, 'R')
        parts.append(dict(name='legR', bone='LegR', g=gr)); parts.append(dict(name='legL', bone='LegL', g=gl, mirror_g=gr, mirror_id=2, near=False))
        joints['LegL'], joints['LegR'] = jl, jr
        for q in 'RL':
            g_, w_, al_ = arm_part(V, s, q, gid); parts.append(dict(name='arm' + q, bone='Arm' + q, g=g_, w=w_, art=al_)); h_ = hand_part(V, s, q, gid); h_.update(name='hand' + q, bone='Fore' + q); parts.append(h_); joints['Prop' + q] = tuple(h_['grip'])
        for q in 'RL': joints['Arm' + q] = tuple(s[q][0]); joints['Fore' + q] = tuple(s[q][1])
        joints['Head'] = (0, s['neck'] - 1.5, (s['torso'][0][3] + s['torso'][0][4]) / 2); joints['Spine'] = (0, max(12, s['torso'][-1][0]), joints['Head'][2])
        for q in s['props']:
            if q['kind'] == 'loft':
                R = q['rows']; ys = np.concatenate([np.linspace(R[i][0], R[i + 1][0], max(2, int(abs(R[i][0] - R[i + 1][0]) / 4) + 1), endpoint=False) for i in range(len(R) - 1)] + [[R[-1][0]]])
                E = np.stack([np.interp(-ys, [-r[0] for r in R], [r[i] for r in R]) for i in (1, 2, 3, 4)], 1); rw = body_rows(ys, E, q['p'])
                g = np.concatenate([[rw[0].mean(0) + (rw[0] - rw[0].mean(0)) * .02], np.array(rw), [rw[-1].mean(0) + (rw[-1] - rw[-1].mean(0)) * .02]])
                parts.append(dict(name='prop', bone=q['bone'], g=g, fold=q['fold'], vd=not q['fold'], holes=q.get('holes')))
            elif q['kind'] == 'tube':
                rows, t, L, C, D, R = limb([q['a'], q['b']], [q['r'], q['r']], 5); parts.append(dict(name='prop', bone=q['bone'], g=ball_ends(rows, C, D, R), fold=True))
            else:
                r = slab_part(V, q)
                if r: r.update(name='slab', bone=q['bone']); parts.append(r)
        for p in parts:
            if 'g' in p:
                if len(p['g']) > 1 and p['g'][0, :, 1].mean() < p['g'][-1, :, 1].mean() and p['name'] == 'torso': p['g'] = p['g'][::-1]
                p['P'] = wrapg(p['g']).reshape(-1, 3); p['F'] = grid_faces(len(p['g'])); p['Nn'] = wrapg(grid_normals(p['g'])).reshape(-1, 3)
                a = p['P'][p['F']]; fn = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); 
                if (fn * p['Nn'][p['F'][:, 0]]).sum() < 0: p['F'] = p['F'][:, ::-1]
        return parts, joints
    def iou(k, parts, reg=False):
        M = V.v[k]['m']; I = raster_ids(V, k, parts) > 0
        if reg:
            best = max(((np.roll(I, d, 1) & M).sum() / (np.roll(I, d, 1) | M).sum(), d) for d in range(-40, 41, 2)); V.du[k] += best[1] / V.u; return best[0]
        return (I & M).sum() / (I | M).sum()
    parts, joints = assemble(2.4, 2.2)
    for k in (1, 3, 4): iou(k, parts, True)
    # 截面圓／方：用 45°、135° 剪影選
    best = None
    for pT in (2.0, 2.3, 2.7):
        for pH in (1.9, 2.2, 2.6):
            q, _ = assemble(pT, pH); v = iou(1, q) + iou(3, q)
            if best is None or v > best[0]: best = (v, pT, pH)
    parts, joints = assemble(best[1], best[2]); score = [iou(k, parts) for k in range(5)]
    I = raster_ids(V, 0, parts); t_ = np.isin(I, [3, 4]) & (V.m[0] > 0); darkleg = (P5[0]['im'].min(2) > 200)[t_].mean() < .012
    V.dist = []; handok = False
    if V.skin is not None:                                 # 衣服本來就接近膚色的人，不能用膚色找手
        I = raster_ids(V, 0, parts); l_ = cv2.cvtColor(P5[0]['im'], cv2.COLOR_RGB2LAB).astype(int); sk = cv2.cvtColor(V.skin.reshape(1, 1, 3).astype(np.uint8), cv2.COLOR_RGB2LAB)[0, 0].astype(int)
        yy = (P5[0]['bot'] - np.arange(I.shape[0])) / V.u; t_ = (I == 1) & (yy < s['neck'] - 14)[:, None]
        n_ = ((np.hypot(l_[..., 1] - sk[1], l_[..., 2] - sk[2]) < 13) & (np.abs(l_[..., 0] - sk[0]) < 45))[t_].mean(); handok = n_ < .12 or bool(s.get('hand'))
    for k in range(5):
        I = raster_ids(V, k, swapped(parts) if s['near'] == 'L' and k in (1, 2) else parts); d = {}
        # 手臂、道具和模型的位置總有一點點誤差：軀幹、腳要離它們遠一點才取色，身體上才不會印到手的邊
        lim = np.isin(I, [i + 1 for i, p in enumerate(parts) if p['name'][:3] in ('arm', 'han', 'pro', 'sla')]).astype(np.uint8)
        if k != 2:
            for q in 'RL' if k in (0, 4) else (s['near'] if k == 1 else 'R'):            # 斜的角度只有靠近鏡頭的手會擋到衣服
                Q_ = np.array(s[q], float); m_ = -1 if s['near'] == 'L' and k == 1 else 1; X_, Y_ = V.px(k, Q_ * [m_, 1, 1]); hw_ = np.linalg.norm(arm_uv(gid)[:, 1] - arm_uv(gid)[:, 0], axis=1) / 2
                for a_, r_ in ((0, np.median(hw_[:3]) * (.5 if k in (0, 4) else .8)), (1, np.median(hw_[-3:]) * .95), (2, 2.4)): cv2.line(lim, (int(X_[a_]), int(Y_[a_])), (int(X_[a_ + 1]), int(Y_[a_ + 1])), 1, max(1, int(2 * r_ * V.u)))
        if k == 2:                                         # 側面圖：描出來的手臂、手掌都不算衣服
            A_ = arm_uv(gid); q_ = lambda a: np.round(np.stack([P5[2]['uc'] + a[:, 0] * V.u, P5[2]['bot'] - a[:, 1] * V.u], 1)).astype(np.int32)
            cv2.fillPoly(lim, [q_(np.concatenate([A_[:, 0], A_[::-1, 1]]))], 1); cv2.fillPoly(lim, [q_(hand_uv(gid)['p'])], 1)
            if gid in FAR: cv2.fillPoly(lim, [q_(hand_uv(gid, True)['p'])], 1)
        for q in s.get('hideK', {}).get(k, []): cv2.fillPoly(lim, [np.round([[P5[k]['uc'] + a * V.u, P5[k]['bot'] - b * V.u] for a, b in q]).astype(np.int32)], 1)
        if k == 0:
            for q in s.get('hide', []): cv2.fillPoly(lim, [np.round([[P5[0]['uc'] + a * V.u, P5[0]['bot'] - b * V.u] for a, b in q]).astype(np.int32)], 1)
        kd = 9 if k in (0, 4) else 15; lim = cv2.dilate(lim, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kd, kd))) > 0
        hand = None                                        # 衣服上、手臂附近的膚色＝原圖的手，不印到身體上
        if handok and k in (1, 2, 3):
            lb_ = cv2.cvtColor(P5[k]['im'], cv2.COLOR_RGB2LAB).astype(int); sk = cv2.cvtColor(V.skin.reshape(1, 1, 3).astype(np.uint8), cv2.COLOR_RGB2LAB)[0, 0].astype(int)
            hand = (np.hypot(lb_[..., 1] - sk[1], lb_[..., 2] - sk[2]) < 13) & (np.abs(lb_[..., 0] - sk[0]) < 45) & (cv2.dilate(lim.astype(np.uint8), np.ones((61, 61), np.uint8)) > 0)
            yy = (P5[k]['bot'] - np.arange(hand.shape[0])) / V.u; hand[(yy < 24) | (yy > s['neck'] - 12)] = False
            if s['torso'][-1][0] > 34: hand[yy < s['torso'][-1][0] - 12] = False
            hand = cv2.dilate(cv2.morphologyEx(hand.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)), np.ones((13, 13), np.uint8)) > 0
        for i in np.unique(I):
            if not i: continue
            q = (I == i) & (V.m[k] > 0)
            if darkleg and parts[i - 1]['name'][:3] == 'leg': q &= cv2.dilate((P5[k]['im'].min(2) > 200).astype(np.uint8), np.ones((5, 5), np.uint8)) == 0
            if hand is not None and parts[i - 1]['name'] in ('torso', 'legL', 'legR'): q &= ~hand
            if parts[i - 1]['name'] in ('torso', 'legL', 'legR'): q &= ~lim
            d[int(i)] = cv2.distanceTransform(q.astype(np.uint8), cv2.DIST_L2, 3)
        V.dist.append(d)
    # ---- 貼圖：每個部位五層
    SC = .8; tiles = []
    for i, p in enumerate(parts):
        if 'g' in p:
            if p['name'][:3] == 'arm': tiles.append([(arm_tile(V, p), None)] * 5); continue
            base = bake(V, parts, p, i, SC)
            if p['name'] in ('torso', 'head', 'legL', 'legR') or p.get('vd'):
                L_ = [bake_view(V, parts, p, i, k, base.shape[:2]) for k in range(5)]
                Q = []
                for k in range(5):
                    im, bad = L_[k][0].copy(), L_[k][1].copy(); low = np.interp(np.linspace(0, len(p['g']) - 1, len(im)), np.arange(len(p['g'])), p['g'][..., 1].mean(1))[:, None] < s['neck'] - 7
                    if p['name'] != 'head':
                        for k2 in {0: (1, 2), 1: (0, 2), 2: (3, 1, 4, 0), 3: (4, 2), 4: (3, 2)}[k]:
                            for fl in (1, -1):
                                if fl < 0 and p['name'] != 'torso': continue
                                if p['name'][:3] == 'leg' and k2 not in (1, 2, 3): continue
                                u_ = bad & L_[k2][2][:, ::fl] & (low | (p['name'] != 'torso')); im[u_] = L_[k2][0][:, ::fl][u_]; bad &= ~u_
                    Q.append((im, bad))
                tiles.append(Q)
            else: tiles.append([(base, None)] * 5)
        else:
            k = p['view']; M = p['mask']; ys, xs = np.nonzero(M); x0, x1, y0, y1 = xs.min() - 2, xs.max() + 3, ys.min() - 2, ys.max() + 3
            x0, y0 = max(0, x0), max(0, y0); im = V.v[k]['im'][y0:y1, x0:x1].copy(); I = raster_ids(V, k, parts)[y0:y1, x0:x1]
            arms_ = [j + 1 for j, a_ in enumerate(parts) if a_['name'][:3] in ('arm', 'han')] if p['name'][:3] != 'han' else []
            own = (M[y0:y1, x0:x1] > 0) & ~np.isin(I, arms_)
            if k == 2 and p['name'] == 'slab':
                q_ = lambda a: np.round(np.stack([V.v[2]['uc'] + a[:, 0] * V.u - x0, V.v[2]['bot'] - a[:, 1] * V.u - y0], 1)).astype(np.int32); z_ = np.zeros(own.shape, np.uint8); A_ = arm_uv(gid)
                cv2.fillPoly(z_, [q_(np.concatenate([A_[:, 0], A_[::-1, 1]]))], 1); cv2.fillPoly(z_, [q_(hand_uv(gid)['p'])], 1); own &= cv2.dilate(z_, np.ones((9, 9), np.uint8)) == 0
            if p['holes']: own &= ~(cv2.dilate((im.min(2) > (215 if p['holes'] is True else p['holes'])).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0)
            g2 = own
            if p['name'][:3] == 'han':
                dt = cv2.distanceTransform(own.astype(np.uint8), cv2.DIST_L2, 5) / V.u; gy = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY).astype(int); sk = np.median(im[(dt > .8)], 0); md = np.median(gy[dt > .8])
                w = (np.clip((md - 18 - gy) / 25, 0, 1) * np.clip((.95 - dt) / .25, 0, 1) * .72)[..., None]; im = (im * (1 - w) + sk * w).astype(np.uint8)
            for r_ in ((2, 1) if p['name'] == 'slab' else ()):
                e = cv2.erode(own.astype(np.uint8), np.ones((2 * r_ + 1,) * 2, np.uint8)) > 0
                if e.sum() > .25 * own.sum(): g2 = e; break
            if g2.any(): q_ = ndi.distance_transform_edt(~g2, return_distances=False, return_indices=True); im = im[q_[0], q_[1]]
            p['o'] = (x0, y0); D_ = cv2.distanceTransform(g2.astype(np.uint8), cv2.DIST_L2, 3); nv = len(p['P'])   # 側邊取木頭中間的顏色，不取到黑線
            for a_ in range(nv):
                if p['sidev'][a_]:
                    cx_, cy_ = int(p['px'][a_, 0] - x0), int(p['px'][a_, 1] - y0); xa, ya = max(0, cx_ - 9), max(0, cy_ - 9); w_ = D_[ya:cy_ + 10, xa:cx_ + 10]
                    if w_.size and w_.max() > 0: yy, xx = np.unravel_index(w_.argmax(), w_.shape); p['px'][a_] = (xa + xx + x0, ya + yy + y0)
            tiles.append([(im, None)] * 5)
    nid = {p['name']: i for i, p in enumerate(parts) if p['name'] in ('legL', 'legR')}
    out = []
    for i, p in enumerate(parts):
        L_ = []
        for k in range(5):
            im, bad = tiles[i][k]
            if bad is not None:
                if p['name'][:3] == 'leg':                 # 另一隻腳擋住的地方：用那隻腳同一面的顏色
                    im2, b2 = tiles[nid['legR' if p['name'] == 'legL' else 'legL']][k]; h, w = im.shape[:2]
                    im2 = cv2.resize(im2, (w, h)); b2 = cv2.resize(b2.astype(np.uint8), (w, h)) > 0; u_ = bad & ~b2; im = np.where(u_[..., None], im2, im); bad = bad & ~u_
                im = fill(im, bad, s.get('fillmode') if p['name'] == 'torso' else None)
            L_.append(im)
        out.append(L_)
    tiles = out; T0 = [t[0] for t in tiles]
    order = sorted(range(len(T0)), key=lambda i: -T0[i].shape[0]); g = 4; best = None
    for W in (512, 768, 1024, 1280):
        if max(t.shape[1] for t in T0) + 2 * g > W: continue
        x = y = rh = 0; ps = {}
        for i in order:
            h, w = T0[i].shape[:2]
            if x + w + 2 * g > W: x = 0; y += rh; rh = 0
            ps[i] = (x + g, y + g); x += w + 2 * g; rh = max(rh, h + 2 * g)
        H = (y + rh + 7) // 8 * 8
        if 5 * H <= 4096 and (best is None or W * H < best[0]): best = (W * H, W, H, ps)
    _, W, H, pos = best; atlas = np.full((5 * H, W, 3), 128, np.uint8)
    for k in range(5):
        for i in range(len(parts)):
            t = tiles[i][k]; X, Y = pos[i]; h, w = t.shape[:2]; tt = cv2.copyMakeBorder(t, g, g, g, g, cv2.BORDER_WRAP if 'g' in parts[i] else cv2.BORDER_REPLICATE)
            if 'g' in parts[i]: tt[:g] = tt[g]; tt[-g:] = tt[-g - 1]
            atlas[k * H + Y - g:k * H + Y + h + g, X - g:X + w + g] = tt
    # ---- 合併
    Ps, Ns, Us, Fs, Js, Ws = [], [], [], [], [], []; off = 0; Um = []
    mirp = {i: nid.get({'legL': 'legR', 'legR': 'legL'}.get(p['name']), i) for i, p in enumerate(parts)}
    for i, p in enumerate(parts):
        X, Y = pos[i]; h, w = T0[i].shape[:2]; n = len(p['P'])
        if 'g' in p:
            r = len(p['g']); v, u = np.meshgrid(np.arange(r) / (r - 1), np.arange(NA + 1) / NA, indexing='ij'); U = np.stack([X + u.ravel() * w, Y + .5 + v.ravel() * (h - 1)], 1); N = p['Nn']
            if p['name'] in ('torso', 'head', 'legL', 'legR') or p.get('vd'):
                Xm, Ym = pos[mirp[i]]; hm, wm = T0[mirp[i]].shape[:2]; Umi = np.stack([Xm + (1 - u.ravel()) * wm, Ym + .5 + v.ravel() * (hm - 1)], 1)
            else: Umi = U
        else:
            U = p['px'] - np.array(p['o']) + np.array([X, Y]) + .5; Umi = U; N = p['NN'] / np.linalg.norm(p['NN'], axis=1, keepdims=True)
        J = np.zeros((n, 4), np.uint8); Wt = np.zeros((n, 4), np.float32); b = p['bone']
        J[:, 0] = BI[b]; Wt[:, 0] = 1
        if 'w' in p:
            ww = np.repeat(p['w'], NA + 1); J[:, 1] = BI['Fore' + b[-1]]; Wt[:, 0] = 1 - ww; Wt[:, 1] = ww
        Ps.append(p['P']); Ns.append(N); Us.append(U / [W, H]); Um.append(Umi / [W, H]); Fs.append(p['F'] + off); Js.append(J); Ws.append(Wt); off += n
    k = Hm / 100; P = np.concatenate(Ps); lift = max(0, -P[:, 1].min()); P = P + [0, lift, 0]; P = P * k
    return dict(P=P, N=np.concatenate(Ns), UV=np.concatenate(Us), UVm=np.concatenate(Um), F=np.concatenate(Fs), J=np.concatenate(Js), W=np.concatenate(Ws), atlas=atlas,
                joints={a: (np.array(b) + [0, lift, 0]) * k for a, b in joints.items()}, score=score, name=gid, parts=len(parts))

def export(M, path):
    g = GLB(); ok, jpg = cv2.imencode('.jpg', M['atlas'][:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, 88])
    mat = g.material(g.image(jpg.tobytes()), M['name']); g.j['materials'][mat]['extras'] = {'bonePaint': 5}
    pos = [np.array(M['joints'].get(n, (0, 0, 0)), float) for n in BONES]
    ids = [g.node(name=n, translation=[float(v) for v in pos[i] - (pos[PAR[i]] if i in PAR else 0)]) for i, n in enumerate(BONES)]
    for i in range(len(BONES)):
        ch = [ids[c] for c in PAR if PAR[c] == i]
        if ch: g.j['nodes'][ids[i]]['children'] = ch
    I = []
    for p in pos: m = np.eye(4); m[:3, 3] = -p; I.append(m.T)
    sk = g.skin(ids, np.stack(I), ids[0])
    me = g.mesh(M['P'], M['N'], M['UV'], M['F'], mat, M['J'], M['W'], M['name'], extra_uv=(M['UVm'],))
    top = g.node(name=M['name'] + '_root', children=[ids[0], g.node(name=M['name'], mesh=me, skin=sk)]); g.j['scenes'][0]['nodes'] = [top]
    g.write(path); return os.path.getsize(path)

if __name__ == '__main__':
    SRC = os.path.join(B.ROOT, 'docs', 'turnarounds5'); only = set(sys.argv[1].split(',')) if len(sys.argv) > 1 else None
    for r in csv.DictReader(open(os.path.join(SRC, 'MANIFEST.csv'), encoding='utf-8-sig')):
        gid = r['GLB_File'][:-4]
        if gid not in SK or (only and gid not in only): continue
        M = build(gid, os.path.join(SRC, r['Image_Path'])); sz = export(M, os.path.join(B.DST, gid + '.glb'))
        print('%-11s 剪影吻合 %s  三角形 %d  貼圖 %s  %d KB' % (gid, ' '.join('%.2f' % v for v in M['score']), len(M['F']), M['atlas'].shape[:2], sz // 1024), flush=True)
