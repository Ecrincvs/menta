"""Üyelik kartlarının üst resimleri ve köşe çalıları: docs/reference/uyelik-referans-2.png (proje sahibinin görseli) → public/assets/art/giris/{uye-*,cali-*}.webp
Kaynaklar görselin yerelde Real-ESRGAN ile 4 kat netleştirilmiş parçalarıdır (…-kartlar-4x: dört resim, …-cali-4x: üst sol, üst sağ, alt sağ köşe).
Yuvarlak köşeler, çizili simge dairesi ve yazı paneli doldurulur; onları uygulama kendisi çizer."""
import cv2, numpy as np
R = 'docs/reference/uyelik-referans-2-'; O = 'public/assets/art/giris/'
yaz = lambda ad, a: cv2.imwrite(O + ad + '.webp', a, [cv2.IMWRITE_WEBP_QUALITY, 88])
im = cv2.imread(R + 'kartlar-4x.webp')
for i, (ad, w) in enumerate({'ogrenci': 1504, 'ogretmen': 1496, 'veli': 1496, 'sinif': 1496}.items()):
    k = im[8:, i * 1520 + 6:i * 1520 + w - 6].copy(); h, w = k.shape[:2]; m = np.zeros((h, w), np.uint8); r = 150
    for x0, cx in ((0, r), (w - r, w - r)):
        q = np.zeros((h, w), np.uint8); q[:r, x0:x0 + r] = 255; cv2.circle(q, (cx, r), r - 14, 0, -1); m |= q
    cv2.circle(m, (w // 2, 734 - 8), 198, 255, -1)
    q = np.zeros((h, w), np.uint8); q[786 - 8:] = 255  # yazı paneli: köşelerinde resim görünür
    for x0, cx in ((0, 0), (w - 130, w)): q[778:, x0:x0 + 130] = 0
    for s, cx in ((0, 130), (1, w - 130)):
        p = np.zeros((h, w), np.uint8); cv2.rectangle(p, (0 if s == 0 else w - 130, 778), (130 if s == 0 else w, h), 255, -1)
        d = np.zeros((h, w), np.uint8); cv2.ellipse(d, (cx, 778 + 118), (134, 122), 0, 0, 360, 255, -1); d[778 + 110:] = 255; q |= p & d
    m |= q
    kk = cv2.resize(k, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA); mk = (cv2.resize(m, (kk.shape[1], kk.shape[0])) > 0).astype(np.uint8) * 255
    dol = cv2.resize(cv2.inpaint(kk, mk, 6, cv2.INPAINT_TELEA), (w, h), interpolation=cv2.INTER_CUBIC)
    a = cv2.GaussianBlur(cv2.dilate(m, np.ones((7, 7))), (0, 0), 3)[..., None] / 255.0
    k = (dol * a + k * (1 - a)).astype(np.uint8)
    yaz('uye-' + ad, cv2.resize(k[:900], (1000, round(900 * 1000 / w)), interpolation=cv2.INTER_AREA))

c = cv2.imread(R + 'cali-4x.webp')
def cali(ad, k, cicek, alt):
    """yeşil + çiçek; alt: bu satırdan sonrası kartın arkasında kalır, son satır uzatılıp söndürülür"""
    h, w = k.shape[:2]; s = cv2.cvtColor(k, cv2.COLOR_BGR2HSV)
    m = ((s[..., 0] > 24) & (s[..., 0] < 62) & (s[..., 1] > 95)).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9))); n, e, st, _ = cv2.connectedComponentsWithStats(m); m = np.where(np.isin(e, [i for i in range(1, n) if st[i, 4] > 6000]), 255, 0).astype(np.uint8)
    for x, y, a, b, aci in cicek: cv2.ellipse(m, (x, y), (a, b), aci, 0, 360, 255, -1)
    m[k.min(2) > 247] = 0  # kartın beyaz kenarı
    m[alt:] = 0; A = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3))), (0, 0), 1.2)
    if alt < h: A[alt - 6:] = A[alt - 7]; k = k.copy(); k[alt - 6:] = k[alt - 7]
    ek = 220 if ad.startswith('cali-ust') else 0
    if ek:
        k = np.vstack([k[:alt - 6], np.repeat(k[alt - 7][None], ek, 0)]); A = np.vstack([A[:alt - 6], np.repeat(A[alt - 7][None], ek, 0)]).astype(float)
        A[-ek:] *= np.linspace(1, 0, ek)[:, None] ** 1.3
    ys, xs = np.where(A > 8); o = np.dstack([k, A.astype(np.uint8)])[ys.min():, max(0, xs.min() - 2):xs.max() + 3]
    yaz(ad, cv2.resize(o, None, fx=.6, fy=.6, interpolation=cv2.INTER_AREA))
cali('cali-ust-sol', c[:, :800], [(272, 485, 92, 82, 0)], 596)
cali('cali-ust-sag', c[:, 840:840 + 196 * 4], [(1372 - 840, 402, 98, 92, 0)], 596)
cali('cali-alt-sag', c[:124 * 4, 2520:2520 + 186 * 4], [(3115 - 2520, 323, 92, 84, 0)], 496)
