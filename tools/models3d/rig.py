"""自動綁骨架＋動畫（Idle / Walk / Talk），輸出 .glb。

骨架：Root → Hips → (LegL, LegR, Spine → (Head, ArmL, ArmR))
從前視剪影自動找：兩腳分開的高度（胯下）、手臂和身體分開的高度（腋下）。
找不到腳或手（例如長裙、斗篷、果凍怪）就不做那個部位，只做整體的彈跳、擺動。
角色左手在 +x。
"""
import numpy as np, cv2, math
from gltf import GLB
from recon import intervals

def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0 + 1e-9), 0, 1)
    return t * t * (3 - 2 * t)

def detect(M):
    """M：build() 結果。回傳體素座標的胯下列、腋下列、各列身體區段。"""
    Fd = M['Fd']; ny, nx = Fd.shape
    ic = int(round(M['cxF']))
    rows = [r for r in range(ny) if Fd[r].any()]
    bottom, top = rows[0], rows[-1]; H = top - bottom
    crotch = None
    for r in range(bottom, bottom + int(0.5 * H)):
        row = Fd[r]
        if row.any() and not row[max(0, ic - 1):ic + 2].any():
            iv = intervals(row)
            left = [iv_ for iv_ in iv if iv_[1] <= ic]; right = [iv_ for iv_ in iv if iv_[0] > ic]
            if left and right:
                crotch = r
    armpit = None; arm_rows = []
    for r in range(bottom + int(0.15 * H), bottom + int(0.85 * H)):
        iv = intervals(Fd[r])
        mid = [k for k, (a, b) in enumerate(iv) if a <= ic < b]
        if mid and 0 < mid[0] < len(iv) - 1:
            a, b = iv[mid[0]]
            l, rr = iv[mid[0] - 1], iv[mid[0] + 1]
            # 兩側都有東西、而且不是太小的雜點
            if (l[1] - l[0]) > 1 and (rr[1] - rr[0]) > 1 and (b - a) > 0.15 * H:
                arm_rows.append(r)
    # 兩側分開的列可能有好幾段：頭髮兩側垂下的髮束（短）和真正的手臂（長）。取最長的一段，腋下＝那段的最上面一列。
    # （以前取最高的一列，綁馬尾、長髮的女生會把肩膀放到頭髮旁邊，舉手時身體側面被拉成一大片）
    if arm_rows:
        runs = [[arm_rows[0]]]
        for r in arm_rows[1:]:
            if r - runs[-1][-1] <= 3: runs[-1].append(r)
            else: runs.append([r])
        if not M['name'].startswith(('boss_', 'mob_')):
            # 人物（Q 版大頭）：腋下一定在頭以下；頭兩側的雙馬尾、長髮可能比手臂還長，不能選
            low = [u for u in runs if u[-1] <= bottom + 0.62 * H]
            runs = low or runs
        armpit = max(max(runs, key=lambda u: (u[-1] - u[0], u[-1])))
    # 肩膀：手臂常常貼著身體，直到手肘附近才和身體分開，「腋下」（分開的最上面一列）其實在手肘高度。
    # 從腋下那列手臂外側往上走，沿著手臂外緣一直到輪廓往內收的地方＝肩膀頂（每側各算，取平均）
    shoulder = None
    if armpit is not None:
        iv = intervals(Fd[armpit]); mid = [k for k, (a, b) in enumerate(iv) if a <= ic < b]
        tops = []
        if mid and 0 < mid[0] < len(iv) - 1:
            for (a, b), outer_left in ((iv[mid[0] - 1], True), (iv[mid[0] + 1], False)):
                w = b - a
                xo = int(round(a + 0.3 * w)) if outer_left else int(round(b - 1 - 0.3 * w))
                r = armpit
                while r + 1 < ny and Fd[r + 1, xo] and r + 1 <= armpit + int(0.25 * H): r += 1
                tops.append(r)
        if tops: shoulder = int(round(np.mean(tops)))
    torso = {}
    for r in range(ny):
        iv = intervals(Fd[r])
        mid = [(a, b) for (a, b) in iv if a <= ic < b]
        if mid: torso[r] = mid[0]
    return dict(bottom=bottom, top=top, H=H, crotch=crotch, armpit=armpit, shoulder=shoulder, torso=torso, ic=ic)

