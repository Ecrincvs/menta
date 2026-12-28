"""Ana sayfa resimleri: proje sahibinin görseli (docs/reference/ana-sayfa-referans.png), Real-ESRGAN (anime_6B, BSD-3) ile 4 kat netleştirilmiş hâlinden
(ana-sayfa-referans-4x.webp) kesilir. Kartlarda başlık silinir (yazı HTML'de), köşeler doldurulur (yuvarlaklığı CSS verir).
Çalıştır: python scripts/art/ana-kirp.py  → public/assets/art/ana/"""
import os, cv2, numpy as np
from PIL import Image, ImageDraw
K = 'public/assets/art/ana'; os.makedirs(K, exist_ok=True)
im = np.asarray(Image.open('docs/reference/ana-sayfa-referans-4x.webp').convert('RGB'))

def doldur(a, m, kutu, haric):
    """kutudaki maskeli yeri, çevresindeki düz zemine uydurulan yumuşak renk geçişiyle doldurur"""
    x0, y0, x1, y1 = kutu; p = a[y0:y1, x0:x1].astype('float64'); mm = m[y0:y1, x0:x1]; ok = ~(mm | haric[y0:y1, x0:x1]); h, w = mm.shape
    yy, xx = np.mgrid[:h, :w]; xx = xx / w - 0.5; yy = yy / h - 0.5; T = np.stack([np.ones_like(xx), xx, yy, xx * yy, xx * xx, yy * yy], -1)
    for _ in range(3):  # nesneye değen pikseller elenir
        k = np.linalg.lstsq(T[ok], p[ok], rcond=None)[0]; t = T @ k; ok &= np.abs(t - p).max(2) < 14
    y = np.clip(cv2.GaussianBlur(mm.astype('float32'), (0, 0), 4) * 2, 0, 1)[..., None]; y = np.where(mm[..., None], 1, y * (np.abs(t - p).max(2) < 14)[..., None])
    a[y0:y1, x0:x1] = (t * y + p * (1 - y)).clip(0, 255).astype('uint8')

# --- onarım: asılda çok küçük/bulanık olduğu için netleştirmenin yanlış tamamladığı ayrıntılar temiz çizilir
im = im.copy()
def duzle(cokgen):
    """çokgenin içindeki çizimi siler: yerine kendi zemininin yumuşak renk geçişi konur"""
    c = np.array(cokgen); x0, y0 = c.min(0) - 12; x1, y1 = c.max(0) + 12; p = im[y0:y1, x0:x1].astype('float64')
    m = np.zeros(p.shape[:2], 'uint8'); cv2.fillPoly(m, [c - (x0, y0)], 1); h, w = m.shape; yy, xx = np.mgrid[:h, :w]
    T = np.stack([np.ones((h, w)), xx / w, yy / h], -1); ok = m > 0; ok &= np.abs(p - np.median(p[ok], 0)).max(2) < 26
    for _ in range(4): t = T @ np.linalg.lstsq(T[ok], p[ok], rcond=None)[0]; ok = (m > 0) & (np.abs(t - p).max(2) < 9)
    y = cv2.GaussianBlur(m.astype('float32'), (0, 0), 1.5)[..., None]; im[y0:y1, x0:x1] = (t * y + p * (1 - y)).clip(0, 255).astype('uint8')
def ciz(kutu, f, k=6):
    x0, y0, x1, y1 = kutu; kat = Image.new('RGBA', ((x1 - x0) * k, (y1 - y0) * k)); f(ImageDraw.Draw(kat), lambda x, y: ((x - x0) * k, (y - y0) * k), k)
    a = Image.fromarray(im[y0:y1, x0:x1]).convert('RGBA'); a.alpha_composite(kat.resize(a.size, Image.LANCZOS)); im[y0:y1, x0:x1] = np.asarray(a.convert('RGB'))
def cizgi(d, n, g, renk):
    d.line(n, fill=renk, width=round(g), joint='curve')
    for x, y in n: d.ellipse((x - g / 2, y - g / 2, x + g / 2, y + g / 2), fill=renk)
