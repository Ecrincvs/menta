"""Renklerin karışımı deneyi: resim atölyesi temizlenir (tüpler, boş kap, düğmeler, kartlar), eşyalar kesilir.
Kullanım: python scripts/art/lab-03-renkler.py [çıktı klasörü] [önizleme klasörü]   Koordinatlar 2576x1449 görünüme göredir."""
import cv2, numpy as np, sys, os, glob
from PIL import Image
K = 2688 / 2576
ham = cv2.imread('docs/reference/lab-03-renkler.jpg'); im = ham.astype(np.float32)
OUT = (sys.argv[1] if len(sys.argv) > 1 else 'public/assets/art/lab/03').rstrip('/') + '/'; os.makedirs(OUT, exist_ok=True)
q = lambda v: int(round(v * K))
rng = np.random.default_rng(3)
def satir(x0, y0, x1, y1, w=8, doku=2.0):
    """satır satır soldan sağa geçiş (duvar, masa tahtası)"""
    a, b, u, d = q(x0), q(x1), q(y0), q(y1); L = np.median(im[u:d, a - w:a], axis=1)[:, None]; R = np.median(im[u:d, b:b + w], axis=1)[:, None]
    L, R = [cv2.GaussianBlur(v, (1, 5), 0).reshape(-1, 1, 3) for v in (L, R)]; s = np.linspace(0, 1, b - a)[None, :, None]; s = s * s * (3 - 2 * s)
    im[u:d, a:b] = L * (1 - s) + R * s + rng.normal(0, doku, (d - u, b - a, 1))
def sutun(x0, y0, x1, y1, w=6):
    a, b, u, d = q(x0), q(x1), q(y0), q(y1); U = np.median(im[u - w:u, a:b], axis=0)[None]; D = np.median(im[d:d + w, a:b], axis=0)[None]; s = np.linspace(0, 1, d - u)[:, None, None]; im[u:d, a:b] = U * (1 - s) + D * s
def boya(m):
    global im; im = cv2.inpaint(np.clip(im, 0, 255).astype(np.uint8), m, 5, cv2.INPAINT_TELEA).astype(np.float32)
bos = lambda: np.zeros(im.shape[:2], np.uint8)

# --- kesikli çizgiler: her sütunda çizginin hemen üstü ve altı birleştirilir (kenarlar keskin kalır)
def dikey(x, yy, h):
    a = q(x); u, d = q(yy - h), q(yy + h); s = np.linspace(0, 1, d - u)[:, None]; im[u:d, a] = im[u - 2, a] * (1 - s) + im[d + 1, a] * s
def nok(*l): return np.array(l, float) / 2.6 + 430
from numpy import interp
for c in (nok((20, 84), (160, 88), (330, 104), (460, 128), (590, 162), (750, 212), (880, 262), (1010, 326), (1120, 388), (1240, 460), (1330, 526), (1420, 594), (1540, 692), (1640, 780)),
          nok((20, 430), (220, 436), (390, 455), (530, 482), (680, 516), (820, 555), (960, 600), (1090, 655), (1210, 714), (1330, 772), (1450, 832), (1560, 885), (1640, 920)),
          nok((20, 773), (220, 778), (380, 788), (550, 806), (700, 836), (840, 864), (980, 895), (1110, 933), (1240, 965), (1370, 1000), (1500, 1030), (1630, 1055)),
          nok((1344, 1214), (1480, 1215), (1630, 1208))):
    for X in range(q(c[0, 0]), q(c[-1, 0])):
        x = X / K; e = abs(interp(x + 2, c[:, 0], c[:, 1]) - interp(x - 2, c[:, 0], c[:, 1])) / 4; dikey(x, interp(x, c[:, 0], c[:, 1]), 8.5 * (1 + e * e) ** .5)
for x, yy in ((1066, 738), (1066, 791), (1066, 838), (1067, 894)): satir(x - 20, yy - 20, x + 17, yy + 20, 4, 1)

# renk noktalı kâğıdın alt yarısı üst yarıdan tamamlanır
im[q(598.5):q(637.5), q(903):q(978)] = im[q(559.5):q(559.5) + q(637.5) - q(598.5), q(903):q(978)]
cv2.line(im, (q(902), q(641)), (q(975), q(641.5)), (150, 170, 190), 2, cv2.LINE_AA)