def quat_axis(axis, ang):
    s = math.sin(ang / 2); return [axis[0] * s, axis[1] * s, axis[2] * s, math.cos(ang / 2)]

def occ_attrs(M):
    O = M.get('OCC')
    return {'_OCCF': O[0], '_OCCS': O[1], '_OCCB': O[2]} if O else None

def export(M, path, jpg_quality=82, emissive=False):
    P, N, UV, F = M['P'], M['N'], M['UV'], M['F']
    k, cxF, y0, fu = M['k'], M['cxF'], M['y0'], M['float_up']
    D = detect(M)
    ro = M.get('rig_opt') or {}
    if ro.get('legs') is False: D['crotch'] = None
    if ro.get('arms') is False: D['armpit'] = None
    Hm = M['height']
    to_y = lambda r: (r - y0) * k + fu
    to_x = lambda c: (c - cxF) * k
    x, y = P[:, 0], P[:, 1]
    nv = len(P)
    has_legs = D['crotch'] is not None and (D['crotch'] - D['bottom']) > 0.08 * D['H']
    has_arms = D['armpit'] is not None
    crotchY = to_y(D['crotch'] + 0.5) if has_legs else to_y(D['bottom'] + 0.25 * D['H'])
    armpitY = to_y(D['armpit']) if has_arms else to_y(D['bottom'] + 0.6 * D['H'])
    # 肩關節：肩膀頂往下一點（手臂貼身時「腋下」其實在手肘高度，不能拿來當肩膀）
    shY = armpitY + 0.04 * Hm
    if has_arms and D.get('shoulder') is not None:
        shY = max(shY, to_y(D['shoulder']) - 0.04 * Hm)
    neckY = min(to_y(D['top']) - 0.25 * Hm, shY + 0.05 * Hm) if has_arms else to_y(D['bottom'] + 0.62 * D['H'])
    bl = 0.035 * Hm
    # ---- 權重
    w_leg = smooth(crotchY + bl, crotchY - bl, y) if has_legs else np.zeros(nv)
    hipx = 0.0
    if has_legs:
        lr = D['crotch'] - 2
        iv = intervals(M['Fd'][max(lr, D['bottom'])])
        cs = [((a + b - 1) / 2) for a, b in iv]
        L = [c for c in cs if c > D['ic']]; R = [c for c in cs if c < D['ic']]
        hipx = (abs(to_x(min(L, key=lambda c: abs(c - D['ic'])))) + abs(to_x(max(R, key=lambda c: abs(c - D['ic']))))) / 2 if L and R else 0.08 * Hm
    w_arm = np.zeros(nv); shx = 0.0
    if has_arms:
        rows = np.clip(np.round((y - fu) / k + y0).astype(int), 0, M['Fd'].shape[0] - 1)
        ta = D['torso'].get(D['armpit'], (D['ic'] - 2, D['ic'] + 2))
        shx = max(abs(to_x(ta[0])), abs(to_x(ta[1] - 1)))
        edge = np.array([max(abs(to_x(D['torso'].get(r, ta)[0])), abs(to_x(D['torso'].get(r, ta)[1] - 1))) if r <= D['armpit'] else shx for r in rows])
        out = np.abs(x) - edge
        below = y <= armpitY
        for side in (1, -1):
            S = np.array([side * shx, shY, 0.0])
            on = (np.sign(x) == side) | (np.abs(x) < 1e-6)
            A = on & below & (out > 0.015 * Hm) & (y > crotchY - 0.12 * Hm)
            if A.sum() < 8: continue
            Pa = P[A].astype(float)
            d = Pa.mean(0) - S; d[2] = 0; d /= np.linalg.norm(d) + 1e-9
            rel = P.astype(float) - S
            tp = rel @ d
            L = max(np.percentile(Pa @ d - S @ d, 98), 1e-3)
            t = tp / L
            rad = np.linalg.norm(rel - np.outer(tp, d), axis=1)
            R = np.percentile(np.linalg.norm((Pa - S) - np.outer((Pa - S) @ d, d), axis=1), 90)
            t0 = 0.06 if D.get('shoulder') is not None and shY > armpitY + 0.05 * Hm else 0.22   # 肩膀在上臂頂端：整條上臂都跟著手臂骨
            wl = smooth(-0.02, t0, t) * smooth(R * 1.15, R * 0.98, rad) * (t < 1.3)   # 邊緣要窄：太寬的話身體側面被半綁在手上，舉手時拉成一片
            # 手臂權重不能延伸到手掌樣本以下（長袍、權杖拖地的魔王，圓柱會一路包到腳，手一動腳就被拉成長條）
            wl = wl * smooth(crotchY - 0.14 * Hm, crotchY - 0.06 * Hm, y)
            # 魔王、小怪的手臂最長約身高的 0.34：再往下（拖地的權杖、披風下擺、腳）留在身體上，不跟著手甩
            if M['name'].startswith(('boss_', 'mob_')):
                wl = wl * smooth(shY - 0.40 * Hm, shY - 0.33 * Hm, y)
            # 腋下以下還要在身體外側，避免把褲子、裙子一起拉走
            wl = np.where(below & (t > 0.35), wl * smooth(-0.005 * Hm, 0.02 * Hm, out), wl)
            w_arm = np.where(on, np.maximum(w_arm, wl), w_arm)
    w_head = smooth(neckY - bl, neckY + bl, y) * (1 - w_arm)
    w_leg = w_leg * (1 - w_arm)
    w_sp = np.clip(1 - w_leg - w_arm - w_head, 0, 1)
    # 關節：0 Root,1 Hips,2 Spine,3 Head,4 LegL,5 LegR,6 ArmL,7 ArmR
    left = x >= 0
    J = np.zeros((nv, 4), np.uint8); W = np.zeros((nv, 4), np.float32)
    J[:, 0] = 2; W[:, 0] = w_sp
    J[:, 1] = 3; W[:, 1] = w_head
    J[:, 2] = np.where(left, 4, 5); W[:, 2] = w_leg
    J[:, 3] = np.where(left, 6, 7); W[:, 3] = w_arm
    W /= W.sum(1, keepdims=True) + 1e-9
    if M.get('part_joint') is not None:
        # 分部位建模：每個部位整塊跟著自己的骨頭（剛體），沒有拉伸
        J = np.zeros((nv, 4), np.uint8); W = np.zeros((nv, 4), np.float32)
        J[:, 0] = M['part_joint']; W[:, 0] = 1

    g = GLB()
    ok, jpg = cv2.imencode('.jpg', M['atlas'][:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, jpg_quality])
    tex = g.image(jpg.tobytes())
    mat = g.material(tex, M['name'])
    if emissive:
        g.j['materials'][mat]['emissiveTexture'] = {"index": tex}; g.j['materials'][mat]['emissiveFactor'] = [0.35, 0.35, 0.35]
    # Hips 放在腳底原點（不是胯下高度）：遊戲的紙偶動作會直接把「身體」的 position.y 設成 0～0.03 的上下晃動，
    # 若 Hips 原本在胯下高度，整隻人物就會被拉到地面下（陷進地裡）。脊椎、雙腳的關節仍在胯下高度。
    pos = {1: (0, 0, 0), 2: (0, crotchY, 0), 3: (0, neckY, 0), 4: (hipx, crotchY, 0), 5: (-hipx, crotchY, 0),
           6: (shx, shY, 0), 7: (-shx, shY, 0), 0: (0, 0, 0)}
    if M.get('joint_pos'):
        # 分部位建模：關節放在各部位實際的接合處（肩膀、髖、脖子）
        for j, v in M['joint_pos'].items(): pos[int(j)] = tuple(v)
        has_arms = has_arms or (6 in M['joint_pos'] or 7 in M['joint_pos'])
        has_legs = has_legs or (4 in M['joint_pos'] and 5 in M['joint_pos'])
    parent = {1: 0, 2: 1, 3: 2, 4: 1, 5: 1, 6: 2, 7: 2}
    names = ['Root', 'Hips', 'Spine', 'Head', 'LegL', 'LegR', 'ArmL', 'ArmR']
    ids = []
    for j in range(8):
        p = np.array(pos[j]); pp = np.array(pos[parent[j]]) if j in parent else np.zeros(3)
        ids.append(g.node(name=names[j], translation=[float(v) for v in (p - pp)]))
    for j in range(8):
        ch = [ids[c] for c in range(8) if parent.get(c) == j]
        if ch: g.j['nodes'][ids[j]]['children'] = ch
    ibm = np.stack([np.linalg.inv(np.array([[1, 0, 0, pos[j][0]], [0, 1, 0, pos[j][1]], [0, 0, 1, pos[j][2]], [0, 0, 0, 1]], float)).T for j in range(8)])
    sk = g.skin(ids, ibm, ids[0])
    me = g.mesh(P, N, UV, F, mat, J, W, M['name'], extra_uv=(M['UV1'], M['UV2']) if M.get('proj') and M.get('UV5') is None else (), extra_attrs=occ_attrs(M), extra_float=M.get('UV5'))
    if M.get('proj'): g.j['materials'][mat]['extras'] = {'viewProj': 5 if M.get('UV5') is not None else 1}
    mesh_node = g.node(name=M['name'], mesh=me, skin=sk)
    top = g.node(name=M['name'] + '_root', children=[ids[0], mesh_node])
    g.j['scenes'][0]['nodes'] = [top]

    # ---- 動畫
    X, Z = (1, 0, 0), (0, 0, 1)
    def loop(T, n, f):
        t = np.linspace(0, T, n + 1); return t, np.array([f(tt / T * 2 * math.pi) for tt in t])
    hp = np.array(pos[1]) - np.array(pos[0])
    tr = []
    # Idle：呼吸、輕晃
    T = 2.4
    t, v = loop(T, 24, lambda a: [hp[0], hp[1] + 0.006 * Hm * math.sin(a), hp[2]]); tr.append((ids[1], 'translation', t, v))
    t, v = loop(T, 24, lambda a: [1 + 0.012 * math.sin(a + 1), 1 - 0.018 * math.sin(a + 1), 1 + 0.012 * math.sin(a + 1)]); tr.append((ids[2], 'scale', t, v))
    t, v = loop(T, 24, lambda a: quat_axis(Z, 0.035 * math.sin(a))); tr.append((ids[3], 'rotation', t, v))
    if has_arms:
        t, v = loop(T, 24, lambda a: quat_axis(Z, 0.05 * math.sin(a))); tr.append((ids[6], 'rotation', t, v))
        t, v = loop(T, 24, lambda a: quat_axis(Z, -0.05 * math.sin(a))); tr.append((ids[7], 'rotation', t, v))
    g.animation('Idle', tr)
    # Walk
    T = 0.7; tr = []
    t, v = loop(T, 16, lambda a: [hp[0], hp[1] + abs(math.sin(a)) * 0.035 * Hm, hp[2]]); tr.append((ids[1], 'translation', t, v))
    t, v = loop(T, 16, lambda a: quat_axis(Z, 0.05 * math.sin(a) * (0.4 if has_legs else 1.6))); tr.append((ids[2], 'rotation', t, v))
    if has_legs:
        t, v = loop(T, 16, lambda a: quat_axis(X, 0.55 * math.sin(a))); tr.append((ids[4], 'rotation', t, v))
        t, v = loop(T, 16, lambda a: quat_axis(X, -0.55 * math.sin(a))); tr.append((ids[5], 'rotation', t, v))
    else:
        t, v = loop(T, 16, lambda a: [1 + 0.04 * math.cos(2 * a), 1 - 0.06 * math.cos(2 * a), 1 + 0.04 * math.cos(2 * a)]); tr.append((ids[2], 'scale', t, v))
    # 手臂只輕輕擺：側面貼圖是從三視圖投影的，手臂原本畫在身體上，擺太大會露出「身體上的手」，看起來像手不動、只有道具在動
    if has_arms:
        t, v = loop(T, 16, lambda a: quat_axis(X, -0.07 * math.sin(a))); tr.append((ids[6], 'rotation', t, v))
        t, v = loop(T, 16, lambda a: quat_axis(X, 0.07 * math.sin(a))); tr.append((ids[7], 'rotation', t, v))
    t, v = loop(T, 16, lambda a: quat_axis(X, 0.04 + 0.03 * math.sin(2 * a))); tr.append((ids[3], 'rotation', t, v))
    g.animation('Walk', tr)
    # Talk：點頭、手微動
    T = 0.8; tr = []
    t, v = loop(T, 16, lambda a: quat_axis(X, 0.09 * math.sin(a))); tr.append((ids[3], 'rotation', t, v))
    t, v = loop(T * 3, 24, lambda a: [hp[0], hp[1] + 0.005 * Hm * math.sin(a), hp[2]]); tr.append((ids[1], 'translation', t, v))
    if has_arms:
        t, v = loop(T * 2, 16, lambda a: quat_axis(X, -0.05 - 0.04 * math.sin(a))); tr.append((ids[6], 'rotation', t, v))
    g.animation('Talk', tr)
    add_action_clips(g, ids, hp, Hm, has_legs, has_arms, creature=M['name'].startswith(('boss_', 'mob_')))
    size = g.write(path)
    return dict(size=size, legs=bool(has_legs), arms=bool(has_arms), tris=len(F))

