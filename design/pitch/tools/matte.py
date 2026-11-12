"""Soft-alpha matte for flat art on a white background, with white-halo defringe.

Each edge pixel C is treated as a mix of white W and the nearest solid colour F:
C = a*F + (1-a)*W. Solving for a gives a soft alpha; storing F as the colour
removes the white fringe. Run on the 4x upscale from upscale.py.

  matte.py sheet <sheet4x.png> <outdir>     split the 8-pose sheet
  matte.py single <image4x.png> <out.png>   one figure on white
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage.segmentation import watershed

S = 4  # upscale factor; sheet coordinates below are in original 765x1024 pixels
NEAR_WHITE = 238
BAND = 5  # px at 4x: width of the soft edge band


def background(a, enclosed_bg_points=()):
    # the sheet's white is slightly warm in places (~255,254,235; gaps ~254,245,217)
    nw = (a[..., 0] > NEAR_WHITE) & (a[..., 1] > NEAR_WHITE) & (a[..., 2] > 205)
    lab, _ = ndi.label(nw)
    keep = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])))
    keep |= {lab[y, x] for x, y in enclosed_bg_points}  # white gaps inside a pose (not eyes)
    keep.discard(0)
    return np.isin(lab, list(keep))


def matte(a, bg):
    W = np.full(3, 255.0)
    core = ~ndi.binary_dilation(bg, iterations=BAND)
    _, (iy, ix) = ndi.distance_transform_edt(~core, return_indices=True)
    F = a[iy, ix]  # nearest solid colour
    d = W - F
    alpha = ((W - a) * d).sum(2) / np.maximum((d * d).sum(2), 1.0)
    alpha = np.clip(alpha, 0, 1)
    alpha[core] = 1
    alpha[bg] = 0
    # light smoothing of the edge band only, to remove upscale stair-steps
    band = ~core & ~(alpha == 0)
    sm = ndi.gaussian_filter(alpha, 0.6)
    alpha = np.where(band, sm, alpha)
    rgb = np.where(core[..., None], a, F)
    # keep anti-aliased interior line colours where the pixel is mostly opaque
    un = (a - (1 - alpha[..., None]) * W) / np.maximum(alpha[..., None], 1e-3)
    rgb = np.where((~core & (alpha > 0.6))[..., None], np.clip(un, 0, 255), rgb)
    return np.dstack([rgb, alpha * 255]).round().astype(np.uint8)


def save(rgba, mask, path, pad=16):
    out = rgba.copy()
    out[..., 3] = np.where(mask, out[..., 3], 0)
    ys, xs = np.where(out[..., 3] > 0)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    crop = out[max(y0 - pad, 0):y1 + pad, max(x0 - pad, 0):x1 + pad]
    im = Image.fromarray(crop, "RGBA")
    im.save(path + ".png", optimize=True)
    im.save(path + ".webp", quality=92, method=6)
    print(path, im.size)


# name, seeds (x, y), straight cut row (bust) or None — sheet coordinates.
# Extra seeds sit on the parts of poses 4 and 6 that touch the hats of 7 and 8,
# so the gradient watershed splits them along the hat's drawn edge.
POSES = [
    ("lolo-startled", [(150, 230)], None),
    ("lolo-laugh", [(400, 230)], None),
    ("lolo-run", [(620, 220)], None),
    ("lolo-open-palm-bust", [(150, 470), (150, 515), (90, 560), (195, 528), (120, 540), (172, 536), (195, 538), (175, 526), (176, 531)], 531),  # hat 7 apex y~532
    ("lolo-point-small", [(410, 500), (395, 640)], None),
    ("lolo-cheer-bust", [(640, 470), (640, 540), (680, 566)], 528),  # hat 8 apex y~531
    ("lolo-point", [(190, 860), (142, 560), (250, 580), (80, 640)], None),
    ("lolo-joy", [(590, 850), (517, 560), (650, 585), (450, 650)], None),
]
ENCLOSED_BG = [(586, 480), (394, 613), (489, 741), (183, 942), (128, 820)]  # gaps between arms/legs/hip

if __name__ == "__main__":
    mode, src, out = sys.argv[1:4]
    a = np.asarray(Image.open(src).convert("RGB")).astype(float)
    if mode == "single":  # optional extra args: x,y of enclosed white gaps in 4x pixels
        bg = background(a, [tuple(map(int, p.split(","))) for p in sys.argv[4:]])
        rgba = matte(a, bg)
        comp, _ = ndi.label(~bg)
        big = np.argmax(np.bincount(comp.ravel())[1:]) + 1
        save(rgba, ndi.binary_fill_holes(comp == big) | (comp == big), out)
        sys.exit()
    bg = background(a, [(x * S, y * S) for x, y in ENCLOSED_BG])
    rgba = matte(a, bg)
    fg = ~bg
    markers = np.zeros(fg.shape, np.int32)
    for k, (_, seeds, _) in enumerate(POSES, 1):
        for x, y in seeds:
            markers[y * S - 8:y * S + 8, x * S - 8:x * S + 8] = k
    region = ndi.binary_dilation(fg, iterations=2)  # include the soft edge pixels
    smooth = ndi.gaussian_filter(a, (1.5, 1.5, 0))
    grad = sum(np.hypot(ndi.sobel(smooth[..., c], 0), ndi.sobel(smooth[..., c], 1)) for c in range(3))
    ws = watershed(grad, markers, mask=region)
    for k, (name, _, cut) in enumerate(POSES, 1):
        m = ws == k
        if cut:
            m[cut * S:] = False
        lab, _ = ndi.label(m)  # drop stray fragments of neighbouring poses
        sizes = np.bincount(lab.ravel()); sizes[0] = 0
        save(rgba, lab == sizes.argmax(), f"{out}/{name}")
