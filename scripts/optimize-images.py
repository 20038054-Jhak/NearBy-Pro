"""
optimize-images.py - NearbyPro image pipeline
------------------------------------------------
Creates WebP copies of the original photos WITHOUT touching them.

The large originals (about 23 MB) are kept OUTSIDE the website folder so the
site stays small enough to zip and deliver. By default they are read from a
sibling folder named "local_service_provider_originals"; pass another folder
as the first argument to use that instead.

  assets/optimized/thumb-NN.webp    600 x 400 (centre-cropped 3:2), target 30-60 KB
  assets/optimized/gallery-NN.webp  1600 px on the longest side,   target 120-200 KB

Quality is chosen automatically: the highest WebP quality that keeps the file
under the upper size target (never below quality 40).

Usage (from the project root):
    python scripts/optimize-images.py
    python scripts/optimize-images.py "D:/path/to/original/photos"
Requires: Pillow  (pip install Pillow)
"""
import json
import os
import sys

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
    os.path.dirname(ROOT), "local_service_provider_originals")
OUT = os.path.join(ROOT, "assets", "optimized")

# Order = numbering. Matches the category order used on the site.
PHOTOS = [
    ("raze-solar-GXLPLG3_Vf4-unsplash.jpg", "Electrical"),
    ("dextar-studio-XP8o9_Arwqg-unsplash.jpg", "Auto Repair"),
    ("timur-shakerzianov-c314Gh8dXAo-unsplash.jpg", "Plumbing"),
    ("vitaly-gariev-2NcTLdFHpH8-unsplash.jpg", "Cleaning"),
    ("crystal-jo-PKcTuA_CRAo-unsplash.jpg", "Gardening"),
    ("robinson-greig-HrnAxAUwle8-unsplash.jpg", "Moving"),
    ("vitaly-gariev-0eNgbGtsXd0-unsplash.jpg", "Tutoring"),
    ("allef-vinicius-IvQeAVeJULw-unsplash.jpg", "Barber"),
    ("sergej-zWL_sYw10gs-unsplash.jpg", "Roofing"),
    ("josh-olalde-X1P1_EDNnok-unsplash.jpg", "Roofing (framing)"),
]

THUMB_SIZE = (600, 400)
THUMB_MAX_KB = 60
GALLERY_LONG = 1600
GALLERY_MAX_KB = 200


def save_webp(img, path, max_kb):
    """Binary-search the WebP quality so the file stays under max_kb."""
    lo, hi, best = 40, 92, 40
    while lo <= hi:
        q = (lo + hi) // 2
        img.save(path, "WEBP", quality=q, method=6)
        if os.path.getsize(path) / 1024 <= max_kb:
            best, lo = q, q + 1
        else:
            hi = q - 1
    img.save(path, "WEBP", quality=best, method=6)
    return best


def main():
    os.makedirs(OUT, exist_ok=True)
    report = []
    for i, (name, category) in enumerate(PHOTOS, start=1):
        num = f"{i:02d}"
        with Image.open(os.path.join(SRC, name)) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            orig = im.size

            # Thumbnail: centre crop to 3:2 and resize to exactly 600x400
            thumb = ImageOps.fit(im, THUMB_SIZE, Image.LANCZOS)
            t_path = os.path.join(OUT, f"thumb-{num}.webp")
            tq = save_webp(thumb, t_path, THUMB_MAX_KB)

            # Gallery: keep aspect ratio, longest side 1600 px
            gallery = im.copy()
            gallery.thumbnail((GALLERY_LONG, GALLERY_LONG), Image.LANCZOS)
            g_path = os.path.join(OUT, f"gallery-{num}.webp")
            gq = save_webp(gallery, g_path, GALLERY_MAX_KB)

        row = {
            "num": num,
            "source": name,
            "category": category,
            "original": f"{orig[0]}x{orig[1]}",
            "thumb": f"{thumb.size[0]}x{thumb.size[1]}",
            "thumb_kb": round(os.path.getsize(t_path) / 1024, 1),
            "thumb_q": tq,
            "gallery": f"{gallery.size[0]}x{gallery.size[1]}",
            "gallery_kb": round(os.path.getsize(g_path) / 1024, 1),
            "gallery_q": gq,
        }
        report.append(row)
        print(row)

    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=2)


if __name__ == "__main__":
    main()
