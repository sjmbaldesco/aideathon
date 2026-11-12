"""4x upscale with Real-ESRGAN anime 6B (via spandrel), tiled for CPU. Usage: upscale.py model in out [bg_hex]"""
import sys, numpy as np, torch
from PIL import Image
from spandrel import ModelLoader
model = ModelLoader().load_from_file(sys.argv[1]).eval()
src = Image.open(sys.argv[2])
if src.mode == "RGBA":  # flatten onto white so the model sees the same setup as the sheet
    bg = Image.new("RGBA", src.size, (255, 255, 255, 255)); bg.alpha_composite(src); src = bg
a = np.asarray(src.convert("RGB")).astype(np.float32) / 255
pad = 16; tile = 256; H, W, _ = a.shape; s = 4
p = np.pad(a, ((pad, pad), (pad, pad), (0, 0)), mode="edge")
out = np.zeros((H * s, W * s, 3), np.float32)
with torch.inference_mode():
    for y in range(0, H, tile):
        for x in range(0, W, tile):
            h, w = min(tile, H - y), min(tile, W - x)
            t = torch.from_numpy(p[y:y + h + 2 * pad, x:x + w + 2 * pad].transpose(2, 0, 1))[None]
            r = model(t)[0].numpy().transpose(1, 2, 0)
            out[y * s:(y + h) * s, x * s:(x + w) * s] = r[pad * s:pad * s + h * s, pad * s:pad * s + w * s]
Image.fromarray((out.clip(0, 1) * 255 + .5).astype(np.uint8)).save(sys.argv[3])
print(sys.argv[3], out.shape)
