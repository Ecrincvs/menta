"""Geri dönüşüm deneyi: park ve dört kutu (ok, yazılar, balon ve atıklar silinir), sekiz atık ve tilki kesilir.
Kullanım: python scripts/art/lab-08-geri-donusum.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir."""
import cv2, numpy as np, sys
from PIL import Image, ImageDraw, ImageFont
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-08-geri-donusum.jpg', 'public/assets/art/lab/08/', 8); H, W = K.ham.shape[:2]
n = lambda *v: [int(round(q * k)) for q in v]
def maske(q, kay=(0, 0), f=1, boy=None): m = np.zeros(boy or (H, W), np.uint8); cv2.fillPoly(m, [np.round((np.array(q, float) - kay) * k * f * 16).astype(int)], 255, cv2.LINE_AA, 4); return m

# --- kesilecekler: elle çizilen dış çizgi, resmin koyu kenarına oturtulur
NESNE = {
 'plastik-sise': [(362.8,639.4),(375.8,649.2),(369.9,657.8),(367.6,663.5),(367.8,672.4),(362.8,681.3),(349.7,697.9),(336.9,713.5),(330.6,723.3),(323.5,727.6),(317.2,725.4),(315.1,721.1),(311.9,721.5),(306.9,717.9),(306.1,713.5),(301.5,710.8),(300.1,706.3),(302,701),(311.9,689.4),(323.5,675.4),(336,659.9),(341.3,653.6),(349.4,650.4),(355.6,649.2),(357.4,645.6)],
 'gazete': [(423.9,682.8),(488.2,701.9),(488.4,708),(491.4,718.9),(489.6,724.6),(450.3,755.1),(446.5,754.3),(387.8,732.8),(384.3,727.8),(384.8,718),(391.4,709.9),(408.4,699.2),(417.3,690.3)],
 'karton': [(547.7,658.8),(559.1,671.6),(570,658.4),(609.9,672.5),(597.7,685.6),(610.2,699.1),(598.4,704.7),(598,728.8),(559.9,745.6),(521.6,728.8),(520.6,705.6),(508.1,699.9),(520.6,685.9),(507.5,673.4)],
 'kavanoz': [(653.6,654.5),(655.4,650.9),(663.4,649.1),(673.3,648.6),(684.9,649.5),(692,652.4),(693.4,655.4),(693.8,661.6),(692,666.1),(697.7,672.4),(698.8,677.7),(698.8,713.4),(696.5,720.6),(690.2,724.5),(674.1,726.5),(658.1,724.7),(650.9,720.6),(648.8,713.4),(648.8,677.7),(650,671.5),(655.4,666.1),(653.1,661.6)],
 'konserve': [(787.4,669.7),(793.6,668.6),(798.1,672.9),(801.3,671.5),(803.8,676.5),(810.2,680),(812.4,686.3),(816.5,688.1),(816,692.6),(821.3,697.9),(821.9,706.9),(821.3,734.5),(818.6,739),(807,743.5),(791,744.7),(774.9,743.5),(763.3,739),(760.6,733.6),(760.6,710.4),(760.1,706),(764.2,700.6),(774.9,697.6),(794.5,696.5),(791,691.7),(785.6,681.9),(784.5,674.7)],
 'cam-sise': [(891,628.9),(893.1,626.3),(898.1,625.5),(903.8,626.4),(906,628.9),(906.7,633.9),(904.7,637),(907,657.5),(911.9,662),(915.1,669.1),(915.4,718.2),(913.6,722.7),(907.4,727),(898,728),(887.8,727),(882.8,722.7),(881,718.2),(881,669.1),(884.2,662),(889.2,657.5),(891.7,637),(889.9,633.9)],
 'metal-kutu': [(973.8,678.7),(978.3,676),(989.9,674.8),(1002.4,676),(1007.2,678.7),(1008.3,684.1),(1010.9,689.4),(1010.9,735.9),(1008.3,742.1),(1001.5,745.1),(989.9,746.2),(978.3,744.8),(972,742.1),(968.8,735.9),(968.8,689.4),(972.5,684.1)],
 'kova': [(1055.5,691.9),(1059.1,685.6),(1071.6,681.1),(1093,679.5),(1114.4,681.1),(1128.7,686.1),(1131.8,691.9),(1131.9,707.9),(1128.7,720.4),(1125.1,727.6),(1122.5,742.8),(1118,749),(1105.5,752.6),(1093,753.5),(1078.7,752.2),(1068,748.1),(1064.4,741.9),(1062.3,726.7),(1057.3,717.8),(1055.1,706.1)],
 'tilki': [(1397.7,138.3),(1406.4,141.5),(1420.8,155),(1432.3,170),(1438.1,169),(1445.2,170.8),(1444.5,163.7),(1448.7,162.3),(1459.3,171.3),(1474.1,179),(1483.3,168.5),(1496.8,158.8),(1512.2,153.1),(1525.6,150.6),(1529.1,157.9),(1529.5,176.2),(1525.6,199.2),(1518.9,218.5),(1511.2,230),(1516,231.9),(1516,243.5),(1523.7,253.1),(1521.5,256),(1524.5,258.5),(1520.2,266.2),(1508.3,278.1),(1489.1,286.7),(1472.7,290),(1485.2,301.2),(1494.8,311.7),(1503.5,297.3),(1517.9,288.7),(1533.3,287.3),(1546.8,289.6),(1553.3,294),(1544.8,306.9),(1541,319.4),(1542.3,337.7),(1539.1,356.9),(1532.3,367.4),(1392.9,367.4),(1394.8,353.1),(1400,331),(1391,331),(1375.6,327.1),(1374.5,330.5),(1368.9,332.5),(1364.1,330),(1362.2,319.4),(1355.4,314.6),(1353.5,303.1),(1357.3,296.3),(1356.4,287.3),(1344.8,284.8),(1333.3,275.2),(1327.9,259.8),(1331.4,245.4),(1342,234.8),(1354.5,232.3),(1367.9,235.8),(1376,241),(1380.4,235.8),(1379.8,222.3),(1382.3,211.7),(1389.1,207.9),(1385.6,191.5),(1385.6,168.5),(1390,149.2)],
}
DELIK = {'tilki': [(1384,267),(1400.6,279.2),(1413.5,288),(1409,292),(1400,301),(1392,303.6),(1379.5,299),(1374,294),(1368.5,287),(1375,283.5),(1381,275)]}
for ad, q in NESNE.items():
    f = 2 if ad == 'tilki' else 3; q = np.array(q); x0, y0 = q.min(0) - 5; x1, y1 = q.max(0) + 5; a, u, b, d = n(x0, y0, x1, y1)
    g = keskin(cv2.bilateralFilter(buyut(K.ham[u:d, a:b].astype(np.float32), f).astype(np.float32), 9, 16, 4), .6); kay = (a / k, u / k)
    m = maske(q, kay, f, g.shape[:2]); kuc = lambda r: np.ones((int(2 * r * k * f) | 1,) * 2, np.uint8)
    koyu = (cv2.GaussianBlur(g, (0, 0), 1.2).max(-1) < 118).astype(np.uint8)
    al = np.maximum((cv2.erode(m, kuc(.9)) > 127).astype(np.uint8), ((cv2.dilate(m, kuc(.7)) > 127) & (koyu > 0)).astype(np.uint8)); al = tek(cv2.morphologyEx(cv2.morphologyEx(al, cv2.MORPH_CLOSE, kuc(.6)), cv2.MORPH_OPEN, kuc(.8)))
    if ad in DELIK: al[maske(DELIK[ad], kay, f, g.shape[:2]) > 127] = 0
    if ad == 'tilki': al[int((367 - kay[1]) * k * f):] = 0
    if ad == 'gazete':  # anlamsız başlık yerine Türkçe
        z = lambda l: np.round((np.array(l, float) - kay) * k * f).astype(np.int32); r = np.median(g[tuple(slice(*sorted(t)) for t in ((z([(429, 688)])[0][1] - 4, z([(429, 688)])[0][1] + 5), (z([(429, 688)])[0][0] - 4, z([(429, 688)])[0][0] + 5)))].reshape(-1, 3), axis=0)
        cv2.fillPoly(g, [z([(425, 686.5), (475, 702), (467, 713.6), (418.5, 699)])], tuple(map(float, r)), cv2.LINE_AA)
        y = Image.new('L', (900, 260)); ImageDraw.Draw(y).text((450, 130), 'HABER', fill=255, font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 200), anchor='mm'); y = np.array(y); T = cv2.getPerspectiveTransform(np.float32([(100, 50), (800, 50), (800, 210), (100, 210)]), z([(427.5, 688.6), (472, 702.6), (465, 711.6), (420.5, 697.6)]).astype(np.float32)); t = cv2.warpPerspective(y, T, (g.shape[1], g.shape[0]), flags=cv2.INTER_AREA)[..., None] / 255.; g = g * (1 - t) + np.array((66, 66, 68)) * t
    al = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), 1.2); yy, xx = np.where(al > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); K.webp(ad, g[c], al[c].astype(np.uint8)); print(ad, al[c].shape)

