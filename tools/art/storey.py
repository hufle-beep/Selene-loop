# The Grafts page from the Long Current on: the tree has grown a second storey of five bowls, one for each section of Act II. python3 -I tools/art/storey.py <menu_grafts.png> [bough|crown] [out.webp]. Needs Pillow, numpy and scipy.
# bough: thirteen bowls. crown: from orbit on, a fourteenth at the very top, with leaves and a warmer rim. Nothing is painted anew: bowls and twigs are taken from the painting of the eight, as 0.50.0 did for the ninth.
# Places are in units of a picture 390 wide, counted from the top of the painting of the eight, so the new ones lie above 0. SPOT.bough and SPOT.crown in js/app.js hold the same ones.
import sys, os, re, numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import map_coordinates
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); src = sys.argv[1]; kind = sys.argv[2] if len(sys.argv) > 2 else 'bough'
out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(root, 'css', 'art', f'menu-{kind}.webp')
K = 832 / 390; UP = {'bough':146, 'crown':196}[kind]; E = round(UP * K)
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32); H, W = a.shape[:2]
top = a[:72]; fill = np.concatenate([top[::-1] if i % 2 == 0 else top for i in range(E // 72 + 1)][::-1])[-E:]; p = np.concatenate([fill, a])
yy, xx = np.mgrid[0:p.shape[0], 0:W].astype(np.float32); at = lambda x, y: (x * K, y * K + E)
def lay(col, m): global p; p = p * (1 - m[..., None]) + col * m[..., None]
def take(x, y): return np.stack([map_coordinates(a[..., c], [y, x], order=1, mode='nearest') for c in range(3)], -1)
def shade(m, blur, k): lay(np.zeros(3), np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur))) / 255 * k)
def spline(P, n=60):
    P = np.array(P, float); P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); o = []
    for i in range(1, len(P) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; b0, b, c, d = P[i - 1:i + 3]; o.append(.5 * (2 * b + (c - b0) * t + (2 * b0 - 5 * b + 4 * c - d) * t ** 2 + (3 * b - b0 - 3 * c + d) * t ** 3))
    C = np.vstack(o + [P[-2:-1]]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(C, axis=0).T))]; u = np.linspace(0, L[-1], 260); return np.stack([np.interp(u, L, C[:, i]) for i in (0, 1)], 1)
def normal(C): d = np.gradient(C, axis=0); d /= np.hypot(*d.T)[:, None]; return np.stack([-d[:, 1], d[:, 0]], 1)
FROM = spline([(330, 497), (300, 455), (283, 415), (276, 382), (279, 352), (270, 330)]); FN = normal(FROM); FR = np.linspace(17, 11, 260)   # the branch the wood is taken from, and its half width
def twig(P, r0, r1, flip=False):
    C = spline([at(*q) for q in P]); N = normal(C); R = np.linspace(r0, r1, 260); x0, y0 = np.maximum(C.min(0) - 30, 0); x1, y1 = C.max(0) + 30
    s = np.s_[int(y0):int(y1), int(x0):int(x1)]; X, Y = xx[s], yy[s]; d = (X[..., None] - C[:, 0]) ** 2 + (Y[..., None] - C[:, 1]) ** 2; i = d.argmin(-1)
    q = ((X - C[i, 0]) * N[i, 0] + (Y - C[i, 1]) * N[i, 1]) / R[i]; far = np.sqrt(d.min(-1)) / R[i]; k = -1 if flip else 1
    col = take(FROM[i, 0] + FN[i, 0] * q * k * FR[i] * .92, FROM[i, 1] + FN[i, 1] * q * k * FR[i] * .92); m = np.zeros(p.shape[:2], np.float32); m[s] = np.clip((1.02 - far) * R[i] / 1.6, 0, 1)
    shade(m, 7, .45); big = np.zeros_like(p); big[s] = col; lay(big, m)
def both(P, r0, r1): twig(P, r0, r1); twig([(391 - x, y) for x, y in P], r0, r1, True)
def leaf(cx, cy, rx, ry, dx, dy, mirror, size):
    dx, dy = at(dx, dy); x, y = (xx - dx) / size, (yy - dy) / size; x = -x if mirror else x; c = take(cx + x, cy + y); lay(c, np.clip((c.max(-1) - 34) / 22, 0, 1) * np.clip((1 - np.hypot(x / rx, y / ry)) / .12, 0, 1))
