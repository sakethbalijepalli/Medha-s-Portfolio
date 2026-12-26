"""Make the small gallery files. Run after adding a photo to public/images/gallery:
   python scripts/gallery-images.py   (needs Pillow 11.3+)
Writes AVIF copies to gallery/avif and tiny blurred previews to data/galleryPreviews.json."""
import base64, io, json, os
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'public/images/gallery'
OUT = SRC / 'avif'

def make(p):
    im = ImageOps.exif_transpose(Image.open(p))
    icc = im.info.get('icc_profile')
    im = im.convert('RGB')
    if icc:
        im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile('sRGB'))
    for name, w, q in (('480', 480, 52), ('800', 800, 54), ('1200', 1200, 55), ('full', 2000 if im.width > im.height else 1600, 62)):
        w = min(w, im.width)
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(OUT / f'{p.stem}-{name}.avif', quality=q, speed=6, max_threads=1)
    b = io.BytesIO()
    im.resize((16, round(im.height * 16 / im.width)), Image.LANCZOS).save(b, 'WEBP', quality=40)
    return p.stem, 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    with ProcessPoolExecutor(max(1, (os.cpu_count() or 4) // 2)) as ex:
        previews = dict(ex.map(make, sorted(SRC.glob('*.jpg'))))
    (ROOT / 'data/galleryPreviews.json').write_text(json.dumps(previews, indent=1) + '\n')