# --- tüpler ve etiketler: duvar
satir(922, 345, 1656, 541); satir(980, 541, 1530, 632)
# --- aşama çubuğu: kiriş
satir(866, 168, 1710, 262); satir(1003, 252, 1062, 268); satir(1520, 252, 1576, 268)
# --- cam kap boşaltılır
ustu = np.round(np.array([(1100, 688), (1140, 660), (1220, 641), (1290, 636), (1370, 640), (1440, 658), (1462, 678), (1440, 700), (1380, 714), (1290, 718), (1200, 716), (1130, 704)], float) * K).astype(int)
duvar = np.median(im[q(700):q(850), q(1480):q(1500)], axis=(0, 1)); cam = duvar * .84 + np.array([250, 238, 220]) * .16
masa = np.median(im[q(1020):q(1060), q(1085):q(1100)], axis=(0, 1)) * .8 + np.array([240, 225, 205]) * .2
m = bos(); cv2.fillPoly(m, [ustu], 255, cv2.LINE_AA)
icp = [(1134, 712), (1200, 726), (1290, 730), (1380, 726), (1444, 712), (1444, 1040)] + [(1289 + 155 * np.cos(a), 1062 + 40 * np.sin(a)) for a in np.linspace(0, np.pi, 24)] + [(1134, 1040)]
cv2.fillPoly(m, [np.round(np.array(icp) * K).astype(int)], 255, cv2.LINE_AA)
y = np.arange(im.shape[0])[:, None, None]; g = np.clip((y - q(985)) / q(14), 0, 1); dolgu = cam * (1 - g) + masa * g + np.clip(1 - np.abs(y - q(990)) / 5, 0, 1) * -18
# ön kenar (ağzın alt çizgisi) korunur
a = cv2.GaussianBlur(m, (0, 0), 1.2)[..., None] / 255.; im = im * (1 - a) + dolgu * a
kat = im.copy(); cv2.ellipse(kat, (q(1289), q(1068)), (q(150), q(32)), 0, 0, 360, (200, 178, 150), 3, cv2.LINE_AA); im = im * .4 + kat * .6
for x0, x1, y0, y1 in ((1206, 1264, 630, 650), (1314, 1374, 630, 650), (1222, 1268, 712, 736), (1312, 1358, 712, 736)): satir(x0, y0, x1, y1, 5, 0)

# --- kurdele ve eşitlik kartının yazıları
def kart(x0, y0, x1, y1): im[q(y0):q(y1), q(x0):q(x1)] = np.median(im[q(y0) - 3:q(y0), q(x0):q(x1)], axis=(0, 1))
kart(1566, 908, 1878, 958)
r = im[q(690):q(790), q(1520):q(1812)]; rr = cv2.cvtColor(np.clip(r, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV); koyu = ((rr[..., 1] > 95) | (rr[..., 2] < 175)).astype(np.uint8) * 255
m = bos(); m[q(708):q(764), q(1528):q(1806)] = cv2.dilate(koyu, np.ones((9, 9), np.uint8))[q(708) - q(690):q(764) - q(690), q(1528) - q(1520):q(1806) - q(1520)]; boya(m)

# --- düğme, ödül etiketi, alt yazı: masa ve yer
satir(955, 1128, 1604, 1300); satir(1066, 1300, 1510, 1372); sutun(976, 1166, 1604, 1210)
im[q(1384):, q(800):q(1775)] = cv2.resize(im[q(1350):q(1384), q(800):q(1775)], (q(1775) - q(800), im.shape[0] - q(1384)))

# --- yan kartlar: odanın aynalanmış hâliyle doldurulur
sutun(1906, 456, 2100, 655)
def ayna(x0, y0, x1, y1, sol, kaynak):
    a, b, u, d = q(x0), q(x1), q(y0), q(y1); n = b - a; k = (kaynak[u:d, b:b + n] if sol else kaynak[u:d, a - n:a])[:, ::-1]
    w = np.ones((d - u, n), np.float32); r = np.linspace(0, 1, 5); w[:5] *= r[:, None]; w[-5:] *= r[::-1, None]; im[u:d, a:b] = im[u:d, a:b] * (1 - w[..., None]) + k * w[..., None]
ayna(44, 374, 460, 1218, True, im.copy())
# sağda aynalanan bölümde kurdele ve kart olmasın
asil = im.copy(); satir(1466, 684, 1850, 815, 6, 1); satir(1545, 892, 1896, 974, 6, 1); kay, im = im, asil
ayna(2092, 360, 2536, 1272, False, kay)

s = np.clip(im, 0, 255).astype(np.uint8)[q(153):q(1449)]
Image.fromarray(cv2.cvtColor(s, cv2.COLOR_BGR2RGB)).save(OUT + 'oda.webp', quality=86, method=6)

# --- eşyalar
def yaz(ad, bgr, al):
    af = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), .9); yy, xx = np.where(af > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1))
    Image.fromarray(np.dstack([cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB), af.astype(np.uint8)])[c]).save(OUT + ad + '.webp', quality=92, method=6)
