"""Gizemli kutu deneyi: sınıf temizlenir; kutu, tilki, duyu ve nesne resimleri kesilir.
Kullanım: python scripts/art/lab-06-gizemli-kutu.py [önizleme klasörü]   Koordinatlar 1359x594 görünüme göredir."""
import cv2, numpy as np, sys
from lab_ortak import *
K = Kesim('docs/reference/lab-06-gizemli-kutu.png', 'public/assets/art/lab/06/', 6); ham = K.ham; H, W = ham.shape[:2]
Z = lambda *l: np.array([(400 + x / 2.5, 80 + y / 2.5) for x, y in l])
# --- kutu
pol = Z((361, 341), (690, 248), (1031, 322), (1033, 330), (1032, 402), (1020, 409), (1020, 728), (712, 861), (377, 752), (376, 420), (362, 412))
b = keskin(buyut(ham[176:430, 540:818].astype(np.float32), 3)); m = np.zeros(b.shape[:2], np.uint8); cv2.fillPoly(m, [np.round((pol - (540, 176)) * 3 * 8).astype(int)], 255, cv2.LINE_AA, 3); K.webp('kutu', b, m); print('kutu', b.shape)
once = K.im.copy(); K.satir(539, 178, 816, 430, 4); al = np.zeros((H, W), np.uint8); cv2.fillPoly(al, [np.round(pol).astype(int)], 1); al = cv2.dilate(al, np.ones((7, 7), np.uint8))[..., None]; K.im = np.where(al > 0, K.im, once)
# --- ses dalgaları, oklar, yazılar
m = np.zeros((H, W), np.uint8)
for a, u, c, d in ((408, 272, 433, 320), (502, 272, 527, 320), (817, 276, 838, 318)): m[u:d, a:c] = 255
cv2.polylines(m, [np.array([(306, 470), (309, 455), (318, 438), (334, 420), (355, 405), (378, 394), (400, 386), (430, 376)])], False, 255, 11); m[354:374, 488:546] = 255
K.sil(m, 3); K.satir(488, 434, 880, 460)
raf = np.zeros((H, W), np.uint8); cv2.fillPoly(raf, [np.array([(554, 151), (621, 151), (621, 194), (548, 214), (548, 196)])], 255); al = cv2.GaussianBlur(raf, (0, 0), .7)[..., None] / 255.; r = np.zeros_like(K.im); r[:] = (np.array((178, 212, 236.)) - np.linspace(0, 26, 70)[:, None] * 1.)[np.clip(np.arange(H) - 150, 0, 69)][:, None]
for i, (x, g, y0, c) in enumerate(((560, 9, 160, (150, 178, 120)), (570, 8, 163, (128, 160, 214)), (579, 10, 158, (190, 176, 128)), (590, 8, 164, (150, 196, 232)))): cv2.rectangle(r, (x, y0), (x + g, 189), c, -1); cv2.rectangle(r, (x, y0), (x + g, 189), (104, 132, 158), 1, cv2.LINE_AA)
r[189:194] = (138, 180, 212); r[189] = r[194] = (98, 132, 162); K.im = K.im * (1 - al) + r * al
# --- alttaki kartlar: masa önü aralıklardan, bacaklar aşağıdan uzatılır
ar = [246, 348, 432, 516, 600, 684, 768, 852, 936, 1020, 1100]; kol = np.array([np.median(ham[466:594, x - 2:x + 2], axis=1) for x in ar]).astype(np.float32); kol[0] = kol[1]; kol[-1, :62] = kol[-2, :62]
for x in range(259, 1101): i = min(np.searchsorted(ar, x, 'right') - 1, 9); t = (x - ar[i]) / (ar[i + 1] - ar[i]); K.im[466:584, x] = (kol[i] * (1 - t) + kol[i + 1] * t)[:118] + K.rng.normal(0, 1, (118, 1))
K.im[466:584, 243:259] = np.median(ham[466:584, 234:242].astype(np.float32), axis=1)[:, None]
bac = [(286, 340), (381, 415), (951, 987), (1028, 1080)]
for a, c in bac: K.im[530:585, a:c] = np.median(ham[584:591, a:c].astype(np.float32), axis=0)[None]
# --- yan panel ve balon: duvar, tahta ve zemin sağa sürer
for y in range(124, 236): K.im[y, 996:1062] = K.im[122, 996:1062]
duv = np.median(K.im[80:124, 1036:1056].reshape(-1, 3), axis=0); zem = np.median(ham[380:396, 1044:1058].reshape(-1, 3), axis=0).astype(np.float32); sut = np.zeros((H, 3), np.float32); sut[:] = duv; o = np.median(ham[262:374, 1018:1026].astype(np.float32), axis=1); sut[262:374] = o; sut[374:] = zem
sut[:374] = cv2.GaussianBlur(sut[:374, None], (1, 9), 0)[:, 0]; K.im[40:584, 1062:1345] = sut[40:584, None] + K.rng.normal(0, 1, (544, 283, 1)); K.im[255:374, 1026:1062] = sut[255:374, None]
ken = cv2.GaussianBlur(np.median(K.im[80:255, 1052:1060], axis=1)[:, None], (1, 25), 0); K.im[80:255, 1062:1262] += (ken - sut[80:255, None]) * np.linspace(1, 0, 200)[None, :, None] ** 1.5
kap = K.im.copy(); T = np.median(ham[430:450, 1000:1050].reshape(-1, 3), axis=0); cv2.fillPoly(kap, [np.array([(1050, 414), (1061, 422), (1112, 466), (1050, 466)])], tuple(map(float, T)), cv2.LINE_AA); cv2.line(kap, (1059, 420), (1112, 466), (52, 88, 128), 2, cv2.LINE_AA); K.im[400:467, 1061:1115] = kap[400:467, 1061:1115]
K.im[466:530, 1062:1108] = np.median(K.im[466:530, 1050:1060], axis=1)[:, None]; K.im[466:530, 1107:1109] = (52, 88, 128)
# --- aşama çubuğu
K.satir(474, 14, 892, 58, 3)
son = cv2.medianBlur(np.clip(K.im[586:590], 0, 255).astype(np.uint8), 3).mean(0)[None].astype(np.float32); duz = np.stack([cv2.medianBlur(np.clip(son[..., c], 0, 255).astype(np.uint8).repeat(3, 0), 3)[1] for c in range(3)], -1).astype(np.float32); bl = duz.copy()
for x in range(W): bl[x] = np.median(duz[max(0, x - 45):x + 46], axis=0)
for a, c in bac: bl[a:c] = son[0, a:c]
alt = np.concatenate([K.im[:592], np.broadcast_to(bl, (64, W, 3)) + K.rng.normal(0, 1, (64, W, 1))]); K.webp('sinif', keskin(buyut(alt, 2))[:, 8:], q=87)
for ad, *r in (('goz', 474, 190, 516, 220), ('kulak', 454, 269, 482, 305), ('burun', 441, 351, 475, 386), ('dil', 869, 272, 910, 304), ('el', 881, 349, 916, 387), ('zil', 267, 483, 321, 542), ('cicek', 368, 493, 409, 551), ('elma', 448, 494, 498, 550), ('ayi', 533, 493, 580, 551), ('limon', 610, 496, 668, 551), ('duduk', 695, 500, 751, 545), ('anahtar', 782, 496, 833, 548), ('portakal', 868, 494, 916, 551), ('tas', 950, 496, 1001, 536)): K.nesne(ad, *r)
K.tilki(1180, 126, 1332, 304)
if len(sys.argv) > 1: K.pano(sys.argv[1] + '/d6.png', ['sinif'], ['kutu', 'tilki', 'goz', 'kulak', 'burun', 'dil', 'el', 'zil', 'cicek', 'elma', 'ayi', 'limon', 'duduk', 'anahtar', 'portakal', 'tas'])
