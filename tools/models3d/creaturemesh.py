"""魔王、小怪：先骨架 → 每個部位一塊封閉多邊形 → 依五視圖貼圖。
python3 tools/models3d/creaturemesh.py [id,id,...]

- 部位的外形照原圖描（creatures.py）：F＝正面圖的範圍、S＝側面圖的範圍。F 決定正面輪廓，S 每一列的前後緣決定厚度，
  所以正面、側面的輪廓都和原圖一樣，不會像舊的「剪影雕刻」那樣邊緣碎裂、出現橫縫。
- 每個部位綁在自己的骨頭上（手、腳、頭、尾巴、翅膀、道具），動的時候整塊轉，貼圖不會拉扯。
- 貼圖：五張原圖各貼一層，每個部位只取自己看得到的像素，被別的部位擋住的地方補畫；鏡頭從另一側看時左右鏡像。
單位＝身高的 1/100；x 角色左手為 +、y 離地、z 正面為 +。"""
import os, sys, csv, numpy as np, cv2
from scipy import ndimage as ndi
from scipy.spatial import Delaunay
import scipy.sparse as sp, scipy.sparse.linalg as spl
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from five import torso_center
from seg import fg_mask
from gltf import GLB
from creatures import CR, OPT
import build93 as B

SRC = os.path.join(B.ROOT, 'docs', 'turnarounds5')
DIRS = [0, -1, -2, -3, 4, 1, 2, 3]
cr2 = lambda a, b: a[..., 0] * b[..., 1] - a[..., 1] * b[..., 0]
K = 8            # 每單位幾格（幾何用的遮罩）

# ------------------------------------------------------------ 讀圖
def load(gid, path):
    o = OPT.get(gid, {}); im = cv2.imread(path)[:, :, ::-1].copy(); H, W = im.shape[:2]
    if 'm' in o:
        bg = np.median(np.concatenate([im[:8].reshape(-1, 3), im[-8:].reshape(-1, 3)]), 0)
        m = (np.abs(im.astype(int) - bg).max(2) > o['m']); m = ndi.binary_fill_holes(cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) > 0)
    else: m = fg_mask(im, thr=B.THR.get(gid, 10), solid=gid in B.SOLID, shadow=gid not in B.NOSHADOW)
    # 依「一整塊」分給五張圖，不用直線切（伸出去的手才不會被切掉）；跨兩張圖的才用直線切開
    occ = m.sum(0).astype(float); cuts = [0]
    for k in range(1, 5):
        if 'cuts' in o: cuts.append(int(o['cuts'][k - 1] * W)); continue
        b = int(W * k / 5); lo, hi = max(1, b - int(W * .06)), min(W - 1, b + int(W * .06)); cuts.append(lo + int(np.argmin(occ[lo:hi] + np.abs(np.arange(lo, hi) - b) * 1e-3)))
    cuts.append(W); lab, n = ndi.label(m, np.ones((3, 3))); M = [np.zeros_like(m) for _ in range(5)]
    for i, sl in enumerate(ndi.find_objects(lab)):
        q = lab[sl] == i + 1; a = q.sum()
        if a < 40: continue
        xs = np.nonzero(q.any(0))[0] + sl[1].start; own = [q[:, max(0, cuts[k] - sl[1].start):max(0, cuts[k + 1] - sl[1].start)].sum() / a for k in range(5)]; k = int(np.argmax(own))
        if own[k] > .75 or 'cuts' in o and own[k] > .5: M[k][sl] |= q
        else:
            for k in range(5): z = np.zeros_like(m); z[sl] = q; z[:, :cuts[k]] = 0; z[:, cuts[k + 1]:] = 0; M[k] |= z
    if 'boxes' in o:
        for k, (a, b) in enumerate(o['boxes']): M[k] = m.copy(); M[k][:, :a] = 0; M[k][:, b:] = 0
    V = []; Hf = None
    for k in range(5):
        mk = M[k]; l2, n2 = ndi.label(ndi.binary_dilation(mk, iterations=6))
        if n2 > 1: sz = ndi.sum(mk, l2, range(1, n2 + 1)); mk = mk & np.isin(l2, [i + 1 for i in range(n2) if sz[i] >= .02 * sz.max()])
        ys, xs = np.nonzero(mk); x0, x1 = max(0, xs.min() - o.get('pad', 60)), min(W, xs.max() + o.get('pad', 60)); I = im[:, x0:x1].copy(); mk = mk[:, x0:x1]
        if k in o.get('flip', ()): I = I[:, ::-1].copy(); mk = mk[:, ::-1].copy()
        bot, top = ys.max(), ys.min(); h = bot - top
        if Hf is None: Hf = h
        s = Hf / h
        if abs(s - 1) > .015:
            I = cv2.resize(I, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); mk = cv2.resize(mk.astype(np.uint8), (I.shape[1], I.shape[0]), interpolation=cv2.INTER_NEAREST) > 0; ys, xs = np.nonzero(mk); bot = ys.max(); h = bot - ys.min()
        bgc = np.median(np.concatenate([im[:8].reshape(-1, 3), im[-8:].reshape(-1, 3)]), 0)
        if o.get('ref', {}).get(k): o_uc = (o['ref'][k] - x0) * (s if abs(s - 1) > .015 else 1)
        V.append(dict(im=I, m=mk, bot=int(bot), uc=o_uc if o.get('ref', {}).get(k) else torso_center(mk, bot, h), bg=bgc))
    return V, Hf / 100.0

# ------------------------------------------------------------ 範圍
def rect(a, b, c, d): return [(a, c), (b, c), (b, d), (a, d)]

def region(v, u, poly, o, mirror=False):
    """多邊形 ∩ 去背遮罩 → 原圖像素上的範圍"""
    P = np.array(poly, float) * ([-1, 1] if mirror else [1, 1]); q = np.stack([v['uc'] + P[:, 0] * u, v['bot'] - P[:, 1] * u], 1)
    R = np.zeros(v['m'].shape, np.uint8); cv2.fillPoly(R, [np.round(q * 8).astype(np.int32)], 1, shift=3); R = R > 0
    if o.get('x'): return R
    m = v['m']
    if o.get('tight'): m = np.abs(v['im'].astype(int) - v['bg']).max(2) > o['tight']; m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) > 0
    elif o.get('h'): m = m & (np.abs(v['im'].astype(int) - v['bg']).max(2) > 26)
    if not o.get('h') and not o.get('tight'): m = v['mf']
    R &= m
    if not o.get('h'):
        h_ = ndi.binary_fill_holes(R) & ~R; l_, n_ = ndi.label(h_)
        if n_: z_ = ndi.sum(h_, l_, range(1, n_ + 1)); R |= np.isin(l_, [i + 1 for i in range(n_) if z_[i] < (80 if o.get('tight') else 6) * u * u])
    R = cv2.morphologyEx(R.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))); l, n = ndi.label(R, np.ones((3, 3)))
    if n > 1: z = ndi.sum(R, l, range(1, n + 1)); R = np.isin(l, [i + 1 for i in range(n) if z[i] >= (.03 if o.get('h') else .12) * z.max()])
    return R > 0