# --- sahne: silinen yerler resmin kendi temiz parçalarıyla kapatılır
TEMIZ = K.ham.astype(np.float32)
def don(x0, y0, x1, y1, kay, w=8, yum=0, tuy=0, dalga=0):
    """satırları temiz bir sütundan sürdürür (tahta, gök); dalga: çalı ve ağaç sınırları düz çizgi olmasın"""
    a, u, b, d, s = n(x0, y0, x1, y1, kay); L = np.median(TEMIZ[:, s:s + w], axis=1).astype(np.float32)[:, None]
    if yum: L[u:d] = cv2.GaussianBlur(L[u:d], (1, 6 * yum + 1), yum)
    x = np.arange(a, b); kayma = (dalga * k * (np.abs(np.sin(x / k / 15)) + .5 * np.abs(np.sin(x / k / 6.5 + 1)))).astype(int); y = np.clip(np.arange(u, d)[:, None] + kayma[None], u, d - 1)
    yeni = L[y, 0] + K.rng.normal(0, 1, (d - u, b - a, 1)); t = np.ones(b - a, np.float32)
    if tuy: r = int(tuy * k); t = np.clip(np.minimum(np.arange(b - a), np.arange(b - a)[::-1]) / r, 0, 1)
    t = t[None, :, None]; K.im[u:d, a:b] = K.im[u:d, a:b] * (1 - t) + yeni * t
