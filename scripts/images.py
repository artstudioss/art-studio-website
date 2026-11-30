"""One-off: client WhatsApp JPGs -> WebP (800 + 1600 wide) in public/art. Run: python -I scripts/images.py client-chat"""
import sys
from pathlib import Path
from PIL import Image

ART = {  # source file -> slug
    'IMG-20261130-WA0009.jpg': 'deer-watercolour',
    'IMG-20261130-WA0012.jpg': 'sunrise-river-watercolour',
    'IMG-20261130-WA0010.jpg': 'autumn-trees-oil-pastel',
    'IMG-20261130-WA0011.jpg': 'lake-cottage-oil-pastel',
}
src, out = Path(sys.argv[1]), Path('public/art')
for name, slug in ART.items():
    im = Image.open(src / name).convert('RGB')
    for w in (800, 1600):
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(out / f'{slug}-{w}.webp', 'WEBP', quality=82)
    print(slug, im.size)