def rows_of(R, v, u, ys):
    """範圍 → 每個高度的左右緣（單位），沒有的列＝nan"""
    out = np.full((len(ys), 2), np.nan)
    for i, y in enumerate(ys):
        r = int(round(v['bot'] - y * u))
        if 0 <= r < R.shape[0]:
            c = np.nonzero(R[r])[0]
            if len(c): out[i] = (c[0] - v['uc']) / u, (c[-1] + 1 - v['uc']) / u
    return out

def smf(a, med=5, s=1.2):
    a = np.array(a, float); ok = ~np.isnan(a[:, 0]); i = np.arange(len(a))
    if ok.sum() < 1: return None
    a = np.stack([np.interp(i, i[ok], a[ok, j]) for j in range(a.shape[1])], 1)
    return ndi.gaussian_filter1d(ndi.median_filter(a, (med, 1), mode='nearest'), s, axis=0, mode='nearest')

# ------------------------------------------------------------ 膨脹
def poisson(M):
    """∇²φ＝-1（邊界 0）→ √φ：橢圓會剛好變成橢圓球，任何形狀都能平滑鼓起來"""
    idx = -np.ones(M.shape, int); n = M.sum(); idx[M] = np.arange(n); yy, xx = np.nonzero(M); r = []; c = []
    for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0)):
        Y, X = yy + dy, xx + dx; ok = (Y >= 0) & (Y < M.shape[0]) & (X >= 0) & (X < M.shape[1]); j = np.full(len(yy), -1); j[ok] = idx[Y[ok], X[ok]]; q = j >= 0; r.append(np.nonzero(q)[0]); c.append(j[q])
    r = np.concatenate(r); c = np.concatenate(c); A = sp.csc_matrix((-np.ones(len(r)), (r, c)), (n, n)) + sp.identity(n, format='csc') * 4
    f = np.zeros(M.shape); f[M] = np.sqrt(np.maximum(spl.spsolve(A, np.ones(n)), 0)); return f

def puff(p, V, u):
    """base＝0：輪廓取正面圖、厚度取側面圖；base＝2：相反。"""
    b = p['base']; R = p['R'][b]; v = V[b]; o = p['o']
    ys, xs = np.nonzero(R); lo = np.array([(xs.min() - v['uc']) / u - 1, (v['bot'] - ys.max()) / u - 1.]); hi = np.array([(xs.max() - v['uc']) / u + 1, (v['bot'] - ys.min()) / u + 1.])
    sz = np.ceil((hi - lo) * K).astype(int)
    A = np.array([[K / u, 0, (-v['uc'] / u - lo[0]) * K], [0, -K / u, (v['bot'] / u - lo[1]) * K]])
    M = cv2.warpAffine(R.astype(np.uint8) * 255, A, (sz[0], sz[1]), flags=cv2.INTER_LINEAR); M = (cv2.GaussianBlur(M, (0, 0), 1.6) > 120).astype(np.uint8)       # 列 0＝最低
    dt = cv2.distanceTransform(M, cv2.DIST_L2, 5) / K
    cs, hr = cv2.findContours(M, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); con = []; loops = []; stp = o.get('step', .95)
    for c in cs:
        c = c[:, 0].astype(float)
        if cv2.contourArea(c.astype(np.float32)) < 1.2 * K * K: continue
        c = np.stack([ndi.gaussian_filter1d(c[:, i], 2.0, mode='wrap') for i in (0, 1)], 1)
        d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.concatenate([c, c[:1]]), axis=0), axis=1))]; n = max(6, int(d[-1] / (stp * K))); t = np.linspace(0, d[-1], n, endpoint=False)
        c = np.stack([np.interp(t, d, np.r_[c[:, i], c[0, i]]) for i in (0, 1)], 1); loops.append((sum(len(x) for x in con), n)); con.append(c / K + lo + .5 / K)
    con = np.concatenate(con); at = lambda F, P: cv2.remap(F.astype(np.float32), (((P[:, 0] - lo[0]) * K - .5)[None]).astype(np.float32), (((P[:, 1] - lo[1]) * K - .5)[None]).astype(np.float32), cv2.INTER_LINEAR)[0]
    g = o.get('grid', 1.9 if sz.max() / K > 45 else 1.5); gx, gy = np.meshgrid(np.arange(lo[0], hi[0], g), np.arange(lo[1], hi[1], g)); gx[1::2] += g / 2; I = np.stack([gx.ravel(), gy.ravel()], 1); I = I[at(dt, I) > .42 * g]
    P2 = np.concatenate([con, I]); T = Delaunay(P2).simplices; T = T[(at(dt, P2[T].mean(1)) > .03) & (np.abs(cr2(P2[T[:, 1]] - P2[T[:, 0]], P2[T[:, 2]] - P2[T[:, 0]])) > 1e-3)]; nc = len(con)
    # 厚度
    f2 = cv2.resize(M, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA) > 0; f2 = np.pad(f2, 1); f = poisson(f2)[1:-1, 1:-1]; f = cv2.resize(f, (M.shape[1], M.shape[0]), interpolation=cv2.INTER_CUBIC); f = np.maximum(f, 0) * M
    f *= np.clip(dt / .35, 0, 1) ** .5
    yy = lo[1] + (np.arange(M.shape[0]) + .5) / K
    if p['ext'] is not None:
        E = np.tile(np.array(p['ext'], float), (len(yy), 1)); s = f / f.max()
    else:
        E = p['zrow'](yy); rm = f.max(1); rm = np.maximum(ndi.gaussian_filter1d(rm, 3.0 * K), .22 * f.max()); s = np.clip(f / rm[:, None], 0, 1)
        E = E.copy()
    s = np.clip(s, 0, 1); e = o.get('e', 0.)
    if o.get('p'): s = 1 - (1 - s) ** o['p']
    zc = np.interp(P2[:, 1], yy, E.mean(1)); hz = np.interp(P2[:, 1], yy, np.ptp(E, axis=1) / 2); sv = np.clip(at(s, P2), 0, 1); sv[:nc] = 0
    if o.get('bend'): bx = np.array(sorted(o['bend']), float); zc = zc + np.interp(P2[:, 0], bx[:, 0], bx[:, 1])
    w = hz * (e + (1 - e) * sv); n = len(P2)
    if e > .02:
        F_ = np.concatenate([P2, zc[:, None] + w[:, None]], 1); B_ = np.concatenate([P2, zc[:, None] - w[:, None]], 1); P = np.concatenate([F_, B_]); bk = np.arange(n) + n
    else:
        F_ = np.concatenate([P2, zc[:, None] + w[:, None]], 1); B_ = np.concatenate([P2[nc:], (zc - w)[nc:, None]], 1); P = np.concatenate([F_, B_]); bk = np.r_[np.arange(nc), np.arange(nc, n) + n - nc]
    a = P2[T]; c_ = cr2(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); T[c_ < 0] = T[c_ < 0][:, ::-1]; tri = [T, bk[T[:, ::-1]]]
    if e > .02:
        used = np.zeros(n, bool); used[T.ravel()] = True
        for st, ln in loops:
            i = np.arange(ln) + st; j = (np.arange(ln) + 1) % ln + st; ok = used[i] & used[j]; i, j = i[ok], j[ok]
            mid = (P2[i] + P2[j]) / 2; d = P2[j] - P2[i]; nr = np.stack([d[:, 1], -d[:, 0]], 1); out = at(dt, mid + nr * .4 / np.maximum(1e-6, np.linalg.norm(nr, axis=1, keepdims=True))) < at(dt, mid - nr * .4 / np.maximum(1e-6, np.linalg.norm(nr, axis=1, keepdims=True)))
            i2, j2 = np.where(out, i, j), np.where(out, j, i); tri += [np.stack([i2, i2 + n, j2], 1), np.stack([j2, i2 + n, j2 + n], 1)]
    F = np.concatenate(tri); G = np.concatenate([np.full(len(t), min(q, 2)) for q, t in enumerate(tri)])        # 0 前面 1 後面 2 側牆
    if e > .02:
        W_ = F[G == 2]; nf = (G < 2).sum(); ex = P[W_].reshape(-1, 3); F = np.concatenate([F[:nf], np.arange(len(ex)).reshape(-1, 3) + len(P)]); P = np.concatenate([P, ex])
    if b == 2: P = np.stack([P[:, 2], P[:, 1], P[:, 0]], 1); F = F[:, ::-1]       # (z,y,x) → (x,y,z)
    vg = np.zeros(len(P), int); vg[F.ravel()] = np.repeat(G, 3)
    if e > .02 and len(F) > nf:                            # 側牆朝左右（x）還是前後（z），或朝上下
        a = P[F[nf:]]; c_ = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); c_ /= np.maximum(1e-9, np.linalg.norm(c_, axis=1, keepdims=True)); h_ = c_[:, 0 if b == 0 else 2]
        t_ = np.where(np.abs(h_) > .55, np.where(h_ > 0, 2, 3), 4); vg[F[nf:].ravel()] = np.repeat(t_, 3)
    if o.get('sag'): P, F, vg = sag(P, F, vg, o['sag'])
    k = np.unique(F); r = np.full(len(P), -1); r[k] = np.arange(len(k)); p['vg'] = vg[k]; return P[k], r[F]