def kopya(x0, y0, x1, y1, dx=0, dy=0, yum=2., ayna=None):
    """temiz bir yerden yumuşak kenarlı yama; ayna: bu eksene göre yansıt"""
    a, u, b, d = n(x0, y0, x1, y1); m = np.zeros((H, W), np.float32); m[u:d, a:b] = 1; m = cv2.GaussianBlur(m, (0, 0), yum * k)[..., None]
    if ayna is not None: o = TEMIZ[:, np.clip(int(2 * ayna * k) - np.arange(W), 0, W - 1)]
    else: o = np.roll(TEMIZ, -int(round(dx * k)), 1)
    K.im = K.im * (1 - m) + np.roll(o, -int(round(dy * k)), 0) * m
# tahta platform, kutuların arası: ok ve el
K.satir(*n(288, 626, 503, 666), 6)
don(376, 597, 541, 628, 698, tuy=6); don(440, 583, 536, 599, 698, tuy=1)
m = np.zeros((H, W), np.uint8); cv2.polylines(m, [np.array([n(*p) for p in [(490, 575), (510, 568.5), (530, 564), (556, 560)]])], False, 255, 27, cv2.LINE_8)
for x in range(n(497)[0], n(553)[0]):  # ok: üstündeki ve altındaki renkle, sütun sütun
    y = np.where(m[:, x])[0]; u, d = y[0], y[-1] + 1; t = np.linspace(0, 1, d - u)[:, None]; K.im[u:d, x] = TEMIZ[u - 5:u, x].mean(0) * (1 - t) + K.im[d:d + 4, x].mean(0) * t
