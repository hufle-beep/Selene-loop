# The Grafts page once Selene has reached orbit: the tree has grown a ninth bowl. python3 -I tools/art/ninth.py <menu_grafts.png> [plain|crowned] [out.webp]. Needs Pillow, numpy and scipy.
# Nothing is painted anew: it takes the painting of the eight, gives it room above, copies the bowl of Quicker Heartwood to the top and two stretches of the left branch, bent, to carry it.
# UP is how much higher the picture is, in units of a picture 390 wide: SPOT.crown in js/app.js moves every place down by as much.
import sys, os, re, numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import map_coordinates
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); src = sys.argv[1]; kind = sys.argv[2] if len(sys.argv) > 2 else 'plain'
out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(root, 'css', 'art', 'menu-crown.webp')
K = 832 / 390; UP = 78; E = round(UP * K); CX, CY = 417.0, 243.0; BIG = 1.12 if kind == 'crowned' else 1.0
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32); H, W = a.shape[:2]
top = a[:72]; fill = np.concatenate([top[::-1] if i % 2 == 0 else top for i in range(E // 72 + 1)][::-1])[-E:]; p = np.concatenate([fill, a])
yy, xx = np.mgrid[0:p.shape[0], 0:W].astype(np.float32)
def lay(col, m): global p; p = p * (1 - m[..., None]) + col * m[..., None]
def take(x, y): return np.stack([map_coordinates(a[..., c], [y, x], order=1, mode='nearest') for c in range(3)], -1)
def spline(P, n=60):
    P = np.array(P, float); P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); o = []
    for i in range(1, len(P) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; b0, b, c, d = P[i - 1:i + 3]; o.append(.5 * (2 * b + (c - b0) * t + (2 * b0 - 5 * b + 4 * c - d) * t ** 2 + (3 * b - b0 - 3 * c + d) * t ** 3))
    C = np.vstack(o + [P[-2:-1]]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(C, axis=0).T))]; u = np.linspace(0, L[-1], 260); return np.stack([np.interp(u, L, C[:, i]) for i in (0, 1)], 1)
def normal(C): d = np.gradient(C, axis=0); d /= np.hypot(*d.T)[:, None]; return np.stack([-d[:, 1], d[:, 0]], 1)
# the branch the wood is taken from, and its half width along it
FROM = spline([(330, 497), (300, 455), (283, 415), (276, 382), (279, 352), (270, 330)]); FN = normal(FROM); FR = np.linspace(17, 11, 260)
def twig(P, r0, r1, flip=False):
    C = spline(P); N = normal(C); R = np.linspace(r0, r1, 260); x0, y0 = C.min(0) - 30; x1, y1 = C.max(0) + 30
    s = np.s_[int(y0):int(y1), int(x0):int(x1)]; X, Y = xx[s], yy[s]; d = (X[..., None] - C[:, 0]) ** 2 + (Y[..., None] - C[:, 1]) ** 2; i = d.argmin(-1)
    q = ((X - C[i, 0]) * N[i, 0] + (Y - C[i, 1]) * N[i, 1]) / R[i]; far = np.sqrt(d.min(-1)) / R[i]; k = -1 if flip else 1
    col = take(FROM[i, 0] + FN[i, 0] * q * k * FR[i] * .92, FROM[i, 1] + FN[i, 1] * q * k * FR[i] * .92); m = np.zeros(p.shape[:2], np.float32); m[s] = np.clip((1.02 - far) * R[i] / 1.6, 0, 1)
    sh = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(7))) / 255; lay(np.zeros(3), sh * .45); big = np.zeros_like(p); big[s] = col; lay(big, m)
L = [(281, 352 + E), (287, 312 + E), (303, 268 + E), (334, 215 + E), (366, CY + 78)]
twig(L, 8.5, 5.5); twig([(834 - x, y) for x, y in L], 8.5, 5.5, True)
def leaf(cx, cy, rx, ry, dx, dy, mirror, size):   # one of the two leaves beside the lowest bowl
    x, y = (xx - dx) / size, (yy - dy) / size; x = -x if mirror else x; c = take(cx + x, cy + y); lum = c.max(-1); m = np.clip((lum - 34) / 22, 0, 1) * np.clip((1 - np.hypot(x / rx, y / ry)) / .12, 0, 1); lay(c, m)
if kind == 'crowned':
    for s in (1, -1): leaf(306, 700, 46, 40, CX - s * 116, CY + 58, s < 0, .95); leaf(306, 700, 46, 40, CX - s * 112, CY - 34, s < 0, .7)
# the bowl itself
x, y = (xx - CX) / BIG + 418, (yy - CY) / BIG + 322; c = take(x, y)
m = np.clip((1 - np.hypot((x - 419) / 81.5, (y - 322) / 108)) / .03, 0, 1); f = np.clip((1 - np.hypot((x - 419.5) / 21, (y - 231) / 17)) / .1, 0, 1); t = np.clip((9.5 - np.abs(x - 419.5) - np.clip(y - 200, 0, 14) * -.35 - 4) / 2, 0, 1) * (y > 201) * (y < 225) * np.clip((c.max(-1) - 26) / 16, 0, 1)
m = np.maximum(np.maximum(m, f), t); sh = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(9))) / 255; lay(np.zeros(3), sh * .5)
if kind == 'crowned': rim = np.clip((np.hypot((x - 419) / 81.5, (y - 322) / 108) - .72) / .1, 0, 1)[..., None]; c = c * (1 + rim * np.array([.42, .3, .05]))
lay(c, m)
# light and dark bowls, as menus.py does it for the eight
p *= 1.15; X, Y = xx / K, yy / K; app = open(os.path.join(root, 'js', 'app.js'), encoding='utf-8').read(); num = r'[\d.]+'
bowls = [(float(q[0]), float(q[1]) + UP, float(q[2]), float(q[3])) for q in re.findall(rf'\[({num}), ({num}), ({num}), ({num})\]', re.search(r'  grafts:\{h:\d+, p:\{(.*?)\}\}', app, re.S).group(1))] + [(CX / K, CY / K, 31 * BIG, 38 * BIG)]
for bx, by, rx, ry in bowls:
    d = np.hypot((X - bx) / rx, (Y - by) / ry); w = np.clip((1 - d) / .16, 0, 1)[..., None]; p = p * (1 - w) + (p * .22 + np.array([5, 3, 1])) * w
Image.fromarray(np.clip(p, 0, 255).astype(np.uint8)).save(out, quality=78, method=6); print(kind, p.shape[1], p.shape[0], 'h', round(p.shape[0] / K, 1), 'bowl', [round(v, 1) for v in bowls[-1]], os.path.getsize(out))