def sag(P, F, vg, pts, st=12.):
    """沿 x 方向上下彎（例如中間下陷的瓦片）：先把橫向的長三角形切短，再依 pts＝[(x, 高低)] 移動。"""
    P = list(P); vg = list(vg); Q = [tuple(t) for t in F]; out = []
    while Q:
        t = Q.pop(); e = [abs(P[t[i]][0] - P[t[(i + 1) % 3]][0]) for i in range(3)]; i = int(np.argmax(e))
        if e[i] <= st: out.append(t); continue
        a, b, c = t[i], t[(i + 1) % 3], t[(i + 2) % 3]; m = len(P); P.append((P[a] + P[b]) / 2); vg.append(vg[a]); Q += [(a, m, c), (m, b, c)]
    P = np.array(P); q = np.array(sorted(pts), float); P[:, 1] += np.interp(P[:, 0], q[:, 0], q[:, 1]); return P, np.array(out), np.array(vg)

def tube(pts, rad, closed=False, n=None, na=12):
    J = np.array(pts, float);
    if closed: J = np.concatenate([J, J[:1]])
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(J, axis=0), axis=1))]; n = n or max(4, int(L[-1] / 1.6)); t = np.linspace(0, L[-1], n, endpoint=not closed)
    C = np.stack([np.interp(t, L, J[:, i]) for i in range(3)], 1); r = np.interp(t / L[-1], np.linspace(0, 1, len(np.atleast_1d(rad))), np.atleast_1d(rad)) if np.ndim(rad) else np.full(n, rad)
    D = (np.roll(C, -1, 0) - np.roll(C, 1, 0)) if closed else np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); f = np.array([.13, .9, .42]); rows = []; th = np.arange(na) / na * 2 * np.pi
    for i in range(n): f = f - D[i] * (f @ D[i]); f /= np.linalg.norm(f); g = np.cross(D[i], f); rows.append(C[i] + r[i] * (np.outer(np.cos(th), f) + np.outer(np.sin(th), g)))
    G = np.array(rows); F = []; m = n if closed else n - 1
    for i in range(m):
        i2 = (i + 1) % n
        if closed and i2 == 0: sh = int(np.argmin(np.linalg.norm(G[0] - G[-1][0], axis=1)))
        else: sh = 0
        for j in range(na): a, b = i * na + j, i * na + (j + 1) % na; c, d = i2 * na + (j + sh) % na, i2 * na + (j + 1 + sh) % na; F += [(a, c, b), (b, c, d)]
    P = G.reshape(-1, 3); nr = 8; tr_ = np.abs((np.arange(n) % (2 * nr)) - nr) / nr; ar_ = np.abs((np.arange(na) % na) - na / 2) / (na / 2); tuv = np.stack([np.tile(ar_, n), np.repeat(tr_, na)], 1)
    if not closed: tuv = np.concatenate([tuv, [[.5, tr_[0]], [.5, tr_[-1]]]])
    if not closed: P = np.concatenate([P, C[:1], C[-1:]]); k = n * na; F += [(k, j, (j + 1) % na) for j in range(na)] + [(k + 1, (n - 1) * na + (j + 1) % na, (n - 1) * na + j) for j in range(na)]
    F = np.array(F); a = P[F]; c = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); q = a.mean(1); i = np.clip(np.argmin(np.linalg.norm(q[:, None] - C[None], axis=2), 1), 0, n - 1)
    if ((c * (q - C[i])).sum(1) > 0).mean() < .5: F = F[:, ::-1]
    return P, F, tuv

