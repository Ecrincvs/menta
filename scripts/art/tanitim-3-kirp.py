"""Tanıtım sayfasının üst kısmı: proje sahibinin görseli (docs/reference/tanitim-referans-3.png), yerelde Real-ESRGAN (anime_6B, BSD-3) ile 4 kat
netleştirilmiş hâlinden (tanitim-referans-3-4x.webp) kesilir. Çalıştır: python scripts/art/tanitim-3-kirp.py → public/assets/art/tanitim/ust-*.webp"""
import cv2, numpy as np
from PIL import Image
K = 'public/assets/art/tanitim/ust-'
im = np.asarray(Image.open('docs/reference/tanitim-referans-3-4x.webp').convert('RGB'))

def kose_doldur(a, r, pay=8):
    """yuvarlak köşelerin dışını içeriyle doldurur (yuvarlaklığı CSS verir)"""
    h, w = a.shape[:2]; yy, xx = np.mgrid[:h, :w]
    dx = np.maximum(np.maximum(r - xx, xx - (w - 1 - r)), 0); dy = np.maximum(np.maximum(r - yy, yy - (h - 1 - r)), 0)
    return cv2.inpaint(a, (((dx > 0) & (dy > 0) & (np.hypot(dx, dy) > r - pay)) * 255).astype('uint8'), 5, cv2.INPAINT_TELEA)
def kaydet(a, ad): Image.fromarray(a).save(f'{K}{ad}.webp', quality=90, method=6)
# videonun kapağı buradan değil, filmin 1,5. saniyesinden alınır (proje sahibi 2026-12-28): ffmpeg -ss 1.5 -i public/assets/video/tanitim.mp4 -frames:v 1 …
for ad, (x0, y0, x1, y1) in {'ders': (197, 1430, 510, 1669), 'oyun': (1227, 1429, 1560, 1671), 'plan': (196, 1787, 510, 2029), 'test': (1227, 1786, 1560, 2032)}.items():
    kaydet(kose_doldur(im[y0:y1, x0:x1].copy(), 86, 6), ad)

def cicek(x0, x1, ad, sol):
    """alt köşedeki çiçekli tepe: zemini saydam"""
    y0, y1 = 2466, 2722; a = im[y0:y1, x0:x1].copy(); h, w = a.shape[:2]
    hsv = cv2.cvtColor(a, cv2.COLOR_RGB2HSV); yesil = (hsv[..., 0] > 18) & (hsv[..., 0] < 75) & (hsv[..., 1] > 110)
    m = np.full((h, w), cv2.GC_PR_BGD, 'uint8'); m[yesil] = cv2.GC_FGD
    dolu = cv2.morphologyEx(yesil.astype('uint8'), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))); m[(dolu > 0) & ~yesil] = cv2.GC_PR_FGD
    for cx, cy, r in ((98, 2602, 58), (232, 2626, 54), (373, 2677, 20)) if sol else ((2050, 2627, 56), (2190, 2621, 53)):
        yy, xx = np.mgrid[:h, :w]; d = np.hypot(xx + x0 - cx, yy + y0 - cy); m[(d < r) & (m != 1)] = cv2.GC_PR_FGD; m[d < r * 0.55] = cv2.GC_FGD
    m[:4] = cv2.GC_BGD; cv2.grabCut(a, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    f = ((m == 1) | (m == 3)).astype('uint8'); n, et, st, _ = cv2.connectedComponentsWithStats(f); f = np.isin(et, [i for i in range(1, n) if st[i, 4] > 250]).astype('uint8')
    f = cv2.morphologyEx(f, cv2.MORPH_CLOSE, np.ones((7, 7), 'uint8')); cv2.drawContours(f, cv2.findContours(f, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], -1, 1, -1)
    # çerçevenin yuvarlak alt köşesi yeşille doldurulur
    yy, xx = np.mgrid[:h, :w]; q = 84; kx = q - xx if sol else xx - (w - 1 - q); ky = yy - (h - 1 - q); k = (kx > 0) & (ky > 0) & (np.hypot(kx, ky) > q - 12)
    k |= (xx < 5) if sol else (xx > w - 6)
    alt = f.copy(); alt[k & (yy > (150 if sol else 110))] = 1; a = cv2.inpaint(a, ((k & (alt > 0)) * 255).astype('uint8'), 5, cv2.INPAINT_TELEA)
    al = cv2.GaussianBlur(cv2.erode(alt, np.ones((3, 3), 'uint8'), borderValue=1).astype('float32'), (0, 0), 1.0); al[-3:] = al[-6]
    Image.fromarray(np.dstack([a, (al * 255).astype('uint8')]), 'RGBA').save(f'{K}{ad}.webp', quality=90, method=6)
cicek(0, 548, 'cicek-sol', True); cicek(1690, 2288, 'cicek-sag', False)
