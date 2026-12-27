from __future__ import annotations

import json
from pathlib import Path

from PIL import Image

root = Path(r"c:\Users\Zakwan\Desktop\zakwan-portfolio")
source = root / "public" / "images" / "ZV.jpeg"
dest = root / "public" / "images" / "ZV-hero.jpg"
meta = root / "_tmp_zv_hero_meta.json"

image = Image.open(source).convert("RGB")
width, height = image.size

threshold = 12
step = 2
min_x = width
min_y = height
max_x = -1
max_y = -1

for y in range(0, height, step):
    for x in range(0, width, step):
        r, g, b = image.getpixel((x, y))
        if (r + g + b) / 3 > threshold:
            if x < min_x:
                min_x = x
            if y < min_y:
                min_y = y
            if x > max_x:
                max_x = x
            if y > max_y:
                max_y = y

if max_x < 0:
    raise RuntimeError("No non-black content detected in source image.")

padding_top = 12
padding_sides = 8
padding_bottom = 24

left = max(0, min_x - padding_sides)
right = min(width, max_x + padding_sides + 1)
top = max(0, min_y - padding_top)
bottom = min(height, max_y + padding_bottom + 1)

# Keep full width if the source is already letterboxed on the sides; only crop if needed.
if right - left < width * 0.65:
    left = 0
    right = width

cropped = image.crop((left, top, right, bottom))

# Preserve quality without upscaling.
cropped.save(dest, quality=96, subsampling=0, optimize=True)

meta.write_text(
    json.dumps(
        {
            "source": str(source),
            "source_size": [width, height],
            "crop_box": [left, top, right, bottom],
            "cropped_size": [cropped.size[0], cropped.size[1]],
            "threshold": threshold,
            "step": step,
        },
        indent=2,
    ),
    encoding="utf-8",
)