# where each bowl of the painting is: centre, half size, and its crest above
BOWL = {'pulse':(419, 322, 81.5, 108), 'ring':(157.5, 199, 79, 102), 'keep':(667.5, 200, 79, 102), 'study':(124, 437, 79, 105), 'warm':(698.5, 437, 80, 105)}
def bowl(of, cx, cy, size=1, mirror=False, warm=False):
    bx, by, rx, ry = BOWL[of]; cx, cy = at(cx, cy); dx, dy = (xx - cx) / size, (yy - cy) / size; dx = -dx if mirror else dx; c = take(bx + dx, by + dy); d = np.hypot(dx / rx, dy / ry)
    m = np.clip((1 - d) / .03, 0, 1); crest = np.clip((1 - np.hypot(dx / 21, (dy + ry - 17) / 17)) / .1, 0, 1); v = dy + ry; tip = np.clip((6.5 - np.abs(dx) - np.clip(-v, 0, 14) * .35) / 2, 0, 1) * (v > -21) * (v < 3) * np.clip((c.max(-1) - 26) / 16, 0, 1)
    m = np.maximum(np.maximum(m, crest), tip); shade(m, 9, .5); c = c * (1 + np.clip((d - .72) / .1, 0, 1)[..., None] * np.array([.42, .3, .05])) if warm else c; lay(c, m)
NEW = {'mdead':(66, -12), 'mfire':(325, -12), 'mgrow':(131, -48), 'mtend':(260, -48), 'msap':(195.5, 45)}; TOP = (195.5, -130)
both([(134, 176), (129, 145), (127, 105), (125, 68), (127, 34), (130, 0)], 9, 6)              # the stem on each side, up to the second bowl
both([(126, 78), (114, 58), (100, 46), (86, 34), (76, 22)], 6.5, 4.5)                          # out to the first
both([(126, 62), (138, 48), (150, 44), (168, 46)], 5.5, 4)                                     # in to the one in the middle
if kind == 'crown': both([(128, 40), (144, 22), (160, 0), (169, -30), (172, -58), (182, -92)], 6, 4.5)
for s in (0, 1): leaf(306, 700, 46, 40, 105 if s == 0 else 286, 74, s == 1, .62)
if kind == 'crown':
    for s in (1, -1): leaf(306, 700, 46, 40, TOP[0] - s * 50, TOP[1] + 26, s < 0, .85); leaf(306, 700, 46, 40, TOP[0] - s * 49, TOP[1] - 14, s < 0, .66)
bowl('keep', *NEW['mdead'], mirror=True); bowl('ring', *NEW['mfire'], mirror=True); bowl('study', *NEW['mgrow']); bowl('warm', *NEW['mtend']); bowl('pulse', *NEW['msap'], mirror=True, size=.96)
if kind == 'crown': bowl('pulse', *TOP, size=1.1, warm=True)
p *= 1.15; X, Y = xx / K, yy / K - UP; app = open(os.path.join(root, 'js', 'app.js'), encoding='utf-8').read(); num = r'[\d.]+'   # light and dark bowls, as menus.py does it for the eight
bowls = [tuple(map(float, q)) for q in re.findall(rf'\[({num}), ({num}), ({num}), ({num})\]', re.search(r'  grafts:\{h:\d+, p:\{(.*?)\}\}', app, re.S).group(1))] + [(x, y, 31, 38) for x, y in NEW.values()] + ([(*TOP, 34, 42)] if kind == 'crown' else [])
for bx, by, rx, ry in bowls:
    w = np.clip((1 - np.hypot((X - bx) / rx, (Y - by) / ry)) / .16, 0, 1)[..., None]; p = p * (1 - w) + (p * .22 + np.array([5, 3, 1])) * w
Image.fromarray(np.clip(p, 0, 255).astype(np.uint8)).save(out, quality=78, method=6); print(kind, p.shape[1], p.shape[0], 'h', round(p.shape[0] / K, 1), os.path.getsize(out))
