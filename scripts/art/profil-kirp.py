"""Profil sayfası resimleri: docs/reference/profil-referans.png → public/assets/art/profil/*.webp
Kart köşeleri ve başların yanındaki çizgiler/lekeler zemin rengiyle doldurulur (proje sahibi 2026-12-23: çizgiler kalksın)."""
import cv2, numpy as np, os, sys
im = cv2.imread('docs/reference/profil-referans.png')
CIKTI = sys.argv[1] if len(sys.argv) > 1 else 'public/assets/art/profil'
os.makedirs(CIKTI, exist_ok=True)

def buyut(k, kat=2):
    k = cv2.resize(k, None, fx=kat, fy=kat, interpolation=cv2.INTER_LANCZOS4)
    return cv2.addWeighted(k, 1.6, cv2.GaussianBlur(k, (0, 0), 2.0), -0.6, 0)

# ad: (x0, y0, x1, y1), silinecek dikdörtgenler (x0, y0, x1, y1)
KART = {
    'okullu':    ((437, 383, 636, 560), [(588, 383, 636, 422), (446, 484, 473, 520), (602, 452, 630, 492)]),
    'muzikci':   ((671, 382, 873, 561), [(674, 410, 701, 448), (832, 400, 866, 442)]),
    'kitapsever':((902, 382, 1103, 561), [(1062, 452, 1098, 494), (1057, 400, 1100, 440), (906, 420, 922, 480), (906, 484, 940, 520)]),
    'sapkali':   ((1133, 382, 1337, 561), [(1137, 398, 1170, 440), (1296, 440, 1332, 490)]),
    'astronot':  ((1370, 382, 1575, 561), []),
    'ressam':    ((436, 593, 641, 769), [(596, 616, 638, 672)]),
    'gezgin':    ((674, 593, 875, 769), []),
    'bilimci':   ((905, 593, 1105, 769), [(1054, 622, 1104, 682)]),
    'sporcu':    ((1137, 593, 1339, 769), [(1141, 678, 1176, 712), (1294, 632, 1330, 670)]),
    'dogasever': ((1371, 593, 1582, 769), []),
}
for ad, ((x0, y0, x1, y1), sil) in KART.items():
    k = im[y0:y1, x0:x1].copy(); h, w = k.shape[:2]; m = np.zeros((h, w), np.uint8)
    r = 44
    for sx in (0, 1):
        for sy in (0, 1):
            cx, cy = (w - r if sx else r), (h - r if sy else r)
            q = np.zeros((h, w), np.uint8); q[(cy if sy else 0):(h if sy else cy), (cx if sx else 0):(w if sx else cx)] = 255
            cv2.circle(q, (cx, cy), r - 3, 0, -1); m |= q
    for a, b, c, d in sil:  # yalnız çizginin kendisi: koyu saça ve düz zemine dokunulmaz
        p = k[b - y0:d - y0, a - x0:c - x0].astype(int); acik = p.max(axis=2) > 175
        zemin = np.median(p[acik], axis=0)
        if (a, b) == (588, 383): zemin = np.median(im[395:425, 446:468].reshape(-1, 3), axis=0); acik[:] = True  # onay dairesi
        cizgi = ((np.abs(p - zemin).max(axis=2) > 7) & acik).astype(np.uint8)
        cizgi = cv2.dilate(cizgi, np.ones((5, 5), np.uint8)).astype(bool) & (p.max(axis=2) > 150)
        if (a, b) == (588, 383): cizgi[:] = p.max(axis=2) > 150
        p[cizgi] = zemin; k[b - y0:d - y0, a - x0:c - x0] = p
    m[:2] = m[-1:] = 255; m[:, :2] = m[:, -2:] = 255
    k = cv2.inpaint(k, m, 4, cv2.INPAINT_TELEA)
    yum = cv2.GaussianBlur(k, (0, 0), 5); g = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), np.uint8)), (0, 0), 1.5)[..., None] / 255.0
    k = (k * (1 - g) + yum * g).astype(np.uint8)
    cv2.imwrite(f'{CIKTI}/{ad}.webp', buyut(k), [cv2.IMWRITE_WEBP_QUALITY, 90])