def strip_tube(V, u, k, pts, r, bright, na=16, n=110):
    """pts＝第 k 張圖上的中心線 (圖上x, y, z)，頭尾相接。把原圖沿中心線拉直成長條當貼圖，花紋不重複。"""
    J = np.array(pts, float); J = np.concatenate([J, J[:1]]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(J[:, :2], axis=0), axis=1))]; t = np.linspace(0, L[-1], n + 1); C = np.stack([np.interp(t, L, J[:, i]) for i in range(3)], 1)[:-1]
    C = ndi.gaussian_filter1d(C, 1.8, axis=0, mode='wrap'); C = np.concatenate([C, C[:1]]); T = np.gradient(np.concatenate([C[-3:-1], C, C[1:3]]), axis=0)[2:-2]; T2 = T[:, :2] / np.linalg.norm(T[:, :2], axis=1, keepdims=True); N2 = np.stack([-T2[:, 1], T2[:, 0]], 1)
    W = int(2 * r * u); H = int(L[-1] * u); vi = np.linspace(0, n, H); c = np.linspace(-1, 1, W)[None] * r * .8; P0 = np.stack([np.interp(vi, np.arange(n + 1), C[:, i]) for i in (0, 1)], 1); NN = np.stack([np.interp(vi, np.arange(n + 1), N2[:, i]) for i in (0, 1)], 1)
    X = V[k]['uc'] + (P0[:, :1] + c * NN[:, :1]) * u; Y = V[k]['bot'] - (P0[:, 1:] + c * NN[:, 1:]) * u; S = cv2.remap(V[k]['im'], X.astype(np.float32), Y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    a, b = bright; ia, ib = int(a * H), int(b * H); good = np.zeros(H, bool); good[ia:ib] = True; src = S[ia:ib]                    # 原圖上清楚的那一段；半透明、被擋住的地方接著用同一段的花紋
    i = np.nonzero(~good)[0]; S[i] = src[(i - ib) % len(src)] if ib > ia else S[i]
    sg = 1 if k == 0 else -1; G = []; UVt = []; th = np.arange(na + 1) / na * 2 * np.pi
    for q in range(n + 1):
        nx = np.array([sg * N2[q, 0], N2[q, 1], 0]); w = np.array([sg * T2[q, 0], T2[q, 1], T[q, 2] / max(1e-6, np.linalg.norm(T[q, :2]))]); w /= np.linalg.norm(w); nx = nx - w * (nx @ w); nx /= np.linalg.norm(nx); bz = np.cross(w, nx)
        G.append(np.array([sg * C[q, 0], C[q, 1], C[q, 2]]) + r * (np.outer(np.cos(th), nx) + np.outer(np.sin(th), bz))); UVt.append(np.stack([.5 + .5 * np.cos(th), np.full(na + 1, q / n)], 1))
    P = np.concatenate(G); U = np.concatenate(UVt); F = []; m = na + 1
    for q in range(n):
        for j in range(na): a_, b_ = q * m + j, q * m + j + 1; F += [(a_, a_ + m, b_), (b_, a_ + m, b_ + m)]
    F = np.array(F); a_ = P[F]; cr = np.cross(a_[:, 1] - a_[:, 0], a_[:, 2] - a_[:, 0]); cc = np.repeat(np.stack([sg * C[:-1, 0], C[:-1, 1], C[:-1, 2]], 1), 2 * na, 0)
    if ((cr * (a_.mean(1) - cc)).sum(1) > 0).mean() < .5: F = F[:, ::-1]
    # 外側的背棘
    mid = np.array([np.sign(C[:, 0]) * 16, np.full(n + 1, 30.)]).T; EP, EF, EU = [], [], []; o = len(P)
    for q in range(2, n, 5):
        d = C[q, :2] - mid[q]; s_ = np.sign(d @ N2[q]) or 1
        if abs(C[q, 0]) < 7: continue
        nx = np.array([sg * N2[q, 0], N2[q, 1], 0]) * s_; w = np.array([sg * T2[q, 0], T2[q, 1], 0]); ct = np.array([sg * C[q, 0], C[q, 1], C[q, 2]]) + nx * r * .9; z = np.array([0, 0, 1.])
        ct = ct - nx * .8; B = [ct + w * 2.5, ct + z * 2.0, ct - w * 2.5, ct - z * 2.0, ct + nx * 4.4 - w * 1.6]; EP += B; EU += [[.5 + .3 * s_, q / n]] * 4 + [[.5 - .1 * s_, q / n]]; B = np.array(B); fw = np.cross(B[1] - B[0], B[4] - B[0]) @ (B[[0, 1, 4]].mean(0) - B.mean(0)) > 0; EF += [(o + x, o + (x + 1) % 4, o + 4) if fw else (o + (x + 1) % 4, o + x, o + 4) for x in range(4)]; o += 5
    return np.concatenate([P, np.array(EP)]), np.concatenate([F, np.array(EF)]), np.concatenate([U, np.array(EU)]), S

def vnormals(P, F):
    q = np.unique(np.round(P * 50).astype(int), axis=0, return_inverse=True)[1].ravel(); F0 = F; F = q[F]; U = np.zeros((q.max() + 1, 3)); U[q] = P; P = U; a = P[F]; fn = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); N = np.zeros_like(P)
    for i in range(3): np.add.at(N, F[:, i], fn)
    return (N / np.maximum(1e-9, np.linalg.norm(N, axis=1, keepdims=True)))[q]