a, u, b, d = n(553, 545, 575, 582); K.im[u:d, a:b] = np.median(TEMIZ[n(528)[0]:n(540)[0], a:b], axis=0)[None] + K.rng.normal(0, 1, (d - u, b - a, 1))
govde = [(438, 562), (499.5, 562), (498, 572), (492, 584), (485, 590.5), (476, 593), (438, 593)]; r = np.median(TEMIZ[n(546)[0]:n(558)[0]], axis=0); r[:n(474)[0]] = r[n(475)[0]]; r = np.repeat(r[None], H, 0); r[n(586)[0]:] *= .86; mm = cv2.GaussianBlur(maske(govde).astype(np.float32) / 255, (0, 0), .7)[..., None]; K.im = K.im * (1 - mm) + r * mm
kn = np.clip(K.im, 0, 255).astype(np.uint8); cv2.polylines(kn, [np.round(np.array(govde[1:]) * k * 16).astype(int)], False, (92, 48, 16), 4, cv2.LINE_AA, 4); K.im = kn.astype(np.float32)
# balon ve yıldızlar; tabelanın sol direği sağdakinden
don(1045, 322, 1178, 416, 1180, dalga=9, tuy=2); don(1043, 412, 1178, 436, 1182, tuy=2); don(1042, 434, 1103, 499, 1105, w=5, tuy=2); kopya(1055, 318, 1081, 396, dx=143, yum=.8); kopya(1037, 352, 1053, 412, ayna=963.3, yum=.5)
don(500, 100, 1100, 176, 492, yum=14, tuy=12)
don(1322, 134, 1566, 224, 1316, dalga=14, tuy=4); don(1262, 214, 1590, 440, 1252, dalga=14, tuy=6); don(1262, 440, 1580, 800, 1254, tuy=6)
# başlık: karşıdaki ağacın yapraklarıyla
m = np.zeros((H, W), np.uint8); u, d, b = n(155, 250, 425); m[u:d, :b] = cv2.dilate((TEMIZ[u:d, :b].min(-1) > 150).astype(np.uint8) * 255, np.ones((17, 17), np.uint8)); K.sil(np.maximum(m, maske([(24, 106), (126, 106), (126, 152), (24, 152)])), 5)
for y in range(4): kopya(14, 104 + 36 * y, 214, 140 + 36 * y - (y > 2) * 6, dy=-10 - 36 * y, ayna=800 + 6 * (y % 2), yum=2.5)
kopya(214, 100, 420, 200, ayna=800, yum=5); kopya(206, 196, 344, 240, dy=-64, ayna=800, yum=4); kopya(338, 190, 424, 237, dy=48, yum=4)
# masa
for q in ((504, 650, 614, 666), (642, 640, 702, 666), (880, 616, 918, 666)): K.satir(*n(*q), 6)
don(284, 666, 1140, 684, 738, tuy=8); don(276, 684, 1156, 726, 738, tuy=8); don(262, 726, 1150, 745, 738, tuy=12); don(262, 745, 1160, 792, 1142, tuy=14)
don(560, 792, 1222, 829, 540, tuy=14); don(600, 829, 960, 862, 570, tuy=14); don(940, 826, 1090, 842, 570); kopya(1080, 826, 1218, 842, ayna=712.5, yum=.5)
K.webp('park', K.im[n(84)[0]:n(862)[0]], q=88); print('park', K.im[n(84)[0]:n(862)[0]].shape)
if len(sys.argv) > 1: Image.open(K.OUT + 'park.webp').resize((1800, 875)).save(sys.argv[1] + '/d8.png')
