from PIL import Image
from pathlib import Path

img_path = Path(r"c:\Users\Zakwan\Desktop\zakwan-portfolio\public\images\ZV.jpeg")
img = Image.open(img_path).convert("RGB")
print("size", img.size)
w, h = img.size
step_x = max(1, w // 200)
rows = []
for y in range(h):
    total = 0.0
    count = 0
    for x in range(0, w, step_x):
        r, g, b = img.getpixel((x, y))
        total += (r + g + b) / 3.0
        count += 1
    rows.append(total / count)
for threshold in [5, 10, 15, 20, 25, 30]:
    top = next((i for i, v in enumerate(rows) if v > threshold), None)
    bottom = next((i for i, v in enumerate(reversed(rows)) if v > threshold), None)
    bottom = None if bottom is None else h - 1 - bottom
    print("threshold", threshold, "top", top, "bottom", bottom)
print("top rows", [round(v, 1) for v in rows[:20]])
print("bottom rows", [round(v, 1) for v in rows[-20:]])
