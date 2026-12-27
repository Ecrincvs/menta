"""Ada sonu oyunları (Labirent, Fırlat, Kanat Çırp, Kaşif Koşusu): proje sahibinin tasarımlarından (docs/reference/*-referans.jpeg)
sahne, kapı, tabela ve karakter parçaları. Hareket eden parçalar ve yazılar silinir, sahnenin altı tamamlanır.
Koordinatlar 1500 px genişliğindeki görüntüye göredir. Çalıştır: python scripts/art/oyunlar-kirp.py"""
import os
import cv2
import numpy as np

K = os.path.join(os.path.dirname(__file__), '..', '..')
OUT = os.path.join(K, 'public', 'assets', 'art', 'oyun')
os.makedirs(OUT, exist_ok=True)


def ac(ad):
    im = cv2.imread(os.path.join(K, 'docs', 'reference', f'{ad}-referans.jpeg'))
    return im, im.shape[1] / 1500


def yaz(ad, x, q=88, en=None):
    if en and x.shape[1] > en:
        x = cv2.resize(x, (en, round(x.shape[0] * en / x.shape[1])), interpolation=cv2.INTER_AREA)
    cv2.imwrite(os.path.join(OUT, ad + '.webp'), x, [cv2.IMWRITE_WEBP_QUALITY, q])


def kirp(im, O, x0, y0, x1, y1):
    return im[round(y0 * O):round(y1 * O), round(x0 * O):round(x1 * O)].copy()


