#!/usr/bin/env python3
"""Render the CORE portfolio mark to PNG icons using the geometry in public/icon.svg."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
BASE = 1024


def render() -> Image.Image:
    scale = BASE / 64
    image = Image.new("RGBA", (BASE, BASE), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)

    def box(coords):
        return tuple(int(value * scale) for value in coords)

    draw.rounded_rectangle(box((0, 0, 64, 64)), radius=int(14 * scale), fill=(0, 0, 0, 255))
    draw.rounded_rectangle(box((0.75, 0.75, 63.25, 63.25)), radius=int(13.25 * scale), outline=(0, 230, 118, 61), width=max(1, int(1.5 * scale)))
    draw.ellipse(box((8, 8, 56, 56)), outline=(0, 230, 118, 158), width=max(1, int(1.6 * scale)))
    draw.ellipse(box((16, 16, 48, 48)), outline=(183, 255, 209, 158), width=max(1, int(1.2 * scale)))
    draw.ellipse(box((23.5, 23.5, 40.5, 40.5)), fill=(15, 44, 26, 255), outline=(0, 230, 118, 255), width=max(1, int(1.8 * scale)))
    for x, y, fill in [(32, 8, (0, 230, 118, 255)), (56, 32, (183, 255, 209, 255)), (32, 56, (0, 230, 118, 255)), (8, 32, (183, 255, 209, 255))]:
        radius = 2.5
        draw.ellipse(box((x-radius, y-radius, x+radius, y+radius)), fill=fill)
    return image


mark = render()
for name, size in [("icon-512.png", 512), ("icon-192.png", 192), ("apple-touch-icon.png", 180)]:
    out = ROOT / "public" / name
    mark.resize((size, size), Image.Resampling.LANCZOS).save(out, format="PNG", optimize=True)
    print(f"Wrote {out} ({out.stat().st_size} bytes; {size}x{size})")