def export_static(M, path, jpg_quality=82):
    """道具：不綁骨架、不做動畫（遊戲裡自己轉動、飛行）。"""
    g = GLB()
    ok, jpg = cv2.imencode('.jpg', M['atlas'][:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, jpg_quality])
    mat = g.material(g.image(jpg.tobytes()), M['name'])
    me = g.mesh(M['P'], M['N'], M['UV'], M['F'], mat, name=M['name'], extra_uv=(M['UV1'], M['UV2']) if M.get('proj') and M.get('UV5') is None else (), extra_attrs=occ_attrs(M), extra_float=M.get('UV5'))
    if M.get('proj'): g.j['materials'][mat]['extras'] = {'viewProj': 5 if M.get('UV5') is not None else 1}
    g.j['scenes'][0]['nodes'] = [g.node(name=M['name'], mesh=me)]
    return dict(size=g.write(path), tris=len(M['F']))


# ---------------------------------------------------------------- 攻擊、受傷等一次性動作
def quat_euler(x, y, z):
    """XYZ 順序的歐拉角 → 四元數 [x, y, z, w]。"""
    cx, sx = math.cos(x / 2), math.sin(x / 2); cy, sy = math.cos(y / 2), math.sin(y / 2); cz, sz = math.cos(z / 2), math.sin(z / 2)
    return [sx * cy * cz + cx * sy * sz, cx * sy * cz - sx * cy * sz, cx * cy * sz + sx * sy * cz, cx * cy * cz - sx * sy * sz]

