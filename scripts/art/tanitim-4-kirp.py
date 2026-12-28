"""Tanıtım sayfasının alttaki çiçekli yolu ve kart resimleri (tasarım: tanitim-referans-4.png). Üstteki manzara buradan değil, proje sahibinin ayrı resminden gelir:
tanitim-zemin-5.png, Real-ESRGAN ile netleştirilip 2 kat boyda public/assets/art/tanitim/manzara.webp olarak kaydedildi.
python scripts/art/tanitim-4-kirp.py → public/assets/art/tanitim/masal-alt.webp + ust-{ders,oyun,plan,test}.webp"""
import cv2, numpy as np
from PIL import Image
K = 'public/assets/art/tanitim/'
b4 = Image.open('docs/reference/tanitim-referans-4-zemin-4x.webp').convert('RGB'); W, H = b4.width // 4, b4.height // 4
im = np.asarray(b4.resize((W * 2, H * 2), Image.LANCZOS)).astype('float32')   # 2 kat; ölçüler referans pikselinde yazılır
kucuk = np.asarray(b4.resize((W, H), Image.LANCZOS)).astype('float32')
yy, xx = np.mgrid[:H * 2, :W * 2].astype('float32') / 2
adim = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
def doldur(a, m):
    kat = [(a.astype('float32'), m)]
    while min(kat[-1][0].shape[:2]) > 12:
        x, k = kat[-1]; h, w = x.shape[:2]; b = (1 - k).astype('float32'); s = (max(1, w // 2), max(1, h // 2))
        bb = cv2.resize(b, s, interpolation=cv2.INTER_AREA); z = cv2.resize(x * b[..., None], s, interpolation=cv2.INTER_AREA)
        kat.append((np.where(bb[..., None] > 1e-3, z / np.maximum(bb[..., None], 1e-3), 0), (bb < 1e-3).astype('uint8')))
    y = kat[-1][0]; y[kat[-1][1] > 0] = y[kat[-1][1] == 0].mean(0)
    for x, k in reversed(kat[:-1]):
        y = cv2.resize(y, (x.shape[1], x.shape[0]), interpolation=cv2.INTER_CUBIC); q = k[..., None] > 0; y = np.where(q, y, x)
        for _ in range(120): y = np.where(q, cv2.blur(y, (3, 3)), x)
    return y
def kaydet(a, al, kutu, ad, q=88):
    x0, y0, x1, y1 = [v * 2 for v in kutu]; o = np.dstack([a, al * 255])[y0:y1, x0:x1]
    Image.fromarray(np.clip(o, 0, 255).astype('uint8'), 'RGBA').save(f'{K}{ad}.webp', quality=q, method=6)
def temiz(m, en_az):
    n, et, st, _ = cv2.connectedComponentsWithStats(m.astype('uint8')); return np.isin(et, [i for i in range(1, n) if st[i, 4] > en_az]).astype('uint8')

# alt: bitkiler, taşlar, yol; şeftali tepe
mv = im.min(2); a = adim(-mv, -182, -150); a[:1040 * 2] = 0; a = np.maximum(a, adim(yy, 1330, 1342)); d = temiz(cv2.morphologyEx((a > 0.4).astype('uint8'), cv2.MORPH_CLOSE, np.ones((7, 7), 'uint8')), 500)
al = cv2.GaussianBlur(np.maximum(a * cv2.dilate(d, np.ones((3, 3), 'uint8')), cv2.erode(d, np.ones((5, 5), 'uint8'))).astype('float32'), (0, 0), 0.7); kaydet(im, al, (0, 1040, W, H), 'masal-alt')
for y in (760, 850, 950, 1060, 1120, 1200, 1290): print(y, kucuk[y, 565].astype(int), kucuk[y, 200].astype(int))

# kart resimleri
kr = np.asarray(Image.open('docs/reference/tanitim-referans-4-kart-4x.webp').convert('RGB'))
for ad, (x0, y0) in {'ders': (18, 16), 'oyun': (1011, 16), 'plan': (18, 312), 'test': (1011, 312)}.items():
    a = kr[y0 * 2 + 5:y0 * 2 + 385, x0 * 2 + 5:x0 * 2 + 541].copy(); h, w = a.shape[:2]; r = 132; y, x = np.mgrid[:h, :w]
    dx = np.maximum(np.maximum(r - x, x - (w - 1 - r)), 0); dy = np.maximum(np.maximum(r - y, y - (h - 1 - r)), 0)
    a = cv2.inpaint(a, (((dx > 0) & (dy > 0) & (np.hypot(dx, dy) > r - 8)) * 255).astype('uint8'), 5, cv2.INPAINT_TELEA); Image.fromarray(a).save(f'{K}ust-{ad}.webp', quality=90, method=6)
