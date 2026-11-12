import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage.segmentation import watershed

im = Image.open('/home/jeushdev/.claude/uploads/276c3cdf-a107-4482-95e4-619328521480/aff378dc-image.webp').convert('RGB')
a = np.asarray(im).astype(int)
nw = a.min(axis=2) > 238
lab, _ = ndi.label(nw)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:,0], lab[:,-1]]))) - {0}
fg = ndi.binary_fill_holes(~np.isin(lab, list(border)))
# only rows below y=352
region = fg.copy(); region[:352] = False
seeds = {4:(150,490), 5:(410,500), 6:(640,480), 7:(190,860), 8:(590,850)}
mk = np.zeros(fg.shape, int)
for k,(x,y) in seeds.items():
    mk[y-12:y+12, x-12:x+12] = k
dist = ndi.distance_transform_edt(region)
ws = watershed(-dist, mk, mask=region)
rgba = np.dstack([a.astype(np.uint8), np.zeros(fg.shape, np.uint8)])
for k in seeds:
    m = ws == k
    ys, xs = np.where(m)
    p = rgba.copy(); p[...,3] = (m*255).astype(np.uint8)
    c = Image.fromarray(p[ys.min():ys.max()+1, xs.min():xs.max()+1], 'RGBA')
    c = c.resize((c.width*3, c.height*3), Image.LANCZOS)
    c.save(f'poses/pose{k}.png'); print(k, c.size)