def kes(im, O, ad, kutu, kesin, degil=(), en=None, cevre=1.0, sil=None):
    """grabCut ile saydamlaştır. kesin / degil: çokgenler (kesin parça / kesin arka plan)"""
    x0, y0, x1, y1 = kutu
    p = kirp(im, O, *kutu)
    pts = lambda c: np.array([[(x - x0) * O, (y - y0) * O] for x, y in c], np.int32)
    m = np.full(p.shape[:2], cv2.GC_PR_FGD if cevre == 0 else cv2.GC_PR_BGD, np.uint8)
    for c in kesin:
        g = np.zeros(p.shape[:2], np.uint8)
        cv2.fillPoly(g, [pts(c)], 1)
        g = cv2.dilate(g, np.ones((int(9 * O),) * 2))
        m[(g > 0) & (m == cv2.GC_PR_BGD)] = cv2.GC_PR_FGD
    m[:2], m[-2:], m[:, :2], m[:, -2:] = 0, 0, 0, 0
    for c in kesin:
        cv2.fillPoly(m, [pts(c)], cv2.GC_FGD)
    for c in degil:
        cv2.fillPoly(m, [pts(c)], cv2.GC_BGD)
    cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 7, cv2.GC_INIT_WITH_MASK)
    f = np.isin(m, (1, 3)).astype(np.uint8)
    f = cv2.morphologyEx(f, cv2.MORPH_OPEN, np.ones((3, 3)))
    n, et, st, _ = cv2.connectedComponentsWithStats(f)
    f = (et == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8) * 255
    a = np.clip((cv2.GaussianBlur(f, (0, 0), 1.1).astype(np.float32) - 105) * 2.2, 0, 255).astype(np.uint8)
    if sil is not None:
        p = sil(p, x0, y0, O)
    ys, xs = np.where(a > 8)
    r = np.dstack([p, a])[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    yaz(ad, r, 90, en)
    return r


def elips(cx, cy, rx, ry, n=28):
    return [(cx + rx * np.cos(t), cy + ry * np.sin(t)) for t in np.linspace(0, 2 * np.pi, n, endpoint=False)]


def tabela_sil(ad, x0, yazi, O, kutu_x):
    """tabeladaki yazıyı siler: iki yandaki temiz sütunun dikey kesiti, tahtanın kavisini izleyerek araya yayılır"""
    yol = os.path.join(OUT, ad + '.webp')
    t = cv2.imread(yol, cv2.IMREAD_UNCHANGED).astype(np.float32)
    a, b = [int((v - kutu_x) * O) for v in yazi]
    xs = np.arange(a, b)
    dolu = t[..., 3] > 128
    ust = np.array([np.argmax(dolu[:, x]) for x in xs]); alt = np.array([len(dolu) - 1 - np.argmax(dolu[::-1, x]) for x in xs])
    def egri(v):
        k = np.ones(len(xs), bool)
        for _ in range(5):
            p = np.polyfit(xs[k], v[k], 4); f = np.abs(np.polyval(p, xs) - v); k = f < max(1.5, np.percentile(f[k], 85))
        return np.polyval(p, xs)
    ust, alt = egri(ust), egri(alt)
    n = 200
    kesit = lambda c, u, d: np.stack([np.interp(np.linspace(u, d, n), np.arange(len(t)), t[:, c - 3:c + 3, k].mean(1)) for k in range(3)], 1)
    L, R = kesit(a, ust[0], alt[0]), kesit(b, ust[-1], alt[-1])
    damar = cv2.GaussianBlur(np.random.default_rng(2).normal(0, 60, (n, len(xs))).astype(np.float32), (0, 0), sigmaX=38, sigmaY=1.3)
    for i, x in enumerate(xs):
        g = i / len(xs)
        kol = L * (1 - g) + R * g + damar[:, i:i + 1] * np.sin(np.linspace(0, np.pi, n))[:, None]
        y = np.arange(len(t))
        o = (y - ust[i]) / (alt[i] - ust[i])
        for k in range(3): t[:, x, k] = np.interp(o, np.linspace(0, 1, n), kol[:, k])
        t[:, x, 3] = np.clip(np.minimum(y - ust[i], alt[i] - y) + 0.5, 0, 1) * 255
    yaz(ad, np.clip(t, 0, 255).astype(np.uint8), 90)


def kose(p, yc):
    """yuvarlak çerçeveden kalan köşeleri komşu renkle doldurur"""
    h, w = p.shape[:2]
    m = np.full((h, w), 255, np.uint8)
    for a, b, c, d in ((yc, 0, w - yc, h), (0, yc, w, h - yc)): cv2.rectangle(m, (a, b), (c, d), 0, -1)
    for x in (yc, w - yc):
        for y in (yc, h - yc): cv2.circle(m, (x, y), yc - 3, 0, -1)
    return cv2.inpaint(p, m, 4, cv2.INPAINT_TELEA)


def tuylu(p, t):
    """kenarları t piksel içinde eriyen parça"""
    h, w = p.shape[:2]
    a = np.zeros((h, w), np.float32)
    a[t:-t, t:-t] = 1
    a = cv2.GaussianBlur(a, (0, 0), t / 2.2)
    return np.dstack([p, np.clip(a * 255, 0, 255).astype(np.uint8)])


def doku(im, O, kaynak, w, h, blok=92, bin_=30, tohum=5):
    """taş yol dokusu: temiz parçalardan en uyumlu blokları kesintisiz dikişle birleştirir"""
    r = np.random.default_rng(tohum)
    havuz = []
    for k in kaynak:
        p = kirp(im, O, *k).astype(np.float32)
        for y in range(0, p.shape[0] - blok, 9):
            for x in range(0, p.shape[1] - blok, 9):
                b = p[y:y + blok, x:x + blok]
                havuz += [b, b[:, ::-1]]
    havuz = np.array(havuz)
    ort = havuz.mean((0, 1, 2))
    havuz += (ort - havuz.mean((1, 2), keepdims=True)) * 0.75
    ad = blok - bin_
    ny, nx = -(-(h - bin_) // ad), -(-(w - bin_) // ad)
    c = np.zeros((ny * ad + bin_, nx * ad + bin_, 3), np.float32)
    for j in range(ny):
        for i in range(nx):
            y, x = j * ad, i * ad
            e = np.zeros(len(havuz))
            if i: e += ((havuz[:, :, :bin_] - c[y:y + blok, x:x + bin_]) ** 2).sum((1, 2, 3))
            if j: e += ((havuz[:, :bin_] - c[y:y + bin_, x:x + blok]) ** 2).sum((1, 2, 3))
            s = r.choice(np.argsort(e)[:6]) if i or j else r.integers(len(havuz))
            b = havuz[s]
            m = np.ones((blok, blok), np.float32)

            def dikis(fark):  # her satırda en ucuz geçiş
                E = fark.copy()
                for t in range(1, len(E)):
                    q = np.pad(E[t - 1], 1, constant_values=1e18)
                    E[t] += np.minimum(np.minimum(q[:-2], q[1:-1]), q[2:])
                yol = [int(np.argmin(E[-1]))]
                for t in range(len(E) - 2, -1, -1):
                    a = max(0, yol[-1] - 1)
                    yol.append(a + int(np.argmin(E[t, a:yol[-1] + 2])))
                return yol[::-1]
            if i:
                for t, v in enumerate(dikis(((b[:, :bin_] - c[y:y + blok, x:x + bin_]) ** 2).sum(2))): m[t, :v] = 0
            if j:
                for t, v in enumerate(dikis(((b[:bin_] - c[y:y + bin_, x:x + blok]) ** 2).sum(2).T)): m[:v, t] = 0
            m = cv2.GaussianBlur(m, (0, 0), 1.2)[..., None]
            if not i and not j: m[:] = 1
            c[y:y + blok, x:x + blok] = c[y:y + blok, x:x + blok] * (1 - m) + b * m
    return np.clip(c[:h, :w], 0, 255).astype(np.uint8)


def labirent():
    im, O = ac('labirent')
    P = lambda x0, y0, x1, y1: (145 + x0 / 2, 300 + y0 / 2, 145 + x1 / 2, 300 + y1 / 2)
    zemin = doku(im, O, [P(392, 505, 548, 765), P(985, 440, 1112, 765), P(1228, 600, 1366, 768), P(930, 105, 1112, 240), P(640, 440, 840, 560), P(1130, 706, 2090, 768), P(140, 118, 268, 262), P(1250, 160, 1400, 300)], 1200, 720)
    zemin = zemin[60:540, 200:1000]  # dört yana aynalanınca kesintisiz tekrar eder
    zemin = np.concatenate([zemin, zemin[:, ::-1]], 1)
    yaz('lab-zemin', np.concatenate([zemin, zemin[::-1]], 0), 74)
    yaz('lab-duvar-1', tuylu(kirp(im, O, *P(543, 146, 915, 262)), 9))
    yaz('lab-duvar-2', tuylu(kirp(im, O, *P(1350, 590, 2060, 712)), 9))
    yaz('lab-dikey-1', tuylu(kirp(im, O, *P(258, 150, 350, 408)), 9))
    yaz('lab-dikey-2', tuylu(kirp(im, O, *P(1968, 150, 2050, 300)), 9))
    yaz('lab-kose-1', tuylu(kirp(im, O, *P(4, 20, 170, 270)), 16))
    yaz('lab-kose-2', tuylu(kirp(im, O, *P(2040, 20, 2296, 290)), 16))
    yaz('lab-kose-3', tuylu(kirp(im, O, *P(2110, 640, 2296, 780)), 16))
    yaz('lab-kose-4', tuylu(kirp(im, O, *P(4, 668, 160, 780)), 16))
    for ad, x, y, alt in (('a', 157, 545, 88), ('b', 1300, 472, 106), ('c', 728, 635, 104)):  # kapılar
        g = lambda *c: [(145 + (x + a) / 2, 300 + (y + b) / 2) for a, b in c]
        kes(im, O, f'lab-kapi-{ad}', P(x - 92, y - 104, x + 92, y + 124), [g((-74, 80), (-76, -10), (-50, -58), (-22, -84), (22, -84), (50, -58), (76, -10), (74, 80), (44, 90), (30, alt), (-30, alt), (-44, 90))],
            [g((-92, -104), (-40, -104), (-66, -66), (-92, -20)), g((92, -104), (40, -104), (66, -66), (92, -20)), g((-92, -20), (-86, -20), (-86, 124), (-92, 124)), g((92, -20), (86, -20), (86, 124), (92, 124))])
    e = lambda *a: [(145 + x / 2, 300 + y / 2) for x, y in elips(*a)]
    kes(im, O, 'lab-kasif', P(366, 204, 526, 482), [e(446, 280, 58, 54), e(438, 365, 34, 40), e(396, 366, 12, 30), e(440, 410, 28, 22), e(480, 452, 16, 12), e(418, 445, 12, 12), e(496, 380, 14, 8)])
    kes(im, O, 'lab-ari', P(1510, 322, 1684, 496), [e(1562, 412, 34, 30), e(1622, 440, 34, 26), e(1596, 364, 10, 24), e(1640, 372, 26, 24)])
    kes(im, O, 'lab-bayrak', P(112, 262, 244, 438), [e(146, 340, 4, 60), e(148, 411, 22, 12), e(190, 322, 30, 20)])
    kes(im, O, 'tabela-labirent', (450, 8, 1000, 112), [[(505, 30), (720, 18), (935, 32), (935, 78), (720, 68), (505, 82)], [(462, 52), (500, 45), (525, 98), (464, 102)], [(985, 58), (945, 48), (920, 92), (985, 102)], elips(500, 38, 15, 14), elips(945, 33, 15, 14)])
    tabela_sil('tabela-labirent', 0, (527, 921), O, 455.5)


def kanat():
    im, O = ac('kanat')
    s = kirp(im, O, 193, 184, 1307, 688).astype(np.float32)
    H, W = s.shape[:2]
    q = lambda x, y: (int((x - 193) * O), int((y - 184) * O))
    def satir(x0, x1, y0, y1, p=8):
        a, b = q(x0, y0); c, d = q(x1, y1); a, b = max(a, 0), max(b, 0)
        sol = cv2.GaussianBlur(s[b:d, max(0, a - p):max(a, 1)].mean(1, keepdims=True), (1, 9), 0).reshape(-1, 1, 3)
        sag = cv2.GaussianBlur(s[b:d, c:c + p].mean(1, keepdims=True), (1, 9), 0).reshape(-1, 1, 3)
        t = np.linspace(0, 1, c - a)[None, :, None]
        s[b:d, a:c] = sol * (1 - t) + sag * t
    ref = s.copy()
    # sağdaki kapılar: gök düz renkle, çayır iki yanın geçişiyle
    gx, sx, ry = q(706, 0)[0], q(250, 0)[0], q(0, 236)[1]
    gok = ref[:, gx:gx + 12].mean(1, keepdims=True)
    ustu = ref[:ry, sx:sx + 12].mean(1, keepdims=True)
    gok[:ry] = ustu + (gok[ry + 4] - ustu[-1])
    gok = cv2.GaussianBlur(gok, (1, 41), 0).reshape(-1, 1, 3)
    m = np.zeros((H, W), np.float32)
    for x0, y0, x1, y1 in ((300, 184, 1200, 234), (712, 234, 1196, 604), (1100, 200, 1290, 300), (326, 376, 470, 424), (596, 488, 730, 604), (1180, 380, 1226, 604)):
        a, b = q(x0, y0); c, d = q(x1, y1); m[max(0, b):d, a:c] = 1
    m = cv2.copyMakeBorder(m, 60, 0, 0, 0, cv2.BORDER_REPLICATE)
    m = cv2.GaussianBlur(m, (0, 0), 11)[60:][..., None]
    s = s * (1 - m) + gok * m
    # kuş ve gölgesi
    a, b = q(356, 434); c, d = q(600, 604)
    m = np.zeros((H, W), np.float32); m[b:d, a:c] = 1; m = cv2.GaussianBlur(m, (0, 0), 10)[..., None]
    s = s * (1 - m) + gok * m
    eski = s.copy(); s[:] = ref; satir(806, 1186, 582, 688); satir(362, 592, 582, 660); alt = s.copy(); s[:] = eski
    k = np.clip((np.arange(H) - q(0, 589)[1]) / 4 + 0.5, 0, 1)[:, None, None]
    s = s * (1 - k) + alt * k
    yaz('kanat-sahne', kose(np.clip(s, 0, 255).astype(np.uint8), 62), 86, 1600)
    kes(im, O, 'kus', (360, 432, 590, 618), [elips(496, 500, 38, 42), elips(488, 555, 32, 28), [(376, 456), (440, 505), (460, 545), (410, 540), (384, 500)], [(576, 462), (578, 490), (545, 545), (538, 520)], [(395, 576), (440, 560), (425, 588)], [(446, 592), (456, 590), (452, 606), (443, 606)], [(478, 592), (486, 590), (482, 606), (473, 606)]], en=420)
    kes(im, O, 'tabela-kanat', (572, 18, 928, 138), [[(592, 50), (680, 38), (820, 38), (908, 50), (896, 118), (820, 104), (680, 104), (604, 118)]])
    tabela_sil('tabela-kanat', 0, (611, 891), O, 583)


def firlat():
    im, O = ac('firlat')
    s = im.astype(np.float32)
    X = lambda v: int(v * O)
    # uçuş noktaları: göğün düz rengiyle
    m = np.zeros(im.shape[:2], np.uint8)
    yol = np.array([[X(x), X(y)] for x, y in ((412, 492), (470, 442), (515, 412), (564, 384), (640, 350), (740, 318), (850, 301), (985, 298))], np.int32)
    cv2.polylines(m, [yol], False, 255, X(34))
    for x, y in ((797, 281), (919, 268), (852, 327), (924, 332), (613, 392), (525, 378), (435, 436), (833, 274), (657, 366)):
        cv2.circle(m, (X(x), X(y)), X(12), 255, -1)
    m = cv2.dilate(m, np.ones((X(30),) * 2))
    bolge = s[:, X(180):X(970)].copy(); bolge[m[:, X(180):X(970)] > 0] = np.nan
    gok = np.nanmedian(bolge, axis=1).astype(np.float32)
    yy = np.linspace(-1, 1, X(330))  # bulutlara takılmayan düzgün gök geçişi
    for c in range(3): gok[X(215):X(545), c] = np.polyval(np.polyfit(yy, gok[X(215):X(545), c], 3), yy)
    gok = gok.reshape(-1, 1, 3)
    k = cv2.GaussianBlur(m, (0, 0), 12).astype(np.float32)[..., None] / 255
    s = s * (1 - k) + gok * k
    # sağ (hedef tabelaları) ve sol alt (kaşif, sapan): temiz komşu bölgenin aynası
    def ayna(x0, x1, eksen, y0, y1, gec):
        nonlocal s
        yeni = s.copy()
        xs = np.arange(X(x0), X(x1))
        kay = np.clip(2 * X(eksen) - xs, 0, im.shape[1] - 1)
        yeni[X(y0):X(y1), xs] = s[X(y0):X(y1), kay]
        a = np.zeros(im.shape[:2], np.float32); a[X(y0):X(y1), X(x0):X(x1)] = 1
        a = cv2.GaussianBlur(a, (0, 0), gec)[..., None]
        s = s * (1 - a) + yeni * a
    ayna(972, 1345, 972, 200, 745, 2)
    ayna(150, 446, 446, 404, 745, 7)
    p = kirp(s, O, 172, 218, 1328, 732)
    p[:X(9)] = p[X(9)]
    yaz('firlat-sahne', kose(np.clip(p, 0, 255).astype(np.uint8), 40), 86, 1600)
    kes(im, O, 'sapan', (296, 480, 440, 700), [[(312, 500), (332, 498), (344, 545), (374, 574), (388, 540), (384, 494), (404, 494), (402, 560), (390, 600), (394, 684), (368, 684), (364, 600), (326, 550)], [(414, 512), (430, 508), (418, 530)], [(406, 590), (424, 582), (410, 610)]],
        [[(296, 540), (318, 552), (352, 598), (362, 640), (352, 700), (296, 700)], [(344, 515), (378, 508), (380, 536), (372, 562), (352, 548)], [(338, 512), (349, 545), (366, 572), (378, 545), (378, 512)], [(398, 598), (408, 594), (406, 575), (412, 560), (402, 560)], [(400, 622), (414, 612), (440, 618), (440, 700), (400, 700)], [(296, 480), (308, 480), (308, 540), (296, 540)]])
    kes(im, O, 'kasif-sapan', (196, 492, 356, 664), [elips(248, 545, 36, 34), elips(265, 592, 22, 22), elips(240, 607, 12, 20), [(280, 615), (330, 612), (336, 624), (300, 630)], [(286, 632), (315, 640), (318, 652), (280, 636)], [(272, 585), (312, 570), (314, 580), (280, 600)]],
        [[(300, 492), (356, 492), (356, 590), (326, 574), (318, 556), (296, 560)], [(284, 640), (300, 646), (304, 654), (284, 664)]])
    for ad, y in (('pembe', 230), ('mavi', 379), ('yesil', 528)):
        def sil(p, x0, y0, O, y=y):
            q = lambda a, b: (int((a - x0) * O), int((b - y0) * O))
            a, b = q(1084, y + 17); c, d = q(1214, y + 120)
            t = np.linspace(0, 1, c - a)[None, :, None]
            sol, sag = p[b:d, a - 5:a].astype(np.float32).mean(1, keepdims=True), p[b:d, c:c + 5].astype(np.float32).mean(1, keepdims=True)
            p[b:d, a:c] = np.clip(sol * (1 - t) + sag * t, 0, 255)
            return p
        kes(im, O, f'hedef-{ad}', (978, y - 6, 1320, y + 144), [[(996, y + 4), (1302, y + 4), (1310, y + 14), (1310, y + 124), (1302, y + 134), (996, y + 134), (989, y + 124), (989, y + 14)]],
            [[(1000, y + 141), (1300, y + 141), (1300, y + 144), (1000, y + 144)], [(1000, y - 6), (1300, y - 6), (1300, y - 3), (1000, y - 3)]], sil=sil)
    kes(im, O, 'tabela-firlat', (560, 10, 940, 102), [[(585, 42), (650, 26), (750, 20), (850, 26), (915, 42), (915, 80), (890, 90), (750, 78), (610, 90), (585, 80)], [(578, 30), (592, 26), (596, 38), (580, 44)], [(908, 26), (920, 30), (920, 44), (906, 38)]])
    tabela_sil('tabela-firlat', 0, (609, 890), O, 573)


def kosu():
    im, O = ac('kosu')
    X = lambda v: int(round(v * O))
    s = im.astype(np.float32)
    Hh, Ww = im.shape[:2]
    acik = lambda y: 0.786 * (y - 268)  # y satırında iki şerit arası (1500'lük ölçek)
    ys, xs = np.mgrid[0:Hh, 0:Ww].astype(np.float32)
    xo, yo = xs / O, ys / O
    # kaşif: aynı satırda sağdaki şeridin aynı yeri
    def uygula(m, mx, my, t=3):
        nonlocal s
        yeni = cv2.remap(s, (mx * O).astype(np.float32), (my * O).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), t)[..., None]
        s = s * (1 - a) + yeni * a
    # orta şerit baştan başa sağ şeritten gelir: dikiş çim şeritlerin kenarına denk düşer
    uygula((np.abs(xo - 650) < 0.36 * acik(yo)) & (yo > 484), xo + acik(yo), yo, 5)
    # kapıların arkası: yolun kendisi ufka doğru küçülerek sürer
    m = (xo > 396) & (xo < 906) & (yo > 398) & (yo < 496)
    ky = 500 + (496 - yo) * 0.9
    uygula(m, 650 + (xo - 650) * acik(ky) / np.maximum(20, acik(yo)), ky, 4)
    kenar = (np.abs(xo - 650) > 1.62 * acik(yo) + 6) & m
    uygula(kenar & (xo < 650), 792 - xo, yo, 3)
    uygula(kenar & (xo > 650), 1812 - xo, yo, 3)
    # ufuk ve ağaç tepeleri: proje sahibinin temiz orman görselinden (yilan-arka-plan)
    orman = cv2.imread(os.path.join(K, 'docs', 'reference', 'yilan-arka-plan.jpeg'))
    R = orman.shape[1] / 2464
    def koy(kaynak, hedef, t):
        nonlocal s
        a, b, c, d = [int(v * R) for v in kaynak]; e, f, g, h = [X(v) for v in hedef]
        yeni = s.copy(); yeni[f:h, e:g] = cv2.resize(orman[b:d, a:c], (g - e, h - f), interpolation=cv2.INTER_AREA)
        al = np.zeros((Hh, Ww), np.float32); al[f + t * 2:h - t * 2, e + t * 2:g - t * 2] = 1
        al = cv2.GaussianBlur(al, (0, 0), t)[..., None]
        s = s * (1 - al) + yeni * al
    koy((700, 560, 1640, 800), (380, 286, 922, 424), 9)
    koy((60, 0, 2440, 330), (100, 170, 1200, 326), 7)
    # köşe düğmeleri: yanındaki toprak
    uygula((xo > 158) & (xo < 242) & (yo > 606) & (yo < 690), 484 - xo, yo, 8)
    uygula((xo > 1058) & (xo < 1142) & (yo > 606) & (yo < 690), 2116 - xo, yo, 8)
    p = kose(kirp(np.clip(s, 0, 255).astype(np.uint8), O, 153, 212, 1147, 696), 62)
    yaz('kosu-sahne', p, 84, 1500)
    # dik ekran: yer yukarıdan bakılıyormuş gibi uzar; çitler ve ayçiçekleri kendi oranında geri konur
    W, H = 900, 1000
    ufuk, U = 260, 0.36
    yy = np.arange(H) / H
    ky = np.where(yy < U, 60 + yy / U * (ufuk - 60), ufuk + (yy - U) / (1 - U) * (484 - ufuk))
    mx, my = np.meshgrid(np.arange(W, dtype=np.float32) * p.shape[1] / W, (ky * O).astype(np.float32))
    dik = cv2.remap(p, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    yaz('kosu-sahne-dik', dik, 82)
    kes(im, O, 'kosu-kasif', (584, 486, 712, 686), [elips(656, 540, 38, 34), elips(658, 595, 24, 26), elips(620, 588, 14, 22), elips(652, 628, 22, 14), elips(606, 638, 10, 12), elips(676, 664, 14, 10), elips(692, 585, 7, 7), elips(620, 565, 12, 6)],
        [[(600, 668), (650, 668), (650, 686), (600, 686)], [(664, 678), (712, 678), (712, 686), (664, 686)], [(686, 602), (700, 598), (700, 630), (690, 626), (682, 612)]])
    # kapılar: yalnız çerçeve (içi ve yazı tabelası uygulamada çizilir)
    for ad, kutu, ic in (('pembe', (402, 322, 564, 486), (429, 541)), ('yesil', (736, 322, 898, 486), (764, 868))):
        cx = (ic[0] + ic[1]) / 2; w = (ic[1] - ic[0]) / 2
        kemer = lambda rw, ust, alt: [(cx - rw, alt), (cx - rw, ust + rw * 0.8)] + [(cx - rw * np.cos(t), ust + rw * 0.8 - rw * 0.8 * np.sin(t)) for t in np.linspace(0, np.pi, 20)] + [(cx + rw, ust + rw * 0.8), (cx + rw, alt)]
        p = kirp(im, O, *kutu)
        z = lambda c: np.array([[(x - kutu[0]) * O, (y - kutu[1]) * O] for x, y in c], np.int32)
        mm = np.zeros(p.shape[:2], np.uint8)
        cv2.fillPoly(mm, [z(kemer(w + 17, 332, 481))], 255)
        cv2.fillPoly(mm, [z(kemer(w + 1, 352, 490))], 0)
        a = cv2.GaussianBlur(mm, (0, 0), 2.6)
        ic_m = np.zeros(p.shape[:2], np.uint8); cv2.fillPoly(ic_m, [z(kemer(w + 1, 352, 490))], 255)
        a[ic_m > 0] = np.minimum(a[ic_m > 0], 120)
        yaz(f'gecit-{ad}', np.dstack([p, a]), 90)
    p = kirp(im, O, 570, 358, 730, 486)
    a = np.zeros(p.shape[:2], np.float32)
    for x in (581, 719):
        a[X(4):X(123), X(x - 8 - 570):X(x + 8 - 570)] = 1
    yaz('gecit-mavi', np.dstack([p, np.clip(cv2.GaussianBlur(a, (0, 0), 1.3) * 255, 0, 255).astype(np.uint8)]), 90)
    kes(im, O, 'cicek-sol', (362, 18, 426, 106), [elips(407, 38, 12, 12), elips(403, 76, 12, 12), [(370, 70), (392, 62), (392, 76)], [(376, 88), (394, 84), (384, 98)], [(384, 40), (394, 38), (392, 50)]], [[(417, 18), (426, 18), (426, 106), (417, 106)]])
    kes(im, O, 'cicek-sag', (840, 14, 898, 102), [elips(860, 38, 12, 12), elips(860, 74, 12, 12), [(874, 60), (890, 66), (874, 76)], [(870, 88), (884, 92), (874, 98)]], [[(840, 14), (849, 14), (849, 102), (840, 102)], [(872, 98), (898, 90), (898, 102), (872, 102)]])


if __name__ == '__main__':
    import sys
    for ad in sys.argv[1:] or ('labirent', 'kanat', 'firlat', 'kosu'):
        globals()[ad]()
