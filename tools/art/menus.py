# The pictures the buttons lie on: python3 -I tools/art/menus.py <folder with the originals>. Needs Pillow and numpy.
# Reads menu_roots.png, menu_mind.png, menu_grafts.png and trunk.png, darkens every bowl so that names read well, and writes css/art/menu-*.webp and trunk.webp.
# The bowls are the SPOT and KNOT entries of js/app.js: x, y (and half the width and height), in units of a picture 390 wide. The trunk's bowls are round.
import sys, os, re, numpy as np
from PIL import Image, ImageFilter
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); src = sys.argv[1]
app = open(os.path.join(root, 'js', 'app.js'), encoding='utf-8').read(); num = r'[\d.]+'
for name, bright in (('roots', 1.12), ('mind', 1.55), ('grafts', 1.15), ('trunk', 1.12)):
    trunk = name == 'trunk'; pic = 'trunk' if trunk else f'menu-{name}'; im = Image.open(os.path.join(src, pic.replace('-', '_') + '.png')).convert('RGB')
    if trunk: im = im.resize((936, 1200), Image.LANCZOS)
    k = im.width / 390; a = np.asarray(im).astype(np.float32) * bright
    y, x = np.mgrid[0:im.height, 0:im.width] / k
    if trunk: bowls = [(*q, 34, 34) for q in re.findall(rf'\[({num}), ({num})\]', re.search(r'const KNOT = \{(.*?)\}', app).group(1))]
    else: bowls = re.findall(rf'\[({num}), ({num}), ({num}), ({num})\]', re.search(name + r':\{h:\d+, p:\{(.*?)\}\}', app, re.S).group(1))
    for q in bowls:
        cx, cy, rx, ry = map(float, q); d = np.hypot((x - cx) / rx, (y - cy) / ry); m = np.clip((1.0 - d) / .16, 0, 1)[..., None]
        a = a * (1 - m) + (a * .22 + np.array([5, 3, 1])) * m
    out = os.path.join(root, 'css', 'art', pic + '.webp'); Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(out, quality=78, method=6); print(name, im.size, os.path.getsize(out))
