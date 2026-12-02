"""Client WhatsApp JPGs -> straightened, cropped WebP (800 + 1600 wide) in public/art.
Each photo is perspective-cropped to the artwork so no table, binding or page edge shows.
Run from the project root: python -I scripts/images.py"""
from math import dist
from pathlib import Path
from PIL import Image, ImageStat

A, B = 'client-chat/IMG-20261130-', 'client-chat-2026-12-01/IMG-20261201-'
# slug: (source, corners TL TR BR BL in source pixels, rotate CCW, whiten paper?)
ART = {
    'deer-watercolour': (A + 'WA0009.jpg', [(58, 2), (1388, 2), (1398, 1002), (42, 1002)], 0, False),
    'sunrise-river-watercolour': (A + 'WA0012.jpg', [(2, 45), (1112, 45), (1114, 1574), (2, 1582)], 0, False),
    'autumn-trees-oil-pastel': (A + 'WA0010.jpg', [(48, 30), (1538, 46), (1586, 1080), (8, 1080)], 0, False),
    'lake-cottage-oil-pastel': (A + 'WA0011.jpg', [(2, 30), (1544, 44), (1592, 1138), (2, 1138)], 0, False),
    'magnolia-vase-colour-pencil': (B + 'WA0006.jpg', [(74, 112), (932, 112), (902, 1252), (90, 1242)], 0, False),
    'butterfly-meadow-colour-pencil': (B + 'WA0011.jpg', [(88, 100), (950, 100), (932, 1268), (94, 1260)], 0, False),
    'garden-bridge-colour-pencil': (B + 'WA0009.jpg', [(44, 90), (936, 90), (906, 1288), (62, 1282)], 0, False),
    'owl-pencil-shading': (B + 'WA0010.jpg', [(124, 112), (1172, 112), (1156, 1556), (126, 1546)], 0, True),
    'pagoda-blossoms-pencil-shading': (B + 'WA0008.jpg', [(52, 86), (924, 86), (908, 1286), (40, 1282)], 0, True),
    'tulips-pencil-shading': (B + 'WA0007.jpg', [(72, 106), (982, 106), (984, 1382), (76, 1382)], 90, True),
}
out = Path('public/art')
for slug, (src, q, rot, whiten) in ART.items():
    tl, tr, br, bl = q
    size = round((dist(tl, tr) + dist(bl, br)) / 2), round((dist(tl, bl) + dist(tr, br)) / 2)
    im = Image.open(src).convert('RGB').transform(size, Image.Transform.QUAD, (*tl, *bl, *br, *tr), Image.Resampling.BICUBIC)
    if rot:
        im = im.rotate(rot, expand=True)
    if whiten:  # bare paper (the median pixel) -> near-white; the power keeps pencil lines dark
        bands = zip(im.split(), ImageStat.Stat(im).median)
        im = Image.merge('RGB', [c.point(lambda v, m=m: min(255, round(250 * (v / m) ** 1.5))) for c, m in bands])
    elif src.startswith(B):  # dim photos: brighten evenly, hues unchanged
        h = im.convert('L').histogram()
        top = next(i for i in range(256) if sum(h[:i + 1]) >= 0.98 * sum(h))
        im = im.point(lambda v: min(255, round(v * 248 / top)))
    for w in (800, 1600):
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.Resampling.LANCZOS)
        r.save(out / f'{slug}-{w}.webp', 'WEBP', quality=84)
    print(slug, im.width, im.height)
