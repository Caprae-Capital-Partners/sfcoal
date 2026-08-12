#!/usr/bin/env python3
"""
Crop individual face tiles out of the SFC group photo (POST 3.jpg) for the
honeycomb mosaic.

Detection is YuNet (OpenCV DNN). Everything about the crop is tunable below so
the tiles can be re-cut without re-deriving the detection.

    python3 tools/crop_faces.py              # detect, crop, write contact sheet
    python3 tools/crop_faces.py --debug      # also write a boxes-on-photo overlay

Outputs:
    assets/faces/face-01.jpg ... face-NN.jpg   square tiles, 320px
    tools/out/contact-sheet.jpg                numbered proof sheet
    tools/out/detections.json                  raw boxes, for re-tuning
"""

import argparse
import json
import os
import sys

import cv2
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "SFcoal_assets", "People", "POST 3.jpg")
MODEL = os.path.join(ROOT, "tools", "yunet.onnx")
OUT_FACES = os.path.join(ROOT, "assets", "faces")
OUT_DEBUG = os.path.join(ROOT, "tools", "out")

# ---------------------------------------------------------------- tuning ----

UPSCALE = 3.0          # detect on an upscaled copy; heads are ~35px in the original
SCORE_MIN = 0.55       # YuNet confidence floor
NMS = 0.3

# Crop geometry, as multiples of the detected face box width.
# The detected box is tight to the face; we want head + a little shoulder.
CROP_SCALE = 2.58     # square side = face_width * CROP_SCALE
CENTER_Y_LIFT = 0.00   # move crop centre DOWN by this * side (negative = up)
                       # positive pushes the frame down to pick up shoulders

TILE_PX = 320          # output tile size
JPEG_Q = 86

MAX_FACES = 32
MIN_FACES = 24

# Faces to drop by detection index (blurry, half-occluded, back of head, etc).
# Indices refer to the reading-order numbering in tools/out/contact-sheet.jpg.
EXCLUDE = {1, 4, 8, 13, 22}

# Per-face overrides, keyed by the same reading-order index.
# {index: {"scale": 2.6, "dx": 0.05, "dy": -0.1}}  — dx/dy in units of side.
OVERRIDES = {
    2:  {"dy": 0.03},
    5:  {"scale": 2.7},
    7:  {"dx": -0.06, "dy": -0.02},
    10: {"dy": -0.02},
    12: {"scale": 2.7, "dy": -0.03},
    16: {"scale": 2.65},
    20: {"scale": 2.6},
    24: {"dx": -0.05},
    27: {"scale": 2.7, "dy": -0.05},
    30: {"scale": 2.6},
    32: {"scale": 2.6},
}

# ------------------------------------------------------------- detection ----


def detect(path):
    img = cv2.imread(path)
    if img is None:
        sys.exit(f"could not read {path}")
    h, w = img.shape[:2]
    big = cv2.resize(img, (int(w * UPSCALE), int(h * UPSCALE)),
                     interpolation=cv2.INTER_CUBIC)
    bh, bw = big.shape[:2]

    det = cv2.FaceDetectorYN_create(MODEL, "", (bw, bh),
                                    score_threshold=SCORE_MIN,
                                    nms_threshold=NMS, top_k=500)
    _, faces = det.detect(big)
    if faces is None:
        sys.exit("no faces detected — lower SCORE_MIN or raise UPSCALE")

    boxes = []
    for f in faces:
        x, y, fw, fh = f[:4] / UPSCALE
        boxes.append({"x": float(x), "y": float(y), "w": float(fw),
                      "h": float(fh), "score": float(f[-1])})
    return boxes, (w, h)


