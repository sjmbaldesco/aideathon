import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
a = np.asarray(im).astype(int)
near_white = (a.min(axis=2) > 238)
# background = near-white regions connected to the image border
lab, n = ndi.label(near_white)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
fg = ~bg
# fill small holes inside poses (eyes whites etc. stay opaque)
fg = ndi.binary_fill_holes(fg)
comp, m = ndi.label(fg)
objs = ndi.find_objects(comp)
rows = []
for i, sl in enumerate(objs, 1):
    area = int((comp[sl] == i).sum())
    if area < 4000:
        continue
    y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
    rows.append((i, area, x0, y0, x1, y1))
rows.sort(key=lambda r: (round(r[3] / 300), r[2]))
rgba = np.dstack([a.astype(np.uint8), (fg * 255).astype(np.uint8)])
for k, (i, area, x0, y0, x1, y1) in enumerate(rows, 1):
    mask = comp == i
    piece = rgba.copy()
    piece[..., 3] = (mask * 255).astype(np.uint8)
    crop = Image.fromarray(piece[y0:y1, x0:x1], "RGBA")
    crop = crop.resize((crop.width * 3, crop.height * 3), Image.LANCZOS)
    crop.save(f"{out}/pose{k}.png")
    print(k, "area", area, "box", (x0, y0, x1, y1), "size", crop.size)
