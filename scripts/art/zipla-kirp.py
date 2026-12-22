"""Zıpla Geç sahnesi: proje sahibinin tasarımından (docs/reference/zipla-referans.png) kaşif, kutu ve tabela silinmiş manzara
ile yan yana dizilebilen köprü parçası kesilir. Kutu, tabela ve kaşif uygulamada ayrıca çizilir.
Çalıştır: python scripts/art/zipla-kirp.py"""
import os
import cv2
import numpy as np

K = os.path.join(os.path.dirname(__file__), '..', '..')
OUT = os.path.join(K, 'public', 'assets', 'art', 'zipla')
os.makedirs(OUT, exist_ok=True)
im = cv2.imread(os.path.join(K, 'docs', 'reference', 'zipla-referans.png')).astype(np.float32)
H, W = im.shape[:2]
KOPRU = 407  # köprünün üst kenarı


def kol(x, y0, y1):
    """x çevresindeki 8 sütunun satır ortalaması, dikeyde yumuşatılmış"""
    return cv2.GaussianBlur(im[y0:y1, x - 4:x + 4].mean(1, keepdims=True), (1, 7), 0).reshape(-1, 1, 3)


def doldur(x0, x1, y0, y1, sol, sag):
    """[x0,x1) aralığını sol ve sağ sütunun renkleri arasında geçişle doldur"""
    t = ((np.arange(x0, x1) - sol) / (sag - sol))[None, :, None]
    im[y0:y1, x0:x1] = kol(sol, y0, y1) * (1 - t) + kol(sag, y0, y1) * t


kopru = im[KOPRU:H].copy()
im[:, :6] = im[:, 6:7]
im[:, -6:] = im[:, -7:-6]
im[:22] = im[22:24, 200:800].mean((0, 1))  # üst çerçeve çizgisi
im[8:66, :172] = kol(180, 8, 66)  # "Kalan kutu"
doldur(414, 712, 20, 156, 240, 720)  # tabela
doldur(530, 582, 150, 345, 524, 588)  # kesik çizgi
# kutunun ve kaşifin arkası: gökyüzü + çayırın sırtı yeniden çizilir
gok = kol(486, 330, 362)
for x in range(498, 620):
    sirt = np.interp(x, [498, 505, 596, 620], [391, 390, 369, 363.5])
    for y in range(338, KOPRU):
        cayir = im[min(KOPRU - 2, int(round(y - sirt + 363))) if y > sirt else 366, 622:628].mean(0)
        g = gok[min(y - 330, 31), 0] if y < 362 else gok[31, 0]
        a = np.clip(y - sirt + 0.5, 0, 1)
        im[y, x] = g * (1 - a) + cayir * a
for y in range(278, KOPRU):
    sol, sag = im[y, 124:130].mean(0), im[y, 224:230].mean(0)
    for x in range(130, 224):
        t = (x - 130) / 94
        sirt = 349 - 3 * np.sin(np.pi * t)
        a = np.clip(y - sirt + 0.5, 0, 1)
        g = im[min(y, 340), 124:130].mean(0) * (1 - t) + im[min(y, 340), 224:230].mean(0) * t
        c = im[max(y, 356), 124:130].mean(0) * (1 - t) + im[max(y, 356), 224:230].mean(0) * t
        im[y, x] = g * (1 - a) + c * a
im8 = np.clip(im, 0, 255).astype(np.uint8)
im8[KOPRU - 1:] = (110, 205, 175)  # köprünün arkası (üstüne hareketli köprü gelir)
plaka = cv2.resize(im8, (W * 2, H * 2), interpolation=cv2.INTER_LANCZOS4)
cv2.imwrite(os.path.join(OUT, 'manzara.webp'), plaka, [cv2.IMWRITE_WEBP_QUALITY, 86])

# köprü: iki direk arası (tekrar eden parça); kenarlar 14 px içinde birbirine karışır
A, B, G = 270, 430, 10
par = kopru[:, A:B].copy()
t = np.linspace(0, 1, G)[None, :, None]
par[:, -G:] = par[:, -G:] * (1 - t) + kopru[:, A - G:A] * t
# köprünün üstünde kalan çayır saydam: üst kenarın koyu çizgisi aranır
gri = par.mean(2)
alfa = np.ones(par.shape[:2], np.float32)
for x in range(par.shape[1]):
    ust = int(np.argmax(np.maximum(0, -np.diff(gri[:8, x]))))
    alfa[:ust, x] = 0
rgba = np.dstack([np.clip(par, 0, 255), alfa * 255]).astype(np.uint8)
rgba = cv2.resize(rgba, None, fx=3, fy=3, interpolation=cv2.INTER_CUBIC)
cv2.imwrite(os.path.join(OUT, 'kopru.webp'), rgba, [cv2.IMWRITE_WEBP_QUALITY, 90])
print('köprü', rgba.shape, 'manzara', plaka.shape)