def reading_order(boxes):
    """Sort roughly by row then left-to-right. Row band = 60% of median face height."""
    if not boxes:
        return boxes
    med = sorted(b["h"] for b in boxes)[len(boxes) // 2]
    band = med * 0.75
    return sorted(boxes, key=lambda b: (round((b["y"] + b["h"] / 2) / band), b["x"]))


def crop_square(im, box, idx):
    ov = OVERRIDES.get(idx, {})
    scale = ov.get("scale", CROP_SCALE)
    side = box["w"] * scale
    cx = box["x"] + box["w"] / 2 + ov.get("dx", 0.0) * side
    cy = box["y"] + box["h"] / 2 + (CENTER_Y_LIFT + ov.get("dy", 0.0)) * side

    left, top = cx - side / 2, cy - side / 2
    # Clamp inside the frame without changing the square's size where possible.
    left = max(0, min(left, im.width - side))
    top = max(0, min(top, im.height - side))
    side = min(side, im.width, im.height)

    tile = im.crop((int(left), int(top), int(left + side), int(top + side)))
    return tile.resize((TILE_PX, TILE_PX), Image.LANCZOS)


def contact_sheet(tiles, path, cols=8, cell=180):
    rows = (len(tiles) + cols - 1) // cols
    pad, label = 10, 22
    W = cols * (cell + pad) + pad
    H = rows * (cell + pad + label) + pad
    sheet = Image.new("RGB", (W, H), (24, 24, 24))
    d = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype(
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf", 15)
    except OSError:
        font = ImageFont.load_default()

    for i, t in enumerate(tiles):
        r, c = divmod(i, cols)
        x = pad + c * (cell + pad)
        y = pad + r * (cell + pad + label)
        sheet.paste(t.resize((cell, cell), Image.LANCZOS), (x, y))
        d.text((x + 2, y + cell + 3), f"{i + 1:02d}", fill=(200, 200, 200),
               font=font)
    sheet.save(path, quality=92)
    return path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--debug", action="store_true",
                    help="write an overlay of detection boxes on the source")
    args = ap.parse_args()

    os.makedirs(OUT_FACES, exist_ok=True)
    os.makedirs(OUT_DEBUG, exist_ok=True)

    boxes, (w, h) = detect(SRC)
    boxes = reading_order(boxes)
    print(f"detected {len(boxes)} faces in {w}x{h}")

    with open(os.path.join(OUT_DEBUG, "detections.json"), "w") as fh:
        json.dump(boxes, fh, indent=1)

    kept = [(i + 1, b) for i, b in enumerate(boxes) if (i + 1) not in EXCLUDE]
    if len(kept) > MAX_FACES:
        # Keep the largest/sharpest faces, then restore reading order.
        kept = sorted(kept, key=lambda p: -p[1]["w"] * p[1]["score"])[:MAX_FACES]
        kept = [p for p in reading_order([b for _, b in kept])]
        kept = [(i + 1, b) for i, b in enumerate(kept)]
    if len(kept) < MIN_FACES:
        print(f"WARNING: only {len(kept)} faces — brief asks for {MIN_FACES}+. "
              f"Lower SCORE_MIN or raise UPSCALE.", file=sys.stderr)

    im = Image.open(SRC).convert("RGB")
    for f in os.listdir(OUT_FACES):
        if f.startswith("face-") and f.endswith(".jpg"):
            os.remove(os.path.join(OUT_FACES, f))

    tiles = []
    for n, (idx, box) in enumerate(kept, start=1):
        tile = crop_square(im, box, idx)
        tile.save(os.path.join(OUT_FACES, f"face-{n:02d}.jpg"),
                  quality=JPEG_Q, optimize=True, progressive=True)
        tiles.append(tile)

    sheet = contact_sheet(tiles, os.path.join(OUT_DEBUG, "contact-sheet.jpg"))
    print(f"wrote {len(tiles)} tiles to assets/faces/ and {sheet}")

    if args.debug:
        dbg = im.copy()
        d = ImageDraw.Draw(dbg)
        for i, b in enumerate(boxes, start=1):
            d.rectangle([b["x"], b["y"], b["x"] + b["w"], b["y"] + b["h"]],
                        outline=(80, 200, 120), width=2)
            d.text((b["x"], b["y"] - 12), str(i), fill=(255, 255, 0))
        dbg.save(os.path.join(OUT_DEBUG, "debug-boxes.jpg"), quality=88)
        print("wrote tools/out/debug-boxes.jpg")


if __name__ == "__main__":
    main()