# hesap makinesi: tuşlardaki lekeler
m = np.zeros(im.shape[:2], 'uint8')
for x, y, r in ((975, 330, 8), (989, 364, 8), (1014, 318, 9)): cv2.circle(m, (x, y), r, 255, -1)
b = np.s_[230:400, 930:1130]; im[b] = cv2.inpaint(im[b], m[b], 5, cv2.INPAINT_TELEA)
# atom: elektronlar yuvarlak
def elektron(d, P, k):
    for x, y, r in ((437.5, 617, 12), (581, 619, 9), (600, 721, 11.5), (573, 742.5, 9), (504.5, 779, 9.5), (475, 749, 10.5), (443, 740.5, 8)):
        for j in range(12):  # açıktan koyuya hacim
            t = j / 11; q = r * (1 - 0.75 * t); X, Y = P(x - r * 0.28 * t, y - r * 0.32 * t); d.ellipse((X - q * k, Y - q * k, X + q * k, Y + q * k), fill=(round(244 + 11 * t), round(118 + 72 * t), round(8 + 32 * t), 255))
ciz((400, 570, 620, 800), elektron)
# tomar: karalama yerine düz yazı satırları
duzle([(1176, 707), (1290, 724), (1272, 838), (1158, 818)])
def satir(d, P, k):
    for x0, y0, x1 in ((1181, 727, 1284), (1177, 752, 1280), (1173, 777, 1275), (1169, 802, 1236)): cizgi(d, [P(x0, y0), P(x1, y0 + (x1 - x0) * 0.15)], 4.4 * k, (240, 178, 150, 255))
ciz((1150, 700, 1300, 850), satir)
# pano: tikler
duzle([(1281, 1376), (1315, 1373), (1333, 1470), (1300, 1474)])
def tik(d, P, k):
    for x, y in ((1299, 1391), (1307, 1421), (1315, 1452)): cizgi(d, [P(x - 11, y + 1), P(x - 4, y + 9), P(x + 11, y - 9)], 6.6 * k, (38, 146, 246, 255))
ciz((1270, 1360, 1350, 1480), tik)

kaydet = lambda a, ad: Image.fromarray(a).save(f'{K}/{ad}.webp', quality=92, method=6)
# kart: (x0, y0, x1, y1), başlığın sağ sınırı
KART = {'turkce': (57, 54, 736, 454, 290), 'matematik': (778, 53, 1457, 456, 1072), 'hayat': (1497, 54, 2169, 454, 1822), 'fen': (57, 490, 737, 901, 380), 'tarih': (778, 490, 1456, 901, 1112), 'yarisma': (1497, 490, 2170, 902, 1850)}
for ad, (x0, y0, x1, y1, bx) in KART.items():
    p = 9; a = im[y0 + p:y1 - p, x0 + p:x1 - p].copy(); h, w = a.shape[:2]; yy, xx = np.mgrid[:h, :w]
    ok = np.hypot(xx - (w - 75), yy - (h - 81)) < 62       # sağ alttaki ok düğmesi
    r = 70; dx = np.maximum(np.maximum(r - xx, xx - (w - 1 - r)), 0); dy = np.maximum(np.maximum(r - yy, yy - (h - 1 - r)), 0)
    kose = ((dx > 0) & (dy > 0) & (np.hypot(dx, dy) > r - 14)) | (xx < 4) | (yy < 4) | (xx > w - 5) | (yy > h - 5)
    bas = np.zeros((h, w), bool); bas[20:93, 24:bx - x0 - p + 6] = True
    doldur(a, bas, (4, 4, min(w - 4, bx - x0 + 60), 110), kose)
    for kx, ky in ((0, 0), (w - 130, 0), (0, h - 130), (w - 130, h - 130)): doldur(a, kose, (kx, ky, kx + 130, ky + 130), ok)
    a = cv2.copyMakeBorder(a[4:-4, 4:-4], 4, 4, 4, 4, cv2.BORDER_REPLICATE)
    a = cv2.resize(a, (680, 402), interpolation=cv2.INTER_AREA).astype('float32')
    # zemin sola uzatılır (1240 × 402): geniş ekranda kart yükselmeden genişler, çizim sağda kalır (object-right)
    kenar = cv2.GaussianBlur(np.repeat(a[:, 2:26].mean(1, keepdims=True), 3, 1), (0, 0), 22, borderType=cv2.BORDER_REPLICATE)[:, 1:2]
    g = np.repeat(kenar, 1240, 1); y = np.clip(np.arange(680) / 90, 0, 1)[None, :, None]; y = y * y * (3 - 2 * y)
    g[:, 560:] = a * y + g[:, 560:] * (1 - y); kaydet((g + np.random.default_rng(1).uniform(-0.5, 0.5, g.shape)).clip(0, 255).round().astype('uint8'), f'kart-{ad}')

