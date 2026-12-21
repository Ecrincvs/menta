"""Maddenin hâlleri deneyi: laboratuvar (düğmeler, dökülen su, balon, buhar silinir), buzlu kap, soğuk ısıtıcı yaması ve tilki.
Kullanım: python scripts/art/lab-13-haller.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–866."""
import cv2, numpy as np, sys
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-13-haller.jpg', 'public/assets/art/lab/13/', 13); H, W = K.ham.shape[:2]
n = lambda *v: [int(round(q * k)) for q in v]
def bgr(r, g, b): return np.array((b, g, r), np.float32)
def maske(q, yum=.7): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round(np.array(q, float) * k * 16).astype(int)], 255, cv2.LINE_AA, 4); return cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), yum * k)[..., None]
def elips(x, y, rx, ry): t = np.linspace(0, 2 * np.pi, 90); return np.stack([x + rx * np.cos(t), y + ry * np.sin(t)], 1)
TEMIZ = K.im.copy()
def don(x0, y0, x1, y1, kay, w=8, tuy=0):
    a, u, b, d, s = n(x0, y0, x1, y1, kay); L = np.median(TEMIZ[u:d, s:s + w], axis=1).astype(np.float32)[:, None] + K.rng.normal(0, 1, (d - u, b - a, 1)); t = np.ones(b - a, np.float32)
    if tuy: t = np.clip(np.minimum(np.arange(b - a), np.arange(b - a)[::-1]) / (tuy * k), 0, 1)
    K.im[u:d, a:b] = K.im[u:d, a:b] * (1 - t[None, :, None]) + L * t[None, :, None]
def sat(x0, y0, x1, y1, w=5): a, u, b, d = n(x0, y0, x1, y1); K.satir(a, u, b, d, w)
K.tilki(*n(1345, 314, 1556, 543), f=2)
# --- oda
def kaynak(x0, y0, x1, y1, kay, w=8, tuy=0):   # don gibi, ama temizlenmiş resimden okur
    global TEMIZ
    eski = TEMIZ; TEMIZ = K.im.copy(); don(x0, y0, x1, y1, kay, w, tuy); TEMIZ = eski
def cubuk(im, p, q, g, ic, kenar=(96, 104, 122)):   # termometre çubuğu
    p, q = np.array(p, float), np.array(q, float); y = (q - p) / np.linalg.norm(q - p); d = np.array([-y[1], y[0]])
    for gen, renk in ((g, kenar), (g - 1.3, ic), (g * .3, tuple(min(255, v + 34) for v in ic))):
        m = maske([p - d * gen, q - d * gen, q + y * gen * .8, q + d * gen, p + d * gen], .35); im = im * (1 - m) + bgr(*renk) * m
    return im
sat(538, 100, 1062, 162)                                               # aşama çubuğu
kaynak(896, 277, 1056, 322, 888, 5, 3); kaynak(896, 318, 983, 371, 888, 5, 3)                                  # buhar
a, b = n(1092, 1256); us = np.median(TEMIZ[slice(*n(112, 122)), slice(*n(1094, 1098))], (0, 1)); al = np.median(TEMIZ[slice(*n(240, 262)), slice(*n(1097, 1104))], (0, 1))
u, d = n(96, 306); t = np.clip((np.arange(u, d) / k - 117) / 134, -.2, 1.4)[:, None, None]; duvar = us * (1 - t) + al * t + K.rng.normal(0, 1, (d - u, b - a, 1))
f = np.clip(np.minimum(np.arange(d - u), np.arange(d - u)[::-1]) / 8, 0, 1)[:, None, None]; K.im[u:d, a:b] = K.im[u:d, a:b] * (1 - f) + duvar * f
for x0, y0, x1, y1 in ((1118, 300, 1154, 314), (1172, 300, 1256, 332)):
    a, u, b, d = n(x0, y0, x1, y1); K.im[u:d, a:b] = al + K.rng.normal(0, 1, (d - u, b - a, 1))
