"""三視圖 → 前／側／背三張去背遮罩。"""
import numpy as np, cv2
from scipy import ndimage as ndi

def load(path):
    im = cv2.imdecode(np.fromfile(path, np.uint8), cv2.IMREAD_COLOR)[:, :, ::-1].copy()
    return im

def bg_color(im):
    b = np.concatenate([im[:8].reshape(-1, 3), im[-8:].reshape(-1, 3), im[:, :8].reshape(-1, 3), im[:, -8:].reshape(-1, 3)])
    return np.median(b, 0)

def fg_mask(im, thr=10, solid=False, shadow=True):
    use_shadow = bool(shadow)   # 水彩紙背景：白衣服、白牆、淡色霧氣都很接近背景色，門檻要低
    bg = bg_color(im).astype(np.int16)
    d = np.abs(im.astype(np.int16) - bg).max(2)
    hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV)
    sat = hsv[..., 1].astype(np.int16)
    bgs = cv2.cvtColor(bg.astype(np.uint8)[None, None], cv2.COLOR_RGB2HSV)[0, 0, 1]
    # 地面陰影：顏色≈背景色乘上一個 0.6～0.985 的亮度（色相不變、只是變暗）→ 不算前景
    c = im.astype(np.float32); bgf = bg.astype(np.float32)
    t = (c @ bgf) / (bgf @ bgf)
    resid = np.linalg.norm(c - t[..., None] * bgf, axis=2)
    # 水彩紙背景的陰影常帶一點暖灰（殘差比純變暗大），放寬到 32；只用在物體最低點以下，不會吃到本體
    shadow_ = (t > 0.5) & (t < 0.985) & (resid < 32 * t)
    # 舊的 3D 渲染截圖：底面是灰色陰影，會被誤判成地面陰影 → 不做陰影排除
    shadow = shadow_ if shadow else np.zeros_like(shadow_)
    full = (d > thr) | (d > 95)
    core = full & ~shadow
    # 只有「同一欄下方已經沒有物體本體」的陰影色像素才算地面陰影（金屬灰蓋子這種下面還有身體的不算）
    lab, n = ndi.label(full)
    m = full.copy()
    for k, sl in enumerate(ndi.find_objects(lab)):
        sub = lab[sl] == k + 1
        c = core[sl] & sub
        rows = np.arange(sub.shape[0])[:, None]
        lowest = np.where(c.any(0), (c * rows).max(0) if c.any() else -1, -1)
        sh = shadow[sl] & sub & (rows > lowest[None, :])
        m[sl][sh] = False
    # 腳底的地面：畫在腳下的陰影、地平線常帶暖灰或褐色，上面的門檻抓不到 → 在腳底附近用寬鬆一點的「變暗的背景色」再清一次。
    # 每一欄只清「這一欄最下面一個有顏色的本體像素」以下的部分，所以灰色石像、霧氣（整欄都是灰）不受影響。
    if use_shadow:
        grey = (t > 0.3) & (t < 0.995) & (resid < 62 * t)
        body = m & ~grey
        ys = np.nonzero(m.any(1))[0]
        if len(ys):
            y0b, y1b = ys[0], ys[-1]; band = y1b - int((y1b - y0b) * 0.09)
            rows = np.arange(m.shape[0])[:, None]
            low = np.where(body.any(0), (body * rows).max(0), -1)
            kill = grey & m & (rows > low[None, :]) & (rows >= band)
            # 地平線：底部很薄的橫線（垂直方向只有 1～3 像素）也清掉
            thin = m & ~ndi.binary_opening(m, structure=np.ones((5, 1), bool)) & (rows >= band)
            m = m & ~kill & ~(thin & (rows > low[None, :] - 2))
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) > 0
    # 補洞：洞裡幾乎就是背景色（≤7）＝真的空隙（雙腳之間、槳和腿之間、月亮和兔子之間），保留成空的；
    # 其他（白衣服、白牆、白色鬼魂比背景更白，或有陰影、花紋）都補滿
    # solid＝整隻幾乎是白色、輪廓線又有缺口的物體（白色螃蟹、霧氣）：先用大閉運算把輪廓接起來，裡面全部補滿
    if solid:
        mc = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 41))) > 0
        m = ndi.binary_fill_holes(mc) | m
    filled = ndi.binary_fill_holes(m)
    holes, nh = ndi.label(filled & ~m)
    if nh:
        bgfrac = ndi.mean(d <= 7, holes, range(1, nh + 1))
        fill = np.ones(nh + 1, bool); fill[0] = False
        fill[1:] = bgfrac <= 0.85
        m = m | fill[holes]
    lab, n = ndi.label(m)
    if n:
        sz = ndi.sum(m, lab, range(1, n + 1))
        keep = np.zeros(n + 1, bool); keep[1:] = sz > max(150, m.size * 0.00012)
        m = keep[lab]
    return m