# yolculuk manzarası: alttaki yazı kutusu ve duraklar silinir (ikisini de sayfa çizer)
x0, y0, x1, y1 = 84, 1262, 1058, 1680; a = im[y0:y1, x0:x1].copy(); a[:24, :110] = a[30, 150]; m = np.zeros(a.shape[:2], 'uint8')
cv2.rectangle(m, (150 - x0, 1576 - y0), (988 - x0, 1680 - y0), 255, -1)
kaydet(cv2.inpaint(a, m, 7, cv2.INPAINT_TELEA), 'yolculuk')

def saydam(kutu, ad, esik=9, dolu=None):
    """nesneyi düz zemininden ayırır: kenardan ulaşılan zemin saydam, gölge yarı saydam, nesnenin içi dolu"""
    x0, y0, x1, y1 = kutu; a = im[y0:y1, x0:x1].astype('float32'); h, w = a.shape[:2]
    kenar = np.concatenate([a[:4].reshape(-1, 3), a[-4:].reshape(-1, 3), a[:, :4].reshape(-1, 3), a[:, -4:].reshape(-1, 3)]); zemin = np.median(kenar, 0)
    d = np.abs(a - zemin).max(2); n, et = cv2.connectedComponents((d < 46).astype('uint8'), connectivity=4)
    dis = np.isin(et, np.unique(np.concatenate([et[0], et[-1], et[:, 0], et[:, -1]]))) & (d < 46)
    if dolu: dm = np.zeros((h, w), 'uint8'); cv2.fillPoly(dm, [np.array(dolu) - (x0, y0)], 1); dis &= dm == 0
    al = np.where(dis, np.clip((d - esik) / 60, 0, 1), 1).astype('float32'); al = np.where(dis, al, cv2.GaussianBlur(al, (0, 0), 0.8))
    Image.fromarray(np.dstack([a, al * 255]).clip(0, 255).astype('uint8'), 'RGBA').save(f'{K}/{ad}.webp', quality=92, method=6)
saydam((104, 952, 300, 1102), 'zarf', dolu=[(136, 1012), (152, 997), (172, 993), (232, 991), (254, 1000), (264, 1012), (200, 1052)]); saydam((1214, 1314, 1456, 1526), 'pano'); saydam((192, 1618, 280, 1710), 'yildiz')

def yuvarlak(cx, cy, r, ad):
    a = im[cy - r:cy + r, cx - r:cx + r]; yy, xx = np.mgrid[:2 * r, :2 * r] - r + 0.5
    Image.fromarray(np.dstack([a, np.clip(r - 1.5 - np.hypot(yy, xx), 0, 1) * 255]).astype('uint8'), 'RGBA').save(f'{K}/{ad}.webp', quality=92, method=6)
yuvarlak(354, 1470, 53, 'durak-bitti'); yuvarlak(547, 1412, 58, 'durak-bos')
# başlık simgeleri (hediye, ödev zarfı) asılda okunmuyor: simge-yolculuk.svg ve simge-odev.svg elle çizildi