# ------------------------------------------------------------ 建模
def build(gid):
    path = [r for r in csv.DictReader(open(os.path.join(SRC, 'MANIFEST.csv'), encoding='utf-8-sig')) if r['GLB_File'] == gid + '.glb'][0]['Image_Path']
    V, u = load(gid, os.path.join(SRC, path))
    for v in V:
        h_ = ndi.binary_fill_holes(v['m']) & ~v['m']; l_, n_ = ndi.label(h_); v['mf'] = v['m'].copy(); lim = 70 if OPT.get(gid, {}).get('eye') else 3
        if n_: z_ = ndi.sum(h_, l_, range(1, n_ + 1)); v['mf'] |= np.isin(l_, [i + 1 for i in range(n_) if z_[i] < lim * u * u])
    O = OPT.get(gid, {}); sg = O.get('side', -1); parts = []
    phi = lambda d: np.radians({0: 0, 4: 180}.get(d, d * 45.))
    kphi = lambda k: phi(0 if k == 0 else 4 if k == 4 else sg * k)
    for q in CR[gid]:
        p = dict(q); o = p['o']; p['R'] = {}
        if o.get('strip'): p['P'], p['F'], p['tuv'], p['strip'] = strip_tube(V, u, *o['strip']); p['curve'] = p.get('curve') or ()
        elif p.get('curve') is not None: p['P'], p['F'], p['tuv'] = tube(*p['curve']);
        if p['Fp'] is not None: p['R'][0] = region(V[0], u, p['Fp'], o)
        if p['Sp'] is not None: p['R'][2] = region(V[2], u, np.array(p['Sp'], float) * [-sg, 1], o)
        for k, q_ in o.get('K', {}).items(): p['R'][k] = region(V[k], u, q_, {**o, 'x': 0} if not o.get('Kx') else o)
        for k in list(p['R']):
            if p['R'][k].sum() < 20: print('  ', gid, p['n'], 'F' if k == 0 else 'S', '範圍是空的'); del p['R'][k]
        parts.append(p)
    byn = {p['n']: p for p in parts}
    for p in parts:
        n = p['n']; p['mate'] = n[:-1] + ('R' if n[-1] == 'L' else 'L') if n[-1] in 'LR' and n[:-1] + ('R' if n[-1] == 'L' else 'L') in byn else n
        if p['Sp'] is None and p['mate'] != n and byn[p['mate']]['Sp'] is not None and p['ext'] is None and 2 in byn[p['mate']]['R']: p['R'][2] = byn[p['mate']]['R'][2]; p['Sp'] = byn[p['mate']]['Sp']
        if 'P' in p: continue
        b = p['base']; ot = 2 - b
        if p['ext'] is None:
            R = p['R'].get(ot);
            if R is None: R = V[ot]['m']
            ys = np.nonzero(R.any(1))[0]; y1, y0 = (V[ot]['bot'] - ys.min()) / u, (V[ot]['bot'] - ys.max()) / u
            yb = np.nonzero(p['R'][b].any(1))[0]; Y1, Y0 = (V[b]['bot'] - yb.min()) / u, (V[b]['bot'] - yb.max()) / u; own = p['Sp'] is not None if ot == 2 else p['Fp'] is not None
            sgn = -sg if ot == 2 else 1
            def zrow(yy, R=R, y0=y0, y1=y1, Y0=Y0, Y1=Y1, own=own, sgn=sgn, ot=ot):
                q = y0 + (yy - Y0) / max(1e-6, Y1 - Y0) * (y1 - y0) if own else yy
                E = smf(rows_of(R, V[ot], u, np.clip(q, y0 + .2, y1 - .2)), 5, .35 * K); E = E * sgn; return np.sort(E, 1)
            p['zrow'] = zrow
        p['P'], p['F'] = puff(p, V, u)
        if b == 2 and sg == 1: p['P'][:, 2] *= -1; p['F'] = p['F'][:, ::-1]       # 側面圖從另一邊看：前後對調
        if p['o'].get('x') == 'g':          # 形狀照多邊形，貼圖範圍照原圖輪廓
            p['o'] = {**p['o'], 'x': 0}
            if p['Fp'] is not None: p['R'][0] = region(V[0], u, p['o'].get('Ft', p['Fp']), p['o'])
            if p['Sp'] is not None: p['R'][2] = region(V[2], u, np.array(p['Sp'], float) * [-sg, 1], p['o'])
    for p in parts: p['N'] = vnormals(p['P'], p['F'])
    # -------- 五張圖的部位分布
    UU = lambda P, a: P[:, 0] * np.cos(a) - P[:, 2] * np.sin(a)
    def ids(k):
        a = kphi(k); v = V[k]; h, w = v['m'].shape; Im = np.zeros((h, w), np.uint8); T = []
        for i, p in enumerate(parts):
            P, F = p['P'], p['F']; q = np.stack([v['uc'] + UU(P, a) * u, v['bot'] - P[:, 1] * u], 1)[F]; D = P[:, 0] * np.sin(a) + P[:, 2] * np.cos(a); T.append((D[F].mean(1), q, np.full(len(F), i + 1)))
        d = np.concatenate([t[0] for t in T]); q = np.round(np.concatenate([t[1] for t in T]) * 8).astype(np.int32); c = np.concatenate([t[2] for t in T])
        for i in np.argsort(d): cv2.fillConvexPoly(Im, q[i], int(c[i]), shift=3)
        return Im
    ID = [ids(k) for k in range(5)]; iou = [((ID[k] > 0) & V[k]['m']).sum() / ((ID[k] > 0) | V[k]['m']).sum() for k in range(5)]
    YY = np.arange(-6, 112, .5)
    def mesh_rows(P, F, a):
        U = UU(P, a); lo = np.full(len(YY), np.inf); hi = np.full(len(YY), -np.inf); E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); ya, yb, ua, ub = P[E[:, 0], 1], P[E[:, 1], 1], U[E[:, 0]], U[E[:, 1]]
        for t in np.linspace(0, 1, 5): i = np.round(((ya + (yb - ya) * t) - YY[0]) / .5).astype(int).clip(0, len(YY) - 1); w = ua + (ub - ua) * t; np.minimum.at(lo, i, w); np.maximum.at(hi, i, w)
        E = np.stack([lo, hi], 1); E[~np.isfinite(E)] = np.nan; return smf(E, 3, .8)
    # -------- 每個部位、每張圖的貼圖
    tiles = {}; info = {}
    for i, p in enumerate(parts):
        for k in range(5):
            if p['o'].get('f') and k or p['o'].get('patch') or p['o'].get('strip'): continue
            v = V[k]; a = kphi(k); mr = mesh_rows(p['P'], p['F'], a); y0, y1 = p['P'][:, 1].min(), p['P'][:, 1].max(); ym = (y0, y1); I = ID[k]
            if k in p['R'] and p.get('curve') is None:
                R = p['R'][k]; ys = np.nonzero(R.any(1))[0]; ym = ((v['bot'] - ys.max()) / u, (v['bot'] - ys.min()) / u); tr = smf(rows_of(R, v, u, YY), 3, .8)
                if k == p['base'] and not p['o'].get('x'): tr = mr.copy()
            else:
                tr = mr.copy()
                if p.get('curve') is None:
                    raw = np.full_like(tr, np.nan)
                    for j, y in enumerate(YY):
                        r = int(round(v['bot'] - y * u))
                        if not (y0 <= y <= y1 and 0 <= r < v['m'].shape[0]): continue
                        e = np.diff(np.r_[0, v['m'][r].astype(np.int8), 0]); St = np.nonzero(e == 1)[0]; En = np.nonzero(e == -1)[0]
                        for s, X in ((0, St), (1, En)):
                            x = v['uc'] + tr[j, s] * u; xo = int(round(x + (-2.2 if s == 0 else 2.2) * u))
                            if len(X) and (not 0 <= xo < I.shape[1] or I[r, xo] == 0):
                                q = X[np.argmin(np.abs(X - x))]
                                if abs(q - x) < max(4, .34 * (tr[j, 1] - tr[j, 0])) * u: raw[j, s] = (q - x) / u
                    for s in (0, 1):
                        ok = ~np.isnan(raw[:, s])
                        if ok.sum() > 6: d = np.interp(np.arange(len(YY)), np.nonzero(ok)[0], raw[ok, s]); tr[:, s] += ndi.gaussian_filter1d(ndi.median_filter(d, 21, mode='nearest'), 9, mode='nearest')
                R = np.zeros(v['m'].shape, bool)
                for r in range(R.shape[0]):
                    y = (v['bot'] - r) / u
                    if y0 - .3 <= y <= y1 + .3: j = (y - YY[0]) / .5; lo_, hi_ = (np.interp(j, np.arange(len(YY)), tr[:, s]) for s in (0, 1)); R[r, max(0, int(v['uc'] + lo_ * u)):max(0, int(v['uc'] + hi_ * u) + 1)] = True
                if p.get('curve') is not None: R &= cv2.dilate((I == i + 1).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
                R &= v['m' if p['o'].get('h') else 'mf']
            oth = (I > 0) & (I != i + 1); oth = cv2.dilate(oth.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
            if p['o'].get('own') or k in p['R'] and p['n'].startswith(('arm', 'hand', 'leg', 'claw', 'wing', 'tail', 'ear')): oth[:] = False
            if k in p['o'].get('hideK', {}): z_ = np.zeros(oth.shape, np.uint8); q_ = np.array(p['o']['hideK'][k], float); cv2.fillPoly(z_, [np.round(np.stack([v['uc'] + q_[:, 0] * u, v['bot'] - q_[:, 1] * u], 1)).astype(np.int32)], 1); oth |= z_ > 0
            er = max(1, int(round((1.45 if cv2.distanceTransform(R.astype(np.uint8), cv2.DIST_L2, 3).max() > 4.5 * u else .75) * u))); core = cv2.erode(v['m' if p['o'].get('h') else 'mf'].astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * er + 1,) * 2)) > 0
            if p['o'].get('tight'):
                if k in p['R']: core = cv2.erode(R.astype(np.uint8), np.ones((2 * er + 1,) * 2, np.uint8)) > 0
                bg_ = np.abs(v['im'].astype(int) - v['bg']).max(2) < p['o']['tight']; l_, n_ = ndi.label(bg_ & R); edge = np.unique(l_[ndi.binary_dilation(~R, iterations=2) & (l_ > 0)])   # 只排除和外面相連的底色（眼白、牙齒留著）
                core &= cv2.dilate(np.isin(l_, edge[edge > 0]).astype(np.uint8), np.ones((3, 3), np.uint8)) == 0
            if p['o'].get('x'): e2 = max(1, int(round(.7 * u))); core = cv2.erode(R.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * e2 + 1,) * 2)) > 0
            thin = R & ~core & (ndi.distance_transform_edt(~core) > 2.6 * er); ok = R & (core | thin) & ~oth; frac = ok.sum() / max(1, R.sum())
            if ok.sum() < 40 and R.sum() >= 12: ok = R & (core | thin); frac = .05      # 整塊被擋住：只好用原位置的顏色
            if ok.sum() < 12 <= R.sum(): ok = R.copy()
            ys, xs = np.nonzero(R)
            if len(ys) < 12: info[i, k] = dict(frac=0); continue
            pad = int(2.5 * u); a0, a1, b0, b1 = max(0, ys.min() - pad), ys.max() + pad, max(0, xs.min() - pad), xs.max() + pad; T = v['im'][a0:a1, b0:b1].copy(); o_ = ok[a0:a1, b0:b1]; hid = (R & oth)[a0:a1, b0:b1]
            ix = ndi.distance_transform_edt(~o_, return_distances=False, return_indices=True); T2 = T[ix[0], ix[1]]
            dp = o_ & (ndi.distance_transform_edt(o_) > .9 * u)                                     # 離得遠的外圍：用更裡面的顏色補，不把輪廓線拉長
            if dp.sum() > .3 * o_.sum(): i2 = ndi.distance_transform_edt(~dp, return_distances=False, return_indices=True); far = ndi.distance_transform_edt(~o_) > .5 * u; T2[far] = T[i2[0], i2[1]][far]
            cl = p['o'].get('clone', {}).get(k)
            if cl is not None and hid.sum() > 30:
                h_ = cv2.dilate(hid.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0; M_ = np.float32([[1, 0, -cl[0] * u], [0, 1, cl[1] * u]]); sh = cv2.warpAffine(T2, M_, (T2.shape[1], T2.shape[0]), borderMode=cv2.BORDER_REFLECT); w_ = cv2.GaussianBlur(h_.astype(np.float32), (0, 0), 3)[..., None]; T2 = (T2 * (1 - w_) + sh * w_).astype(np.uint8)
            elif hid.sum() > 30:                              # 被擋住的大塊：補畫
                h_ = cv2.dilate(hid.astype(np.uint8), np.ones((5, 5), np.uint8)); s_ = cv2.resize(T2, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); hs = (cv2.resize(h_, (s_.shape[1], s_.shape[0]), interpolation=cv2.INTER_NEAREST) > 0).astype(np.uint8)
                f_ = cv2.resize(cv2.inpaint(s_, hs, 4, cv2.INPAINT_TELEA), (T2.shape[1], T2.shape[0])); w_ = cv2.GaussianBlur(h_.astype(np.float32), (0, 0), 1.2)[..., None]; T2 = (T2 * (1 - w_) + f_ * w_).astype(np.uint8)
            tiles[i, k] = (T2, b0, a0); info[i, k] = dict(frac=frac, tr=tr, ym=ym, area=len(ys))
    for i, p in enumerate(parts):
        if p['o'].get('strip'): tiles[i, 0] = (p['strip'], 0, 0); info[i, 0] = dict(frac=1)
        if p['o'].get('wall'): k, x0, x1, y0, y1 = p['o']['wall']; v = V[k]; tiles[i, 9] = (v['im'][int(v['bot'] - y1 * u):int(v['bot'] - y0 * u), int(v['uc'] + x0 * u):int(v['uc'] + x1 * u)].copy(), 0, 0); info[i, 9] = dict(frac=1)
        if p['o'].get('patch'):
            k, x0, x1, y0, y1 = p['o']['patch'][:5]; v = V[k]; c_ = [int(v['uc'] + x0 * u), int(v['uc'] + x1 * u), int(v['bot'] - y1 * u), int(v['bot'] - y0 * u)]; tiles[i, 0] = (v['im'][c_[2]:c_[3], c_[0]:c_[1]].copy(), c_[0], c_[2]); info[i, 0] = dict(frac=1)
    pi = {p['n']: i for i, p in enumerate(parts)}
    def pick(i, k):
        if parts[i]['o'].get('f'): return i, 0
        m = pi[parts[i]['mate']]; F = lambda a, b: info.get((a, b), {}).get('frac', 0)
        if F(i, k) > .3: return i, k
        if m != i and F(m, k) > F(i, k) + .1: return m, k
        for k2 in {0: (1, 4), 1: (0, 2), 2: (1, 3, 0), 3: (4, 2), 4: (3, 0)}[k]:
            for j in (i, m):
                if F(j, k2) > max(.35, F(i, k)): return j, k2
        c = [(F(a, b), a, b) for a in (i, m) for b in range(5)]; return max(c)[1:]
    use = {}; need = set(); fr = lambda a, b: info.get((a, b), {}).get('frac', 0)
    for i, p in enumerate(parts):
        o = p['o']; b = p['base']; p['mode'] = 'patch' if o.get('patch') or o.get('strip') else 'front' if o.get('f') else 'box' if o.get('e', 0) >= .5 and not o.get('view') and p.get('curve') is None else 'flat' if p['ext'] is not None and p['Sp'] is None and b == 0 and p.get('curve') is None else 'side' if p['ext'] is not None and b == 2 else 'view'
        if p['mode'] == 'box':
            b0 = (i, b); bk = (i, 4) if b == 0 and fr(i, 4) > .25 else b0; sd = [(i, q) for q in ((2,) if b == 0 else (0, 4))]; m_ = pi[p['mate']]; sd = [q if fr(*q) > .3 and not o.get('nosd') else (m_, q[1]) if m_ != i and fr(m_, q[1]) > .3 else b0 for q in sd] * 2
            if o.get('wall'): sd = [(i, 9)] * 2
            p['sets'] = [(0, b0), (1, bk), (2, sd[0]), (3, sd[1]), (4, (i, 9) if o.get('wall') else b0)]; need |= {q for _, q in p['sets']}; continue
        if p['mode'] == 'patch': need.add((i, 0)); continue
        for d in DIRS:
            k = abs(d); near = d in (0, 4) or np.sign(d) == sg; j = i if near else pi[p['mate']]
            if p['mode'] == 'front': t = (i, 0); near = True
            elif p['mode'] == 'flat': t = (i, 4) if k >= 3 and fr(i, 4) > .35 else (i, 0); near = True
            elif p['mode'] == 'side' and k not in (0, 4) and (i, 2) in tiles: t = (i, 2); near = True
            else: t = pick(j, k)
            use[i, d] = (t, not near); need.add(t)
    order = sorted(need, key=lambda q: -tiles[q][0].shape[0]); area = sum(tiles[q][0].shape[0] * tiles[q][0].shape[1] for q in need); best = None
    sc = min(1., np.sqrt(3.2e6 / area))
    if sc < 1:
        for q in need: T, x, y = tiles[q]; tiles[q] = (cv2.resize(T, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA), x, y)
    for W in (768, 1024, 1280, 1536, 2048):
        if max(tiles[q][0].shape[1] for q in need) + 4 > W: continue
        x = y = rh = 0; ps = {}
        for q in order:
            h, w = tiles[q][0].shape[:2]
            if x + w + 4 > W: x = 0; y += rh; rh = 0
            ps[q] = (x + 2, y + 2); x += w + 4; rh = max(rh, h + 4)
        H = (y + rh + 7) // 8 * 8
        if H <= 4096 and (best is None or W * H < best[0]): best = (W * H, W, H, ps)
    _, W, H, ps = best; atlas = np.full((H, W, 3), 128, np.uint8)
    for q in need: T = tiles[q][0]; x, y = ps[q]; h, w = T.shape[:2]; atlas[y - 2:y + h + 2, x - 2:x + w + 2] = cv2.copyMakeBorder(T, 2, 2, 2, 2, cv2.BORDER_REPLICATE)
    UV = {d: [] for d in DIRS}
    def uvmap(i, j, k, a, mir, direct):
        """部位 i 從方位 a 看 → 部位 j 在第 k 張圖的貼圖座標：每一列左右緣對左右緣"""
        p = parts[i]; P = p['P']; y0, y1 = P[:, 1].min(), P[:, 1].max(); U = UU(P, a); mr = mesh_rows(P, p['F'], a); fy = (P[:, 1] - YY[0]) / .5; g = np.arange(len(YY)); L, R_ = (np.interp(fy, g, mr[:, s]) for s in (0, 1))
        if mir: U, L, R_ = -U, -R_, -L
        nf = info[j, k]; v = V[k]; ya, yb = nf['ym']; Yt = ya + (P[:, 1] - y0) / max(1e-6, y1 - y0) * (yb - ya); fy2 = (Yt - YY[0]) / .5; A_, B_ = (np.interp(fy2, g, nf['tr'][:, s]) for s in (0, 1)); wd = R_ - L
        if k == 2 and p['o'].get('sz'): z0, z1 = sorted(-sg * np.array(p['o']['sz'], float)); A_ = np.clip(A_, z0, z1 - 1); B_ = np.clip(B_, z0 + 1, z1)
        t = np.where(wd > .6, (U - L) / np.maximum(wd, .6), .5).clip(0, 1); Ut = U if direct else A_ + t * (B_ - A_)
        T, bx, by = tiles[j, k]; X, Y = ps[j, k]; cx = ((v['uc'] + Ut * u - bx) * sc).clip(1, T.shape[1] - 1); cy = ((v['bot'] - Yt * u - by) * sc).clip(1, T.shape[0] - 1); return np.stack([(X + cx) / W, (Y + cy) / H], 1)
    for i, p in enumerate(parts):
        b = p['base']; own = True
        if p['mode'] == 'patch':
            T = tiles[i, 0][0]; X, Y = ps[i, 0]; w = p['tuv']; uv = np.stack([(X + 1.5 + w[:, 0] * (T.shape[1] - 3)) / W, (Y + 1.5 + w[:, 1] * (T.shape[0] - 3)) / H], 1)
            for d in DIRS: UV[d].append(uv)
            continue
        if p['mode'] == 'box':
            uv = np.zeros((len(p['P']), 2)); mp = {}
            for g_, (j, k) in p['sets']:
                m_ = p['vg'] == g_
                if m_.any() and k == 9:                                  # 側牆：乾淨的一塊木紋、紙色，照實際大小鋪
                    T = tiles[j, 9][0]; X, Y = ps[j, 9]; h_, w_ = T.shape[:2]; fd = lambda a, n_: np.abs((a * u * sc) % (2 * (n_ - 3)) - (n_ - 3)) + 1.5; P_ = p['P'][m_]; uv[m_] = np.stack([(X + fd(P_[:, 2] - P_[:, 2].min() + P_[:, 0] * .2, w_)) / W, (Y + fd(P_[:, 1], h_)) / H], 1); continue
                if m_.any():
                    if (j, k) not in mp: mp[j, k] = uvmap(i, j, k, kphi(k), False, k == b and own)
                    uv[m_] = mp[j, k][m_]
                    if g_ in (2, 3) and p['o'].get('nosd'):                 # 側牆沒有乾淨的側面圖：用正面圖靠邊緣的木紋、紙色
                        T, bx, by = tiles[j, k]; X, Y = ps[j, k]; c0 = X + ((V[k]['uc'] + np.median(p['P'][:, 0] if b == 0 else p['P'][:, 2]) * u) - bx) * sc; uv[m_, 0] = (c0 + (uv[m_, 0] * W - c0) * .86) / W
            for d in DIRS: UV[d].append(uv)
            continue
        for d in DIRS:
            (j, k), mir = use[i, d]
            if p['mode'] in ('front', 'flat'): UV[d].append(uvmap(i, j, k, kphi(k), False, k == 0 and own)); continue
            if p['mode'] == 'side' and abs(d) not in (0, 4) and (i, 2) in tiles: UV[d].append(uvmap(i, i, 2, kphi(2), False, own)); continue
            UV[d].append(uvmap(i, j, k, phi(d), mir, p.get('curve') is not None or (j == i and k == b and not mir and abs(d) == k and own)))
    UV = {d: np.concatenate(a) for d, a in UV.items()}; U5 = {'_UV5A': np.concatenate([UV[0], UV[-1]], 1), '_UV5B': np.concatenate([UV[-2], UV[-3]], 1), '_UV5C': np.concatenate([UV[4], UV[1]], 1), '_UV5D': np.concatenate([UV[2], UV[3]], 1)}
    return dict(gid=gid, parts=parts, U5=U5, UV0=UV[0], atlas=atlas, iou=iou, ID=ID, V=V, u=u)

ANIM = [('arm', 'a'), ('hand', None), ('leg', 'l'), ('head', 'h'), ('ear', 'e'), ('tail', 't'), ('wing', 'w'), ('tent', 'n'), ('claw', 'c'), ('float', 'f'), ('wisp', 'n'), ('hang', 's'), ('horn', None)]
def export(M, path, Hm):
    g = GLB(); ok, jpg = cv2.imencode('.jpg', M['atlas'][:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, 88]); pre = 'boss_' if Hm > 2 else 'mob_'
    mat = g.material(g.image(jpg.tobytes()), pre + M['gid']); g.j['materials'][mat]['extras'] = {'viewProj': 5, 'line': 2 if OPT.get(M['gid'], {}).get('deep') else 1}
    parts = M['parts']; k = Hm / 100; y0 = min(p['P'][:, 1].min() for p in parts); bones = ['Root', 'Core']; piv = {'Root': np.zeros(3), 'Core': np.zeros(3)}; par = {'Core': 'Root'}; kind = {}
    for p in parts:
        b = p['bone']
        if b in piv: continue
        q = [x for x in parts if x['n'] == b]; q = q[0] if q else p; P = q['P']; nm = b.lower()
        if q.get('piv') is not None: c = np.array(q['piv'], float); c = np.r_[c, np.median(P[np.argsort(np.linalg.norm(P[:, :2] - c, axis=1))[:12], 2])] if len(c) == 2 else c
        elif nm.startswith(('leg', 'arm', 'hang', 'claw')): c = P[P[:, 1] > P[:, 1].max() - 4].mean(0)
        elif nm.startswith(('head', 'ear')): c = P[P[:, 1] < P[:, 1].min() + 4].mean(0)
        else: c = P.mean(0)
        piv[b] = c; bones.append(b); par[b] = q.get('par') or ('Root' if nm.startswith('leg') and not OPT.get(M['gid'], {}).get('puppet') else 'Core'); t = [a for n, a in ANIM if nm.startswith(n)]; kind[b] = q['o'].get('anim', t[0] if t else None)
    off = np.array([0, -y0, 0]); ids = {}
    for i, b in enumerate(bones):
        pr = par.get(b); t = piv[b] + off * (b != 'Root') - (piv[pr] + off * (pr != 'Root') if pr else 0); nm = (b[0].upper() + b[1:] if b != 'Core' else 'Hips') if OPT.get(M['gid'], {}).get('puppet') else b if not kind.get(b) else '%s__%s' % (b, kind[b]); ids[b] = g.node(name=nm, translation=[float(x) * k for x in t])
    for b in bones:
        ch = [ids[c] for c in bones if par.get(c) == b]
        if ch: g.j['nodes'][ids[b]]['children'] = ch
    I = []
    for b in bones: m = np.eye(4); m[:3, 3] = -(piv[b] + off * (b != 'Root')) * k; I.append(m.T)
    P = (np.concatenate([p['P'] for p in parts]) + off) * k; N = np.concatenate([p['N'] for p in parts]); F = []; J = []; o = 0
    for p in parts: F.append(p['F'] + o); o += len(p['P']); J.append(np.full(len(p['P']), bones.index(p['bone'])))
    J = np.concatenate(J); J4 = np.zeros((len(J), 4), np.uint8); J4[:, 0] = J; W4 = np.zeros((len(J), 4), np.float32); W4[:, 0] = 1; F = np.concatenate(F)
    sk = g.skin([ids[b] for b in bones], np.stack(I), ids['Root']); me = g.mesh(P, N, M['UV0'], F, mat, J4, W4, M['gid'], extra_float=M['U5'])
    top = g.node(name=M['gid'] + '_root', children=[ids['Root'], g.node(name=M['gid'], mesh=me, skin=sk)]); g.j['scenes'][0]['nodes'] = [top]
    g.write(path); return os.path.getsize(path), len(F)

def main(only=None):
    rows = {r['GLB_File'][:-4]: r for r in csv.DictReader(open(os.path.join(SRC, 'MANIFEST.csv'), encoding='utf-8-sig'))}; bad = []
    for gid in CR:
        if only and gid not in only: continue
        try: M = build(gid)
        except Exception as e:
            import traceback; print(''.join(traceback.format_exc().splitlines(True)[-4:]))
            print('!!', gid, e); bad.append(gid); continue
        Hm = 2.6 if rows[gid]['Category'][:2] == '04' else 1.0; sz, nt = export(M, os.path.join(B.DST, gid + '.glb'), Hm)
        print('%-11s 剪影吻合 %s  三角形 %d  貼圖 %s  %d KB' % (gid, ' '.join('%.2f' % x for x in M['iou']), nt, M['atlas'].shape[:2], sz // 1024), flush=True)
    if bad: print('失敗', bad)

if __name__ == '__main__': main(set(sys.argv[1].split(',')) if len(sys.argv) > 1 else None)