def ayir(ad, x0, y0, x1, y1, on, arka):
    k = im[y0:y1, x0:x1].copy(); m = np.full(k.shape[:2], cv2.GC_PR_BGD, np.uint8)
    for p in on: cv2.fillPoly(m, [np.array(p) - (x0, y0)], cv2.GC_PR_FGD)
    for p in arka: cv2.fillPoly(m, [np.array(p) - (x0, y0)], cv2.GC_BGD)
    cv2.grabCut(k, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
    a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
    n, l, s, _ = cv2.connectedComponentsWithStats(a); a = np.isin(l, [i for i in range(1, n) if s[i, 4] > 150]).astype(np.uint8) * 255
    a = cv2.GaussianBlur(cv2.resize(a, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC), (0, 0), 1.0)
    a = np.clip((a.astype(np.float32) - 100) * 255 / 120, 0, 255).astype(np.uint8)
    cv2.imwrite(f'{CIKTI}/{ad}.webp', np.dstack([buyut(k), a]), [cv2.IMWRITE_WEBP_QUALITY, 90])

# yan menünün kitapları ve bitkisi
ayir('kitaplar', 46, 708, 332, 856,
  [[(142,800),(155,760),(200,748),(294,755),(296,795),(324,800),(324,850),(240,852),(145,845)], [(52,790),(80,745),(110,715),(125,720),(132,790),(104,846),(88,846)]],
  [[(130,708),(332,708),(332,745),(130,740)], [(300,745),(332,745),(332,795),(300,790)]])

# ---- telefon referansı (docs/reference/profil-telefon-referans.png): ilk altı resim burada daha büyük ve net
im = cv2.imread('docs/reference/profil-telefon-referans.png')
OLCEK = im.shape[1] / 977
if abs(OLCEK - 1) > 0.01: im = cv2.resize(im, (977, round(im.shape[0] / OLCEK)), interpolation=cv2.INTER_AREA)
NET = {  # ad: kutu, köşe yarıçapı, düz zemine çevrilecek yerler
    'okullu':     ((141, 745, 461, 974), 46, [(141, 825, 206, 915), (398, 745, 461, 790), (141, 745, 160, 762), (141, 950, 162, 974), (436, 945, 461, 974), (450, 745, 461, 974)]),
    'muzikci':    ((507, 734, 847, 982), 50, []),
    'kitapsever': ((133, 1010, 467, 1251), 50, []),
    'sapkali':    ((507, 1010, 847, 1251), 50, []),
    'astronot':   ((133, 1280, 467, 1532), 50, []),
    'ressam':     ((507, 1280, 847, 1532), 50, [(755, 1315, 822, 1392)]),
}
for ad, ((x0, y0, x1, y1), r, sil) in NET.items():
    k = im[y0:y1, x0:x1].copy(); h, w = k.shape[:2]
    zemin = np.median(k[int(h * .30):int(h * .36), 3:12].reshape(-1, 3), axis=0) if ad != 'okullu' else np.median(k[8:30, 60:75].reshape(-1, 3), axis=0)
    for a, b, c, d in sil: k[b - y0:d - y0, a - x0:c - x0] = zemin
    m = np.zeros((h, w), np.uint8)
    for sx in (0, 1):
        for sy in (0, 1):
            cx, cy = (w - r if sx else r), (h - r if sy else r)
            q = np.zeros((h, w), np.uint8); q[(cy if sy else 0):(h if sy else cy), (cx if sx else 0):(w if sx else cx)] = 255
            cv2.circle(q, (cx, cy), r - 4, 0, -1); m |= q
    acik = k.min(axis=2) > 225  # yalnız kartın beyazı doldurulur, çocuğa dokunulmaz
    m = cv2.dilate((acik & (m > 0)).astype(np.uint8) * 255, np.ones((7, 7), np.uint8)) & m
    k = cv2.inpaint(k, m, 5, cv2.INPAINT_TELEA)
    cv2.imwrite(f'{CIKTI}/{ad}.webp', buyut(k), [cv2.IMWRITE_WEBP_QUALITY, 90])

# üstteki kitaplar + yapraklar, alt köşelerdeki yapraklar
ayir('kitap-ust', 688, 30, 926, 160,
  [[(722,75),(842,72),(845,108),(855,115),(850,145),(700,140),(700,110),(722,105)], [(820,40),(845,45),(865,75),(912,45),(905,95),(912,125),(880,136),(850,120),(842,75)]],
  [[(688,30),(810,30),(810,64),(688,72)], [(688,152),(926,152),(926,160),(688,160)]])
def yesil(ad, x0, y0, x1, y1):
    k = im[y0:y1, x0:x1].copy(); s = k.astype(int); a = ((s[..., 1] - s[..., 0] > 38) & (s[..., 1] > 90)).astype(np.uint8) * 255
    a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, l, st, _ = cv2.connectedComponentsWithStats(a); a = np.isin(l, [i for i in range(1, n) if st[i, 4] > 900]).astype(np.uint8) * 255
    a = cv2.GaussianBlur(cv2.resize(a, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC), (0, 0), 1.2)
    a = np.clip((a.astype(np.float32) - 110) * 255 / 110, 0, 255).astype(np.uint8)
    cv2.imwrite(f'{CIKTI}/{ad}.webp', np.dstack([buyut(k), a]), [cv2.IMWRITE_WEBP_QUALITY, 90])
yesil('yaprak-sol', 0, 1320, 190, im.shape[0])
yesil('yaprak-sag', 852, 1435, 977, im.shape[0])
