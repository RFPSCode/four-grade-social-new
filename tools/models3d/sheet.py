"""把一張三視圖圖檔切成前／側／背。"""
import numpy as np
from scipy import ndimage as ndi
from seg import load, fg_mask

def split_thirds(path, solid=False, thr=10, shadow=True):
    im = load(path); m = fg_mask(im, thr=thr, solid=solid, shadow=shadow)
    H, W = m.shape
    # 相鄰兩個視圖被腳下陰影或道具黏在一起時：在三等分線附近、遮罩最少的那一欄切開
    lab, n = ndi.label(m)
    for i, sl in enumerate(ndi.find_objects(lab)):
        for bnd in (W // 3, 2 * W // 3):
            if sl[1].start < bnd - W // 24 and sl[1].stop > bnd + W // 24:
                lo, hi = bnd - W // 12, bnd + W // 12
                colsum = (lab[:, lo:hi] == i + 1).sum(0)
                cut = lo + int(np.argmin(colsum))
                m[:, max(0, cut - 1):cut + 2] = False
    lab, n = ndi.label(m)
    objs = ndi.find_objects(lab)
    cols = [np.zeros_like(m) for _ in range(3)]
    for i, sl in enumerate(objs):
        cx = (sl[1].start + sl[1].stop) / 2
        k = min(2, int(cx / (W / 3)))
        cols[k] |= lab == i + 1
    return im, {'front': (im, cols[0]), 'side': (im, cols[1]), 'back': (im, cols[2])}
