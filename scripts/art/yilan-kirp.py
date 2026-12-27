"""Yılan (Solucan) oyunu parçaları: proje sahibinin tasarımından (docs/reference/yilan-referans.jpeg) kesilir.
Koyu dış çizgili parçalar grabCut ile saydamlaştırılır; zemin kareleri, köşe taşları ve tabela uçları ayrıca hazırlanır.
Çalıştır: python scripts/art/yilan-kirp.py"""
import os
import cv2
import numpy as np

K = os.path.join(os.path.dirname(__file__), '..', '..')
OUT = os.path.join(K, 'public', 'assets', 'art', 'yilan')
os.makedirs(OUT, exist_ok=True)
im = cv2.imread(os.path.join(K, 'docs', 'reference', 'yilan-referans.jpeg'))
O = im.shape[1] / 2464  # koordinatlar 2464 px genişliğe göre


def yaz(ad, x, q=90):
    cv2.imwrite(os.path.join(OUT, ad + '.webp'), x, [cv2.IMWRITE_WEBP_QUALITY, q])


def kes(ad, x0, y0, x1, y1, cekirdek, sinir=None):
    """cekirdek: kesin parça olan elips(ler) (cx, cy, rx, ry)"""
    a = [int(v * O) for v in (x0, y0, x1, y1)]
    p = im[a[1]:a[3], a[0]:a[2]]
    m = np.full(p.shape[:2], cv2.GC_PR_BGD, np.uint8)
    m[:3], m[-3:], m[:, :3], m[:, -3:] = 0, 0, 0, 0
    for cx, cy, rx, ry in cekirdek:
        c = (int((cx - x0) * O), int((cy - y0) * O))
        cv2.ellipse(m, c, (int(rx * O * 1.25), int(ry * O * 1.25)), 0, 0, 360, cv2.GC_PR_FGD, -1)
    for cx, cy, rx, ry in cekirdek:
        c = (int((cx - x0) * O), int((cy - y0) * O))
        cv2.ellipse(m, c, (int(rx * O * 0.85), int(ry * O * 0.85)), 0, 0, 360, cv2.GC_FGD, -1)
    cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
    f = np.isin(m, (1, 3)).astype(np.uint8)
    n, et, st, _ = cv2.connectedComponentsWithStats(f)
    f = (et == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8)
    kon, _ = cv2.findContours(f, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    f = cv2.drawContours(np.zeros_like(f), kon, -1, 255, -1)
    alfa = cv2.GaussianBlur(f, (0, 0), 1.1)
    alfa = np.clip((alfa.astype(np.float32) - 110) * 2.2, 0, 255).astype(np.uint8)
    if sinir:  # komşu halkanın artığı: yalnız bu elips(ler)in içi kalsın
        b = np.zeros_like(alfa)
        for cx, cy, rx, ry in sinir:
            cv2.ellipse(b, (int((cx - x0) * O * 16), int((cy - y0) * O * 16)), (int(rx * O * 16), int(ry * O * 16)), 0, 0, 360, 255, -1, cv2.LINE_AA, 4)
        alfa = np.minimum(alfa, b)
    ys, xs = np.where(alfa > 8)
    r = np.dstack([p, alfa])[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    yaz(ad, r)
    print(ad, r.shape)


if __name__ == '__main__':
    kes('bas', 736, 728, 884, 890, [(810, 824, 62, 54), (786, 758, 10, 16), (840, 756, 10, 14)],
        [(812, 822, 66.5, 62), (815, 752, 48, 26)])
    kes('govde', 460, 792, 542, 886, [(501, 838, 36, 37)], [(501.5, 838, 37, 38.5)])
    kes('elma', 2022, 975, 2146, 1105, [(2085, 1050, 50, 46), (2112, 995, 14, 10), (2084, 998, 5, 12)])
    kes('yaban', 756, 884, 872, 1006, [(814, 948, 46, 46), (833, 912, 20, 14)])
    kes('armut', 1846, 558, 1956, 696, [(1900, 640, 42, 46), (1915, 595, 20, 20), (1933, 574, 7, 9)])
    for ad, x, y in (('yaprak-y', 996, 743), ('yaprak-t', 1176, 743), ('yaprak-s', 270, 946)):
        kes(ad, x - 40, y - 40, x + 40, y + 40, [(x + 3, y - 3, 22, 20)])
    kes('yonca', 236, 706, 292, 770, [(254, 734, 20, 18)])
    kes('papatya', 2108, 718, 2156, 760, [(2132, 739, 17, 13)])
    kes('ilerleme-1', 984, 1440, 1048, 1492, [(1016, 1465, 22, 11)])
    kes('ilerleme-2', 1050, 1444, 1090, 1486, [(1070, 1465, 11, 11)])

    # --- oyun tahtası: 12 x 7 kare; üstünde parça olan kareler aynı renkteki temiz karelerle kapatılır
    SX = np.linspace(180, 2354, 13)
    SY = np.array([491, 591, 692, 795, 896, 998, 1100, 1202.0])
    t = im[int(488 * O):int(1204 * O), int(180 * O):int(2354 * O)].astype(np.float32)
    ham = t.copy()
    gx, gy = (SX - 180) * O, (SY - 488) * O
    dolu = [(c, r) for r in (0, 1) for c in (3, 4, 5, 6, 7)] + [(8, 0)] + [(c, 2) for c in (4, 5, 7, 8, 9)] + [(8, 1), (9, 1), (9, 0), (10, 1), (10, 2)]
    dolu += [(c, r) for r in (2, 3) for c in (0, 1, 2, 3)] + [(c, r) for r in (4, 5) for c in (2, 3)] + [(0, 4), (3, 4), (4, 4), (4, 3)]
    dolu += [(c, r) for r in (4, 5) for c in (8, 9, 10)] + [(9, 6), (10, 6), (11, 6), (10, 4)]
    for c, r in dolu:
        kaynak = [(a, b) for b in (3, 4, 5) for a in (5, 6, 7) if (a + b) % 2 == (c + r) % 2 and (a, b) != (c, r)]
        a, b = kaynak[(c * 3 + r) % len(kaynak)]
        w, h, p = int(gx[c + 1] - gx[c]), int(gy[r + 1] - gy[r]), 12
        yama = cv2.remap(ham, *np.meshgrid(np.arange(-p, w + p, dtype=np.float32) + np.float32(gx[a]), np.arange(-p, h + p, dtype=np.float32) + np.float32(gy[b])), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        al = np.zeros(yama.shape[:2], np.float32)
        al[p // 2:-p // 2, p // 2:-p // 2] = 1
        al = cv2.GaussianBlur(al, (0, 0), 2.5)
        x0, y0 = int(gx[c]) - p, int(gy[r]) - p
        X0, Y0, X1, Y1 = max(0, x0), max(0, y0), min(t.shape[1], x0 + yama.shape[1]), min(t.shape[0], y0 + yama.shape[0])
        al = al[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0, None]
        t[Y0:Y1, X0:X1] = t[Y0:Y1, X0:X1] * (1 - al) + yama[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0] * al
    e = 9  # kenarda kalan çerçeve gölgesi
    t[:e], t[-e:], t[:, :e], t[:, -e:] = t[e], t[-e - 1], t[:, e:e + 1], t[:, -e - 1:-e]
    yaz('tahta', cv2.resize(np.clip(t, 0, 255).astype(np.uint8), (1440, 474), interpolation=cv2.INTER_AREA), 84)

    # --- orman: proje sahibinin temiz arka plan görseli; dik ekran için ayrı kırpım
    ar = cv2.imread(os.path.join(K, 'docs', 'reference', 'yilan-arka-plan.jpeg'))
    yaz('orman', cv2.resize(ar, (1920, 1173), interpolation=cv2.INTER_AREA), 82)
    yaz('orman-dik', cv2.resize(ar[:, 300:1269], (900, 1453), interpolation=cv2.INTER_AREA), 80)

    # --- ahşap tabela: çiçekli iki uç + düz orta (yazı ve yıldızlar silinir)
    x0, y0, x1, y1 = [int(v * O) for v in (722, 36, 1748, 212)]
    p = im[y0:y1, x0:x1].copy()
    m = np.full(p.shape[:2], cv2.GC_PR_BGD, np.uint8)
    m[:, :2], m[:, -2:], m[:2], m[-2:] = 0, 0, 0, 0
    q = lambda x, y: (int((x - 722) * O), int((y - 36) * O))
    cv2.rectangle(m, q(800, 76), q(1672, 194), cv2.GC_FGD, -1)
    for poly in ([(745, 86), (790, 95), (784, 120), (757, 118)], [(732, 134), (785, 122), (782, 154), (745, 150)], [(755, 190), (764, 160), (788, 158), (788, 178)],
                 [(1712, 90), (1690, 100), (1684, 124), (1708, 116)], [(1738, 134), (1696, 124), (1694, 150), (1722, 148)], [(1714, 188), (1700, 160), (1686, 160), (1690, 180)]):
        cv2.fillPoly(m, [np.array([q(*v) for v in poly])], cv2.GC_FGD)
    for x, y in ((803, 88), (1656, 84)):
        cv2.circle(m, q(x, y), int(20 * O), cv2.GC_FGD, -1)
    for x, y in ((787, 133), (1683, 134)):  # pembe çiçekler
        cv2.circle(m, q(x, y), int(13 * O), cv2.GC_FGD, -1)
    cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
    f = np.isin(m, (1, 3)).astype(np.uint8)
    f = cv2.morphologyEx(f, cv2.MORPH_OPEN, np.ones((3, 3)))
    n, et, st, _ = cv2.connectedComponentsWithStats(f)
    f = (et == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8) * 255
    alfa = np.clip((cv2.GaussianBlur(f, (0, 0), 1.1).astype(np.float32) - 110) * 2.2, 0, 255)
    sut = p[:, q(969, 0)[0]:q(975, 0)[0]].astype(np.float32).mean(1, keepdims=True)
    ust, alt = q(0, 90)[1], q(0, 178)[1]
    for a0, a1 in ((808, 966), (1500, 1664)):
        bol = p[ust:alt, q(a0, 0)[0]:q(a1, 0)[0]]
        yer = np.zeros(bol.shape[:2], np.float32)
        yer[8:-8, 8:-8] = 1
        yer = cv2.GaussianBlur(yer, (0, 0), 3)[..., None]
        yesil = (bol[..., 1].astype(int) > bol[..., 2].astype(int) + 6)[..., None]  # sarmaşık kalsın
        yesil = cv2.dilate(yesil.astype(np.uint8), np.ones((7, 7)))[..., None]
        yer = yer * (1 - yesil)
        bol[:] = np.clip(bol * (1 - yer) + sut[ust:alt] * yer, 0, 255)
    p = np.dstack([p, alfa.astype(np.uint8)])
    son = np.concatenate([p[:, :q(920, 0)[0]], np.repeat(p[:, q(971, 0)[0]:q(972, 0)[0]], 40, 1), p[:, q(1550, 0)[0]:]], 1)
    yaz('tabela', son)
    print('tabela', son.shape, 'sol', q(920, 0)[0], 'sag', p.shape[1] - q(1550, 0)[0])
