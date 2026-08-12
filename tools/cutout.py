#!/usr/bin/env python3
"""
Background-removed figure for the Field Notes theme — a person lifted out of a
real event photograph so they can overlap the type on the magazine cover.

GrabCut seeded with a rectangle, then the alpha edge is feathered so it doesn't
read as a hard digital cut. Re-tune with RECT / ITERS below.

    python3 tools/cutout.py
    python3 tools/cutout.py --preview   # also write a checkerboard proof

Output: assets/cutout/figure.png
"""

import argparse
import os

import cv2
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "SFcoal_assets", "People", "POST 3.jpg")
OUT = os.path.join(ROOT, "assets", "cutout")

# Region of POST 3.jpg (1600x973) holding the standing figure on the far left.
# (x, y, w, h) — generous margin; grabCut trims to the subject inside it.
RECT = (18, 440, 205, 533)
ITERS = 7
FEATHER = 1.3          # px of alpha blur — kills the paper-cut edge
OUT_W = 520            # emitted width
KEEP_TOP = 0.60        # keep this fraction of the figure — head and torso only.
                       # grabCut gets confused where dark trousers meet a dark
                       # chair; the cover only needs the figure to the waist.
FADE = 110             # px of alpha fade at the cut, so the waist dissolves


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", action="store_true")
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)

    img = cv2.imread(SRC)
    x, y, w, h = RECT
    crop = img[y:y + h, x:x + w]

    mask = np.zeros(crop.shape[:2], np.uint8)
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    inner = (6, 6, w - 12, h - 8)
    cv2.grabCut(crop, mask, inner, bgd, fgd, ITERS, cv2.GC_INIT_WITH_RECT)

    alpha = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)

    # keep only the largest blob — drops speckle picked off the wall
    n, lab, stats, _ = cv2.connectedComponentsWithStats(alpha, 8)
    if n > 1:
        keep = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        alpha = np.where(lab == keep, 255, 0).astype(np.uint8)
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))

    rgb = cv2.cvtColor(crop, cv2.COLOR_BGR2RGB)
    im = Image.fromarray(rgb).convert("RGBA")
    a = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(FEATHER))
    im.putalpha(a)

    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)

    cut = int(im.height * KEEP_TOP)
    im = im.crop((0, 0, im.width, cut))
    a = im.getchannel("A")
    ramp = Image.new("L", (1, cut), 255)
    for i in range(FADE):
        ramp.putpixel((0, cut - 1 - i), int(255 * (i / FADE) ** 1.4))
    im.putalpha(Image.fromarray(
        (np.array(a) * (np.array(ramp.resize((im.width, cut))) / 255.0)).astype(np.uint8)))

    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im = im.resize((OUT_W, round(im.height * OUT_W / im.width)), Image.LANCZOS)

    path = os.path.join(OUT, "figure.png")
    im.save(path, optimize=True)
    cover = float((np.array(a) > 40).mean())
    print(f"wrote {path}  {im.width}x{im.height}  "
          f"{os.path.getsize(path)//1024}KB  coverage={cover:.0%}")

    if args.preview:
        chk = Image.new("RGB", im.size, (235, 235, 235))
        d = 16
        for yy in range(0, im.height, d):
            for xx in range(0, im.width, d):
                if (xx // d + yy // d) % 2:
                    chk.paste((205, 205, 205), (xx, yy, min(xx + d, im.width),
                                                min(yy + d, im.height)))
        chk.paste(im, (0, 0), im)
        os.makedirs(os.path.join(ROOT, "tools", "out"), exist_ok=True)
        chk.save(os.path.join(ROOT, "tools", "out", "cutout-preview.jpg"), quality=90)
        print("wrote tools/out/cutout-preview.jpg")


if __name__ == "__main__":
    main()
