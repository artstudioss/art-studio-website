"""One-off: client WhatsApp JPGs -> WebP (800 + 1600 wide) in public/art.
Run from the project root: python -I scripts/images.py"""
from pathlib import Path
from PIL import Image

# source (relative to project root) -> (slug, degrees to rotate counter-clockwise)
ART = {
    # 30 Nov: paintings + oil pastels
    'client-chat/IMG-20261130-WA0009.jpg': ('deer-watercolour', 0),
    'client-chat/IMG-20261130-WA0012.jpg': ('sunrise-river-watercolour', 0),
    'client-chat/IMG-20261130-WA0010.jpg': ('autumn-trees-oil-pastel', 0),
    'client-chat/IMG-20261130-WA0011.jpg': ('lake-cottage-oil-pastel', 0),
    # 1 Dec: colour pencils + pencil shading
    'client-chat-2026-12-01/IMG-20261201-WA0006.jpg': ('magnolia-vase-colour-pencil', 0),
    'client-chat-2026-12-01/IMG-20261201-WA0011.jpg': ('butterfly-meadow-colour-pencil', 0),
    'client-chat-2026-12-01/IMG-20261201-WA0009.jpg': ('garden-bridge-colour-pencil', 0),
    'client-chat-2026-12-01/IMG-20261201-WA0010.jpg': ('owl-pencil-shading', 0),
    'client-chat-2026-12-01/IMG-20261201-WA0008.jpg': ('pagoda-blossoms-pencil-shading', 0),
    'client-chat-2026-12-01/IMG-20261201-WA0007.jpg': ('tulips-pencil-shading', 90),  # photo was sideways
}
out = Path('public/art')
for src, (slug, rot) in ART.items():
    im = Image.open(src).convert('RGB')
    if rot:
        im = im.rotate(rot, expand=True)
    for w in (800, 1600):
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(out / f'{slug}-{w}.webp', 'WEBP', quality=82)
    print(f"{slug}: {im.width}x{im.height}")
