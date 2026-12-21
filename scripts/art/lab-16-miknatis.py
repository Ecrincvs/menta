"""Mıknatıs deneyi: fabrika (yazılar, el, düğmeler ve nesneler silinir; tepsiler, etiketler ve ataç kodla çizilir), 7 nesne ve tilki.
Kullanım: python scripts/art/lab-16-miknatis.py [önizleme klasörü]   Koordinatlar 1600x900 görünüme göredir; sahne y 84–900."""
import cv2, numpy as np, sys
from lab_ortak import *
k = 1.68; K = Kesim('docs/reference/lab-16-miknatis.jpg', 'public/assets/art/lab/16/', 16); H, W = K.ham.shape[:2]
n = lambda *v: [int(round(q * k)) for q in v]
def sat(x0, y0, x1, y1, w=4): a, u, b, d = n(x0, y0, x1, y1); K.satir(a, u, b, d, w)
def tekyan(x0, y0, x1, y1, kay, w=4): a, u, b, d, c = n(x0, y0, x1, y1, kay); K.im[u:d, a:b] = np.median(K.im[u:d, c - w:c + w], axis=1)[:, None] + K.rng.normal(0, 1, (d - u, b - a, 1))
def nesne(ad, pts, tas=False, f=3):   # elle çizilen sınır; tas: kenardan içeri, koyu çizgiye kadar zemin atılır
    P = np.array(pts, float); x0, y0 = np.floor(P.min(0) - 3); x1, y1 = np.ceil(P.max(0) + 3); a, u, b, d = n(x0, y0, x1, y1); g = keskin(buyut(K.ham[u:d, a:b].astype(np.float32), f), .5); m = np.zeros(g.shape[:2], np.uint8)
    cv2.fillPoly(m, [np.round((P * k - (a, u)) * f).astype(int)], 1)
    if tas:
        koyu = (cv2.GaussianBlur(g, (0, 0), 1.2).min(-1) < 104).astype(np.uint8); koyu = cv2.dilate(koyu, np.ones((3, 3), np.uint8)); acik = np.where((koyu == 1) & (m == 1), 0, 1).astype(np.uint8); mk = np.zeros((m.shape[0] + 2, m.shape[1] + 2), np.uint8); cv2.floodFill(acik, mk, (0, 0), 2); m = tek(cv2.morphologyEx((acik != 2).astype(np.uint8), cv2.MORPH_OPEN, np.ones((17, 17), np.uint8)))
    al = np.clip((cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.8) - .5) * 2 + .3, 0, 1); yy, xx = np.where(al > .03); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); K.webp(ad, g[c], (al[c] * 255).astype(np.uint8)); print(ad, [round(v, 1) for v in ((a + xx.min() / f) / k, (u + yy.min() / f) / k, (xx.max() - xx.min()) / f / k, (yy.max() - yy.min()) / f / k)])
def renkli(ad, x0, y0, x1, y1, f=3):   # renkli nesne: GrabCut
    a, u, b, d = n(x0, y0, x1, y1); p = K.ham[u:d, a:b]; hsv = cv2.cvtColor(p, cv2.COLOR_BGR2HSV); m = np.where(hsv[..., 1] > 95, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype(np.uint8); m[:2] = m[-2:] = 0; m[:, :2] = m[:, -2:] = 0; cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK)
    q = tek(cv2.morphologyEx(((m == 1) | (m == 3)).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))); al = np.clip((cv2.GaussianBlur(cv2.resize(q.astype(np.float32), None, fx=f, fy=f), (0, 0), 2) - .5) * 2.4 + .4, 0, 1); g = keskin(buyut(p.astype(np.float32), f), .5); yy, xx = np.where(al > .03); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); K.webp(ad, g[c], (al[c] * 255).astype(np.uint8)); print(ad, [round(v, 1) for v in ((a + xx.min() / f) / k, (u + yy.min() / f) / k, (xx.max() - xx.min()) / f / k, (yy.max() - yy.min()) / f / k)])
K.tilki(*n(1336, 216, 1564, 484), f=2)
nesne('civi', [(467, 497), (471, 486), (505, 465), (524, 457), (522, 449), (530, 446), (540, 452), (545, 464), (543, 474), (536, 475), (528, 468), (512, 478), (480, 496)], True)
nesne('kasik', [(728, 588), (727, 580), (742, 565), (779, 546), (781, 538), (790, 528), (805, 523), (816, 526), (819, 536), (815, 547), (802, 561), (784, 560), (752, 584), (736, 591)], True)
nesne('vida', [(1047.5, 535), (1053, 532), (1059, 531.5), (1068, 538), (1073, 547), (1072.5, 554), (1066, 558.5), (1057, 558), (1049, 566), (1036, 581), (1024, 585), (1019, 582), (1023, 570), (1035, 557), (1048, 545)])
nesne('bardak', [(879.5, 518), (884, 514.5), (905, 512.5), (926, 514.5), (931.5, 518), (926, 582), (918, 585.5), (905, 587), (893, 586), (885.5, 582)])
nesne('blok', [(631.5, 525), (662.5, 536), (662, 577), (633, 587), (601, 576), (601, 536.5)])
renkli('dino', 311, 503, 416, 589); renkli('kutu', 1126, 508, 1232, 590)
# --- fabrika
sat(544, 84, 1058, 141)
tekyan(728, 388, 932, 520, 723); tekyan(597, 308, 714, 366, 719); sat(462, 408, 698, 531)
sat(204, 456, 296, 536)
sat(1012, 455, 1130, 545)
for q in ((316, 503, 418, 558), (1122, 506, 1234, 558), (874, 510, 938, 558), (597, 522, 668, 558), (466, 525, 536, 558), (232, 530, 264, 558), (772, 522, 822, 558), (1040, 528, 1080, 558)): sat(*q, 3)
def kopya(x0, y0, x1, y1, dx): a, u, b, d, s = n(x0, y0, x1, y1, dx); K.im[u:d, a:b] = K.im[u:d, a + s:b + s]
kopya(502, 566, 580, 663, 141)                                          # elin altındaki bant ve makaralar
sat(312, 696, 634, 750); sat(670, 688, 834, 762); sat(858, 690, 994, 756); sat(616, 798, 1244, 862); sat(556, 868, 1044, 894)
sat(1026, 218, 1580, 364); sat(1320, 166, 1580, 220); sat(1320, 362, 1580, 786)
u, d = n(84)[0], n(900)[0]; s = cv2.resize(K.im[u:d], (2200, int((d - u) * 2200 / W)), interpolation=cv2.INTER_AREA); K.webp('fabrika', keskin(s, .2), q=88)
if len(sys.argv) > 1:
    t = Image.new('RGB', (1900, 1500), '#ff9ad5'); i = Image.open(K.OUT + 'fabrika.webp'); t.paste(i.resize((1900, i.height * 1900 // 2200)), (0, 0)); x = 0; y = 985
    for f in ('civi', 'kasik', 'vida', 'bardak', 'blok', 'dino', 'kutu', 'tilki'):
        q = Image.open(K.OUT + f + '.webp').convert('RGBA'); q.thumbnail((400, 250))
        if x + q.width > 1890: x = 0; y += 258
        t.paste(q, (x, y), q); x += q.width + 10
    t.save(sys.argv[1] + '/d16.png')
