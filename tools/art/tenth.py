# The Roots page once Selene has reached orbit: a tenth bowl hangs below the nine. python3 -I tools/art/tenth.py <menu_roots.png> [single|cradled] [out.webp]. Needs Pillow, numpy and scipy.
# Nothing is painted anew: it takes the painting of the nine, gives it room below, copies the bowl of the Draught root down and bends the middle root to carry it.
# DOWN is how much taller the picture is, in units of a picture 390 wide: SPOT.taproot in js/app.js is as much taller, and every other place stays where it is.
import sys, os, re, numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import map_coordinates, gaussian_filter
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); src = sys.argv[1]; kind = sys.argv[2] if len(sys.argv) > 2 else 'cradled'
out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(root, 'css', 'art', 'menu-taproot.webp')
K = 832 / 390; DOWN = 100; E = round(DOWN * K); BIG = 1.14 if kind == 'cradled' else 1.0; BX, BY = 420.0, 548.0; CX, CY = 418.0, 832 + 104 * BIG
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32); H, W = a.shape[:2]
# room below: the last rows, smoothed, with the grain of the painting
low = gaussian_filter(np.concatenate([a[856:]] * 2)[None, :24].mean(1), (0, 40, 0)); r = np.random.default_rng(3); p = np.concatenate([a, np.repeat(low, E, 0) + gaussian_filter(r.normal(0, 3, (E, W)), .8)[..., None]])
w = np.clip((np.arange(H) - 846) / 30, 0, 1)[:, None, None]; p[:H] = p[:H] * (1 - w) + low * w
yy, xx = np.mgrid[0:p.shape[0], 0:W].astype(np.float32)
def lay(col, m): global p; p = p * (1 - m[..., None]) + col * m[..., None]
def take(x, y): return np.stack([map_coordinates(a[..., c], [y, x], order=1, mode='nearest') for c in range(3)], -1)
def soft(m, s): return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s))) / 255
def spline(P, n=60):
    P = np.array(P, float); P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); o = []
    for i in range(1, len(P) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; b0, b, c, d = P[i - 1:i + 3]; o.append(.5 * (2 * b + (c - b0) * t + (2 * b0 - 5 * b + 4 * c - d) * t ** 2 + (3 * b - b0 - 3 * c + d) * t ** 3))
    C = np.vstack(o + [P[-2:-1]]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(C, axis=0).T))]; u = np.linspace(0, L[-1], 260); return np.stack([np.interp(u, L, C[:, i]) for i in (0, 1)], 1)
def normal(C): d = np.gradient(C, axis=0); d /= np.hypot(*d.T)[:, None]; return np.stack([-d[:, 1], d[:, 0]], 1)
# the root the wood is taken from, and half its width along it
FROM = spline([(432, 200), (414, 245), (401, 290), (405, 335), (424, 380), (428, 408)]); FN = normal(FROM); FR = np.linspace(13, 11, 260)
def twig(P, r0, r1, flip=False):
    C = spline(P); N = normal(C); R = np.linspace(r0, r1, 260); x0, y0 = np.maximum(C.min(0) - 30, 0); x1, y1 = C.max(0) + 30
    s = np.s_[int(y0):int(y1), int(x0):int(x1)]; X, Y = xx[s], yy[s]; d = (X[..., None] - C[:, 0]) ** 2 + (Y[..., None] - C[:, 1]) ** 2; i = d.argmin(-1)
    q = ((X - C[i, 0]) * N[i, 0] + (Y - C[i, 1]) * N[i, 1]) / R[i]; far = np.sqrt(d.min(-1)) / R[i]; k = -1 if flip else 1
    col = take(FROM[i, 0] + FN[i, 0] * q * k * FR[i] * .92, FROM[i, 1] + FN[i, 1] * q * k * FR[i] * .92); m = np.zeros(p.shape[:2], np.float32); m[s] = np.clip((1.02 - far) * R[i] / 1.6, 0, 1)
    lay(np.zeros(3), soft(m, 7) * .5); big = np.zeros_like(p); big[s] = col; lay(big, m)
def oval(x, y, cx, cy, rx, ry, tilt=0):
    c, s = np.cos(tilt), np.sin(tilt); return np.hypot(((x - cx) * c + (y - cy) * s) / rx, ((y - cy) * c - (x - cx) * s) / ry)
# what lies in front of the new roots: the bowls they come out from behind
front = np.maximum.reduce([np.clip((1 - oval(xx, yy, *b)) / .03, 0, 1) for b in [(420, 546, 77, 92, -.12), (301, 705, 78, 94, -.12), (536, 712, 79, 95, .1)]]); was = p.copy()
if kind == 'cradled':
    L = [(252, 742), (238, 800), (246, 862), (280, 905), (306, 950), (322, 1006), (372, 1052)]; twig(L, 12, 5); twig([(836 - x, y) for x, y in L], 12, 5, True)
twig([(414, 610), (409, 668), (424, 722), (425, 775), (418, 838)], 12.5, 12)
lay(was, front)
# the bowl itself, with its collar
x, y = (xx - CX) / BIG + BX, (yy - CY) / BIG + BY; c = take(x, y); m = np.clip((1 - oval(x, y, 420, 546, 77.5, 92.5, -.12)) / .03, 0, 1); f = np.clip((1 - np.maximum(np.abs(x - 418) / 35, np.abs(y - 449) / 14)) / .12, 0, 1) * np.clip((c.max(-1) - 44) / 16, 0, 1)
m = np.maximum(m, f); lay(np.zeros(3), soft(m, 9) * .55)
if kind == 'cradled': rim = np.clip((oval(x, y, 420, 546, 77.5, 92.5, -.12) - .76) / .1, 0, 1)[..., None]; c = c * (1 + rim * np.array([.3, .22, .06]))
lay(c, m)
# light and dark bowls, as menus.py does it for the nine
p *= 1.12; X, Y = xx / K, yy / K; app = open(os.path.join(root, 'js', 'app.js'), encoding='utf-8').read(); num = r'[\d.]+'
bowls = [tuple(map(float, q)) for q in re.findall(rf'\[({num}), ({num}), ({num}), ({num})\]', re.search(r'  roots:\{h:\d+, p:\{(.*?)\}\}', app, re.S).group(1))] + [(195.5 + (CX - 418) / K, 252 + (CY - 548) / K, 30 * BIG, 35 * BIG)]
for bx, by, rx, ry in bowls:
    d = np.hypot((X - bx) / rx, (Y - by) / ry); w = np.clip((1 - d) / .16, 0, 1)[..., None]; p = p * (1 - w) + (p * .22 + np.array([5, 3, 1])) * w
Image.fromarray(np.clip(p, 0, 255).astype(np.uint8)).save(out, quality=78, method=6); print(kind, p.shape[1], p.shape[0], 'h', round(p.shape[0] / K, 1), 'bowl', [round(v, 1) for v in bowls[-1]], os.path.getsize(out))
