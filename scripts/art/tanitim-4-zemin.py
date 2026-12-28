"""Tanıtım sayfasının masal zemini, 1. adım: proje sahibinin görselinden (docs/reference/tanitim-referans-4.png) yazı, düğme, video ve kartlar silinir.
python scripts/art/tanitim-4-zemin.py <çıktı.png>  → sonra Real-ESRGAN (anime_6B, BSD-3) ile 4 kat netleştirilir → docs/reference/tanitim-referans-4-zemin-4x.webp → tanitim-4-kirp.py"""
import sys, cv2, numpy as np
from PIL import Image
im = np.asarray(Image.open('docs/reference/tanitim-referans-4.png').convert('RGB')).copy(); H, W = im.shape[:2]
alan = np.zeros((H, W), 'uint8')
def kutu(x0, y0, x1, y1, r=30): # yuvarlak köşeli bölge
    k = np.zeros((H, W), 'uint8'); cv2.rectangle(k, (x0 + r, y0), (x1 - r, y1), 1, -1); cv2.rectangle(k, (x0, y0 + r), (x1, y1 - r), 1, -1)
    for a in (x0 + r, x1 - r):
        for b in (y0 + r, y1 - r): cv2.circle(k, (a, b), r, 1, -1)
    alan[k > 0] = 1
kutu(4, -40, 1126, 90, 34)            # üst menü ve gölgesi
kutu(74, 142, 266, 196, 26)           # sınıf etiketi
kutu(74, 200, 346, 574, 14)           # başlık ve açıklama
kutu(72, 580, 312, 674, 36)           # düğme
kutu(335, 204, 992, 606, 40)          # video çerçevesi ve gölgesi
kutu(346, 682, 790, 730, 12); kutu(308, 728, 824, 764, 12) # başlık
for x0, x1 in ((70, 564), (566, 1062)):
    for y0, y1 in ((768, 922), (914, 1074)): kutu(x0, y0, x1, y1, 40)
kutu(356, 1106, 772, 1150, 12); kutu(422, 1148, 706, 1178, 10)
kutu(106, 1180, 1024, 1291, 50); kutu(230, 1200, 960, 1306, 40)
def doldur(a, m):
    """bölgeyi kenarındaki renklerden yumuşakça doldurur (Laplace; kabadan inceye)"""
    a = a.astype('float32'); kat = [(a, m)]
    while min(kat[-1][0].shape[:2]) > 12:
        x, k = kat[-1]; h, w = x.shape[:2]; b = (1 - k).astype('float32'); s = (max(1, w // 2), max(1, h // 2))
        bb = cv2.resize(b, s, interpolation=cv2.INTER_AREA); xx = cv2.resize(x * b[..., None], s, interpolation=cv2.INTER_AREA)
        kat.append((np.where(bb[..., None] > 1e-3, xx / np.maximum(bb[..., None], 1e-3), 0), (bb < 1e-3).astype('uint8')))
    y = kat[-1][0]; y[kat[-1][1] > 0] = y[kat[-1][1] == 0].mean(0)
    for x, k in reversed(kat[:-1]):
        y = cv2.resize(y, (x.shape[1], x.shape[0]), interpolation=cv2.INTER_CUBIC); q = k[..., None] > 0; y = np.where(q, y, x)
        for _ in range(120): y = np.where(q, cv2.blur(y, (3, 3)), x)
    return y
# video arkası: sağdaki tepe ve şato dibi içeri akmasın, gökyüzü pusuyla dolsun; kenarda yumuşak geçiş
kaynak = alan.copy(); kaynak[150:770, 740:] = 1
y = doldur(im, alan); pus = doldur(im, kaynak)
uz = cv2.distanceTransform((alan * 255).astype('uint8'), cv2.DIST_L2, 5); g = np.clip(uz / 34, 0, 1); g = g * g * (3 - 2 * g)
q = np.zeros((H, W), 'float32'); q[190:612, 700:1000] = 1; q = cv2.GaussianBlur(q, (0, 0), 8) * g; y = y * (1 - q[..., None]) + pus * q[..., None]
rng = np.random.default_rng(4)
# menünün altı: ağacın kendi yaprak öbeği çoğaltılarak doldurulur
ob = im[86:150, 240:350]; hsv = cv2.cvtColor(ob, cv2.COLOR_RGB2HSV); m = ((hsv[..., 0] < 26) & (hsv[..., 0] > 8) & (hsv[..., 1] > 150)).astype('uint8'); m[:4] = 0
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), 'uint8')).astype('float32')
gok = alan.copy(); gok[:150, :560] = 1; y[:92, 470:] = doldur(im, gok)[:92, 470:]
for t in np.linspace(0, 1, 190):
    cx, cy = rng.uniform(-20, 470), 78 - 100 * (1 - t) * rng.uniform(0.3, 1); cy -= max(0, cx - 330) * 0.10
    M = cv2.getRotationMatrix2D((55, 32), rng.uniform(-60, 60), rng.uniform(0.8, 1.15)); M[:, 2] += (cx - 55, cy - 32)
    w = cv2.GaussianBlur(cv2.warpAffine(m, M, (W, 160)), (0, 0), 0.7)[..., None]; r = cv2.warpAffine(ob, M, (W, 160), borderMode=cv2.BORDER_REPLICATE).astype('float32') * rng.uniform(0.86, 1.05)
    y[:160] = y[:160] * (1 - w) + r * w
y += (rng.normal(0, 0.8, (H, W, 1)) * alan[..., None]).astype('float32')
Image.fromarray(np.clip(y, 0, 255).astype('uint8')).save(sys.argv[1])