def tek(al):
    n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.uint8); kon, _ = cv2.findContours(al, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); al[:] = 0; cv2.drawContours(al, kon, -1, 1, -1); return al
def tup(ad, x0, y0, x1, y1, kes):
    p = ham[q(y0):q(y1), q(x0):q(x1)].copy(); h, w = p.shape[:2]; m = np.zeros((h, w), np.uint8); po = np.round((np.array(kes, float) - (x0, y0)) * K).astype(int); m[:] = 0; cv2.fillPoly(m, [po], 3)
    cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK); al = ((m == 1) | (m == 3)).astype(np.uint8); al = tek(cv2.morphologyEx(cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)))
    yaz(ad, p, al); return p, al
p, al = tup('mavi', 922, 346, 1226, 584, [(988, 348), (1020, 352), (1205, 478), (1222, 540), (1200, 552), (1180, 580), (1110, 580), (924, 470)])
hs = cv2.cvtColor(p, cv2.COLOR_BGR2HSV); mv = (hs[..., 0] > 95) & (hs[..., 0] < 125) & (hs[..., 1] > 120); mv = (cv2.morphologyEx(mv.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((31, 31), np.uint8)) > 0) & (hs[..., 1] > 40) & (hs[..., 0] > 90) & (hs[..., 0] < 128); hs[..., 0][mv] = 178; kir = cv2.cvtColor(hs, cv2.COLOR_HSV2BGR).astype(np.float32); kir[mv] = np.clip(kir[mv] * (.9, .95, 1.18), 0, 255); yaz('kirmizi', kir.astype(np.uint8), al)
tup('sari', 1356, 346, 1654, 584, [(1586, 348), (1560, 352), (1375, 478), (1356, 540), (1378, 552), (1396, 580), (1470, 580), (1652, 470)])
for ad, cy in (('k-mavi', 462), ('k-sari', 595), ('k-kirmizi', 728), ('firca', 860), ('su', 992), ('sunger', 1126)):
    p = ham[q(cy - 46):q(cy + 46), q(92):q(192)].copy(); h, w = p.shape[:2]; p = cv2.resize(p, (w * 2, h * 2), interpolation=cv2.INTER_LANCZOS4)
    z = np.median(p[:14, :14], axis=(0, 1)); al = (np.abs(p.astype(int) - z).max(-1) > (13 if ad == 'su' else 20)).astype(np.uint8); al = cv2.erode(tek(cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((13, 13), np.uint8))), np.ones((3, 3), np.uint8)); yaz(ad, p, al)
p = ham[q(470):q(816), q(2238):q(2517)].copy(); h, w = p.shape[:2]; m = np.zeros((h + 2, w + 2), np.uint8); yum = cv2.bilateralFilter(p, 5, 15, 4)
for t in [(x, yy) for x in range(0, w, 3) for yy in (0,)] + [(x, yy) for yy in range(0, h, 3) for x in (0, w - 1)] + [(x, h - 1) for x in list(range(0, 60)) + list(range(w - 40, w))]:
    if not m[t[1] + 1, t[0] + 1] and p[t[1], t[0]].min() > 205: cv2.floodFill(yum, m, t, 0, (4,) * 3, (4,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
al = tek(cv2.morphologyEx((m[1:-1, 1:-1] == 0).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))); yaz('tilki', p, al)

if len(sys.argv) > 2:
    t = Image.new('RGB', (1900, 620), '#ff9ad5'); x, yy = 6, 4
    for f in sorted(glob.glob(OUT + '*.webp')):
        if 'oda' in f: continue
        i = Image.open(f).convert('RGBA'); print(os.path.basename(f), i.size)
        if x + i.width > 1890: x, yy = 6, 320
        t.paste(i, (x, yy), i); x += i.width + 12
    t.save(sys.argv[2] + '/parca.png'); Image.open(OUT + 'oda.webp').save(sys.argv[2] + '/oda.png')
