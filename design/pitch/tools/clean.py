import numpy as np
from PIL import Image
from scipy import ndimage as ndi
names = {1:'startled',2:'laugh',3:'run',5:'point-small',7:'point',8:'joy'}
for k,n in names.items():
    im = Image.open(f'poses/pose{k}.png'); a = np.asarray(im).copy()
    lab, m = ndi.label(a[...,3] > 0)
    sizes = ndi.sum(np.ones_like(lab), lab, range(1, m+1))
    keep = 1 + int(np.argmax(sizes))
    a[...,3] = np.where(lab == keep, a[...,3], 0)
    ys, xs = np.where(a[...,3] > 0)
    c = Image.fromarray(a[ys.min():ys.max()+1, xs.min():xs.max()+1], 'RGBA')
    c.thumbnail((900, 900)); c.save(f'poses/lolo-{n}.png'); print(n, c.size)