sat(612, 306, 838, 452)                                                # dökülen kap, el, oklar
a, u, b, d, v, w = n(1048, 500, 1186, 548, 490, 498); K.im[u:d, a:b] = np.median(K.im[v:w, a:b], axis=0)[None] + K.rng.normal(0, 1, (d - u, b - a, 1))                                           # Su Buharı etiketi (kaynayınca kodla çizilir)
a, u, b, d = n(1022, 520, 1052, 562); ay = int(2 * 979.5 * k); g = TEMIZ[u:d, ay - b:ay - a][:, ::-1]; f = np.clip(np.minimum(np.arange(d - u), np.arange(d - u)[::-1]) / 6, 0, 1)[:, None, None]; K.im[u:d, a:b] = K.im[u:d, a:b] * (1 - f) + g * f   # etiketin ucu: soldaki kenarın aynası
kaynak(4, 693, 1262, 786, 524, 8, 14); kaynak(660, 792, 1212, 866, 630, 8, 14)   # düğmeler
kaynak(1246, 84, 1600, 410, 1236, 5, 0); kaynak(1246, 410, 1600, 548, 1204, 6, 0); kaynak(1250, 548, 1600, 866, 1249, 4, 0)
for x0, y0, x1, y1, v0, v1 in ((62, 492, 212, 530, 531, 538), (776, 492, 888, 530, 531, 540)):   # küçük etiketler (kodla çizilir)
    a, u, b, d, v, w = n(x0, y0, x1, y1, v0, v1); K.im[u:d, a:b] = np.median(K.im[v:w, a:b], axis=0)[None] + K.rng.normal(0, 1, (d - u, b - a, 1))
kaynak(1106, 616, 1254, 654, 1254, 3, 3)
hm = np.zeros((H, W), np.uint8); cv2.fillPoly(hm, [np.round(np.array([(986, 306), (1022, 306), (1011, 321), (999, 338), (997, 346), (986, 346)], float) * k).astype(int)], 255); K.im = cv2.inpaint(np.clip(K.im, 0, 255).astype(np.uint8), hm, 5, cv2.INPAINT_TELEA).astype(np.float32)                                   # hortumun yanında kalan buhar
def parca(ad, x0, y0, x1, y1, im, al=None): a, u, b, d = n(x0, y0, x1, y1); K.webp(ad, keskin(im[u:d, a:b], .25), None if al is None else (al[u:d, a:b] * 255).astype(np.uint8), q=88); print(ad, b - a, d - u)
# --- kaplar: buzlu kap resimden kesilir; altındaki sahneden iki kap da silinir (boş, dolu ve erimiş hâlleri kodla çizilir)
yk = np.zeros((H, W), np.float32); a, u, b, d = n(208, 448, 374, 662); yk[u:d, a:b] = 1; parca('buzlu', 204, 444, 378, 666, K.im, np.clip(cv2.GaussianBlur(yk, (0, 0), 2.2), 0, 1))
sat(206, 447, 377, 664); sat(536, 447, 708, 666)
# --- ısıtıcı kapalı: köz söner, su durulur
sog = K.im.copy(); fl = maske([(931, 513), (1026, 513), (1050, 572), (1048, 586), (1034, 592), (926, 592), (908, 586), (906, 572)], .8); yy = np.clip((np.arange(H)[:, None, None] / k - 513) / 80, 0, 1); suyu = np.broadcast_to(bgr(150, 208, 240) * (1 - yy) + bgr(104, 174, 224) * yy, sog.shape)
sog = sog * (1 - fl) + (suyu * .88 + sog * .12) * fl; yz = maske(elips(979.5, 513, 49, 7), .5); sog = sog * (1 - yz) + bgr(184, 226, 248) * yz; sog = cubuk(sog, (1032, 482), (982, 574), 4, (196, 202, 214))
hsv = cv2.cvtColor(np.clip(sog, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV); tur = (((hsv[..., 0] < 22) | (hsv[..., 0] > 172)) & (hsv[..., 1] > 80)).astype(np.float32); al = maske(elips(979, 586, 94, 29), .3)[..., 0]; a, u, b, d = n(878, 638, 902, 668); al[u:d, a:b] = 1
t3 = cv2.GaussianBlur(cv2.dilate(tur * al, np.ones((5, 5), np.uint8)), (0, 0), 1.2)[..., None]; sog = sog * (1 - t3) + np.repeat(sog.mean(-1, keepdims=True), 3, -1) * .55 * t3
parca('soguk', 866, 474, 1112, 690, sog)
u, d = n(84)[0], n(866)[0]; s = cv2.resize(K.im[u:d], (2200, int((d - u) * 2200 / W)), interpolation=cv2.INTER_AREA); K.webp('lab', keskin(s, .2), q=88); print('lab', s.shape)
if len(sys.argv) > 1:
    from PIL import Image
    t = Image.new('RGB', (1800, 1500), '#ff9ad5'); t.paste(Image.open(K.OUT + 'lab.webp').resize((1800, 880)), (0, 0)); x = 0
    for f in ('buzlu', 'soguk', 'tilki'): i = Image.open(K.OUT + f + '.webp').convert('RGBA'); i = i.resize((i.width * 600 // i.height, 600)); t.paste(i, (x, 890), i); x += i.width + 8
    t.save(sys.argv[1] + '/d13.png')