def _ease(t):
    return t * t * (3 - 2 * t)

def _sample(keys, T, fps=30):
    """keys: [(時間, 值tuple)]，關鍵格之間用 smoothstep 緩動，取樣成固定幀率。"""
    keys = sorted(keys)
    if keys[0][0] > 0: keys = [(0.0, keys[0][1])] + keys
    if keys[-1][0] < T: keys = keys + [(T, keys[-1][1])]
    n = max(2, int(round(T * fps)) + 1)
    ts = np.linspace(0, T, n); out = []
    for t in ts:
        for i in range(len(keys) - 1):
            if keys[i][0] <= t <= keys[i + 1][0]:
                a, b = keys[i], keys[i + 1]
                u = 0 if b[0] == a[0] else _ease((t - a[0]) / (b[0] - a[0]))
                out.append([a[1][k] + (b[1][k] - a[1][k]) * u for k in range(len(a[1]))]); break
    return ts, out

def add_action_clips(g, ids, hp, Hm, has_legs, has_arms, creature=False):
    """骨頭：1 Hips 2 Spine 3 Head 4 LegL 5 LegR 6 ArmL 7 ArmR（角色左手在 +x）。
    手臂、腳的旋轉 x 為負＝往前抬；手臂 z：左手正值、右手負值＝往外側抬。"""
    Z = (0, 0, 0)
    def clip(name, T, rot={}, hips=None, scale=None):
        tr = []
        for b, keys in rot.items():
            if b in (4, 5) and not has_legs: continue
            if b in (6, 7) and not has_arms: continue
            ts, vs = _sample([(0, Z)] + keys + [(T, Z)], T)
            tr.append((ids[b], 'rotation', ts, [quat_euler(*v) for v in vs]))
        if hips:
            ts, vs = _sample([(0, Z)] + hips + [(T, Z)], T)
            tr.append((ids[1], 'translation', ts, [[hp[0] + v[0] * Hm, hp[1] + v[1] * Hm, hp[2] + v[2] * Hm] for v in vs]))
        if scale:
            ts, vs = _sample([(0, (1, 1, 1))] + scale + [(T, (1, 1, 1))], T)
            tr.append((ids[2], 'scale', ts, vs))
        if tr: g.animation(name, tr)
    up = -3.0
    # 籃球灌籃：往上跳、雙手把球舉過頭 → 落地同時把球往前下方灌（身體保持直立，不用頭撞）
    clip('Dunk', 0.5, {6: [(0.14, (-2.9, 0, 0.15)), (0.3, (-0.9, 0, 0.1))], 7: [(0.14, (-2.9, 0, -0.15)), (0.3, (-0.9, 0, -0.1))],
                       2: [(0.14, (-0.12, 0, 0)), (0.3, (0.16, 0, 0))], 3: [(0.14, (-0.25, 0, 0)), (0.3, (0.08, 0, 0))],
                       4: [(0.14, (0.35, 0, 0)), (0.3, (-0.1, 0, 0))], 5: [(0.14, (0.35, 0, 0)), (0.3, (-0.1, 0, 0))]},
         hips=[(0.14, (0, 0.13, 0)), (0.3, (0, -0.05, 0.03))],
         scale=[(0.3, (1.05, 0.93, 1.05)), (0.4, (1, 1, 1))])
    # 積木大槌：雙手把槌子舉到頭後 → 往前下方砸（只微微前傾）
    clip('Hammer', 0.55, {6: [(0.18, (-3.0, 0, 0.15)), (0.32, (-0.35, 0, 0.12))], 7: [(0.18, (-3.0, 0, -0.15)), (0.32, (-0.35, 0, -0.12))],
                          2: [(0.18, (-0.2, 0, 0)), (0.32, (0.18, 0, 0))], 3: [(0.18, (-0.15, 0, 0)), (0.32, (0.05, 0, 0))]},
         hips=[(0.18, (0, 0.02, -0.03)), (0.32, (0, -0.05, 0.05))],
         scale=[(0.33, (1.05, 0.94, 1.05)), (0.42, (1, 1, 1))])
    # 足球連環踢：右腳往前高踢、上身後仰平衡、雙手張開
    clip('Kick', 0.34, {5: [(0.07, (0.55, 0, 0)), (0.17, (-1.75, 0, 0))], 4: [(0.17, (0.15, 0, 0))], 2: [(0.17, (-0.32, 0, 0))],
                        6: [(0.17, (-0.8, 0, 0.6))], 7: [(0.17, (0.6, 0, -0.6))]}, hips=[(0.17, (0, 0.03, 0.06))])
    # 街舞旋風：蹲低、原地轉一圈、雙手張開
    spin = [(0.0, (0, 0, 0)), (0.12, (0, 2.094, 0)), (0.24, (0, 4.189, 0)), (0.36, (0, 6.283, 0))]
    clip('Spin', 0.48, {1: spin[1:] + [(0.37, (0, 0, 0))], 6: [(0.06, (0, 0, 1.4)), (0.38, (0, 0, 1.4))], 7: [(0.06, (0, 0, -1.4)), (0.38, (0, 0, -1.4))],
                        2: [(0.06, (0.2, 0, 0)), (0.38, (0.2, 0, 0))]},
         hips=[(0.08, (0, -0.09, 0)), (0.36, (0, -0.09, 0))])
    # 歌唱高音：右手麥克風到嘴邊、身體後仰、頭往上、左手張開
    clip('Sing', 0.45, {7: [(0.1, (-2.1, 0, 0.6)), (0.36, (-2.1, 0, 0.6))], 6: [(0.12, (-0.5, 0, 1.3)), (0.36, (-0.5, 0, 1.3))],
                        2: [(0.12, (-0.32, 0, 0)), (0.36, (-0.32, 0, 0))], 3: [(0.12, (-0.38, 0, 0)), (0.36, (-0.38, 0, 0))]},
         scale=[(0.12, (0.95, 1.08, 0.95)), (0.36, (0.95, 1.08, 0.95))])
    # 美術大筆一揮：右手從外上方橫掃到前方、上身大幅扭轉、往前踏
    clip('Swing', 0.46, {7: [(0.13, (-2.4, 0, -1.0)), (0.28, (-0.9, 0, 0.8))], 6: [(0.13, (0, 0, 0.6)), (0.28, (-0.4, 0, 0.3))],
                         2: [(0.13, (-0.15, 0.85, 0)), (0.28, (0.3, -0.85, 0))]},
         hips=[(0.13, (0, 0, -0.03)), (0.28, (0, -0.04, 0.09))])
    # 投擲（彈跳投籃、迴旋帽、顏料炸彈）：手往後上拉、身體後仰 → 往前甩出、往前踏
    clip('Throw', 0.4, {7: [(0.13, (-2.8, 0, -0.35)), (0.23, (-1.0, 0, 0))], 6: [(0.13, (-0.6, 0, 0.5))],
                        2: [(0.13, (-0.22, 0.35, 0)), (0.23, (0.22, -0.3, 0))]},
         hips=[(0.13, (0, 0.01, -0.03)), (0.24, (0, -0.02, 0.06))])
    # 施法：雙手往前推、上身前傾
    clip('Cast', 0.4, {6: [(0.14, (-1.5, 0, -0.15)), (0.3, (-1.5, 0, -0.15))], 7: [(0.14, (-1.5, 0, 0.15)), (0.3, (-1.5, 0, 0.15))],
                       2: [(0.14, (0.25, 0, 0))]}, hips=[(0.14, (0, -0.02, 0.05))])
    if creature:
        # 魔王、小怪：三視圖的手臂常和身體黏在一起（胖胖的身體、短手），手臂大角度旋轉會把身體表面一起拉成長條；
        # 而且身體大幅前傾會露出投影貼圖沒畫到的頭頂、肩膀頂面（貼圖拉長）。
        # 所以改用 2D 精靈常用的手法：先縮、再整隻往前撲（位移＋伸長），旋轉都很小
        clip('Attack', 0.45, {2: [(0.12, (-0.08, 0, 0)), (0.22, (0.12, 0, 0))], 6: [(0.12, (0.15, 0, 0.12)), (0.22, (-0.35, 0, 0.05))],
                              7: [(0.12, (0.15, 0, -0.12)), (0.22, (-0.35, 0, -0.05))]},
             hips=[(0.12, (0, -0.05, -0.08)), (0.22, (0, 0.06, 0.22)), (0.34, (0, 0.0, 0.08))],
             scale=[(0.12, (1.12, 0.86, 1.12)), (0.22, (0.94, 1.1, 0.94)), (0.34, (1.03, 0.97, 1.03))])
        clip('Hurt', 0.36, {2: [(0.08, (-0.1, 0, 0))], 6: [(0.08, (0, 0, 0.15))], 7: [(0.08, (0, 0, -0.15))]},
             hips=[(0.08, (0, -0.02, -0.1))], scale=[(0.08, (1.1, 0.88, 1.1)), (0.2, (0.97, 1.03, 0.97))])
    else:
        # 受傷：往後一縮、身體壓扁
        clip('Hurt', 0.36, {2: [(0.08, (-0.5, 0, 0))], 3: [(0.08, (-0.3, 0, 0))], 6: [(0.08, (-0.4, 0, 0.8))], 7: [(0.08, (-0.4, 0, -0.8))]},
             hips=[(0.08, (0, -0.03, -0.09))], scale=[(0.08, (1.08, 0.9, 1.08))])
        # 人物版攻擊（目前只有怪物用 Attack，保留給 NPC）：先縮再撲向前、手往前抓
        clip('Attack', 0.45, {2: [(0.12, (-0.3, 0, 0)), (0.22, (0.55, 0, 0))], 6: [(0.12, (-0.7, 0, 0.6)), (0.22, (-1.7, 0, 0.1))],
                              7: [(0.12, (-0.7, 0, -0.6)), (0.22, (-1.7, 0, -0.1))]},
             hips=[(0.12, (0, -0.04, -0.07)), (0.22, (0, 0.03, 0.25))],
             scale=[(0.12, (1.14, 0.84, 1.14)), (0.22, (0.9, 1.16, 0.9))])
