"""Mevsimler ve giyinme deneyi (mevsim valizleri): park temizlenir; dört valiz (arka + ön yüz), 12 eşya ve tilki kesilir.
Kullanım: python scripts/art/lab-07-mevsimler.py [önizleme klasörü]   Koordinatlar 1354x693 görünüme göredir; sahne y 657'de biter."""
import cv2, numpy as np, sys
from lab_ortak import *
K = Kesim('docs/reference/lab-07-valizler.png', 'public/assets/art/lab/07/', 7); ham = K.ham; H, W = ham.shape[:2]
Z = lambda l: np.array([(240 + x / 4, 220 + y / 4) for x, y in l])
# --- valizler: turuncu valizin maskesi hepsine kaydırılarak uygulanır
pol = [(235, 100), (247, 86), (256, 52), (272, 40), (291, 45), (293, 74), (680, 74), (688, 50), (704, 40), (721, 48), (724, 74), (795, 76), (842, 104), (862, 150), (850, 330), (836, 545), (820, 580), (800, 594), (832, 640), (874, 742), (876, 800), (868, 930), (836, 957), (84, 957), (56, 930), (50, 800), (52, 745), (94, 640), (126, 604), (150, 594), (132, 560), (116, 330), (107, 160), (120, 110), (150, 82), (180, 75), (235, 75)]
KAY = {'ilkbahar': 0, 'sonbahar': 213, 'yaz': 425.25, 'kis': 639}
buy = np.zeros((234 * 3, 212 * 3), np.uint8); cv2.fillPoly(buy, [np.round((Z(pol) - (250, 228)) * 3 * 16).astype(int)], 255, cv2.LINE_AA, 4)
al = cv2.GaussianBlur(cv2.erode(buy, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 2.4); al = np.clip((al - 118) * 9, 0, 255); al = cv2.GaussianBlur(al, (0, 0), .8)
v = ham.astype(np.float32).copy(); a, b = int(240 + 50 / 4), int(240 + 336 / 4); orta = 240 + 463 / 4
for x in range(a, b): v[433:461, x] = v[433:461, int(round(2 * orta - x))]   # imleç ve ok: valizin sağ yarısının aynası
for ad, k in KAY.items():
    M = np.float32([[1, 0, -(250 + k)], [0, 1, -228]]); s = cv2.warpAffine(v, M, (212, 234), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); s = keskin(buyut(s, 3)); K.webp('valiz-' + ad, s, al.astype(np.uint8), 90)
    on = al.copy(); u = int((409.5 - 228) * 3); on[:u] = 0; K.webp('on-' + ad, s[u:], on[u:].astype(np.uint8), 90)
# --- eşyalar
for i, ad in enumerate(('gozluk', 'sort', 'mayo', 'sapka', 'atki', 'mont', 'bot', 'yagmurluk', 'semsiye', 'hirka', 'ayakkabi', 'eldiven')):
    x = 270 + 79.1 * (i - 1); K.nesne(ad, *((193, 506, 252, 535) if i == 0 else (int(x + 7), 500, int(x + 64), 546)), delik=ad in ('eldiven', 'atki', 'semsiye', 'hirka', 'mont', 'sort'))
K.tilki(1202, 138, 1334, 300)
# --- sahne: aşama çubuğu, mevsim paneli, güneşin altındaki gök
ortu = K.im.copy(); su = np.arange(H)
def yumusak(a, u, b, d, w=6, s=5):
    """satır geçişi + dikey yumuşatma (düz gök için iz bırakmaz)"""
    L, R = [cv2.GaussianBlur(np.median(K.im[u:d, i:i + w], axis=1).astype(np.float32)[:, None], (1, 2 * s * 3 + 1), s) for i in (a - w, b)]; t = np.linspace(0, 1, b - a)[None, :, None]; K.im[u:d, a:b] = L * (1 - t) + R * t + K.rng.normal(0, .8, (d - u, b - a, 1))
yumusak(422, 2, 942, 207)
# --- valizlerin arkası: aradaki boşluklardan tamamlanır, masa kendi çizgisinde sürer
def bgr(r, g, b): return np.array((b, g, r), np.float32)
B4 = 4; sy = np.zeros((296 * B4, 1104 * B4, 3), np.float32); u0, s0 = 90, 240
gk = np.median(K.im[84:92, 700:900].reshape(-1, 3), axis=0); sy[:] = gk + (bgr(226, 244, 246) - gk) * np.linspace(0, 1, 296 * B4)[:, None, None].clip(0, .45) / .45
def tepe(noktalar, renk, cizgi, kalin=1.3):
    q = [np.round((np.array(noktalar, float) - (s0, u0)) * B4 * 16).astype(int)]; cv2.fillPoly(sy, q, tuple(map(float, renk)), cv2.LINE_AA, 4); cv2.polylines(sy, q, True, tuple(map(float, cizgi)), int(kalin * B4), cv2.LINE_AA, 4)
def kume(x0, x1, taban, boy, adim, renk, cizgi, r): # yuvarlak ağaç kümeleri
    x = np.arange(x0, x1, .5); rr = np.random.default_rng(r); mer = np.arange(x0 - 10, x1 + 20, adim); h = np.full(len(x), -99.)
    for c in mer: w = adim * rr.uniform(.62, .95); t = boy * rr.uniform(.6, 1); h = np.maximum(h, np.where(abs(x - c) < w, t * .45 + np.sqrt(np.clip(1 - ((x - c) / w) ** 2, 0, 1)) * t * .55, -99))
    tepe([(x0, taban + 60)] + list(zip(x, taban + 6 - np.maximum(h, 4) * np.clip(np.minimum(x - x0, x1 - x) / 26, 0, 1) ** .5)) + [(x1, taban + 60)], renk, cizgi)
tepe([(800, 300), (858, 258), (900, 232), (946, 200), (985, 172), (1040, 160), (1095, 205), (1180, 255), (1260, 300)], bgr(178, 196, 224), bgr(132, 152, 184)); tepe([(930, 300), (985, 262), (1040, 232), (1100, 262), (1180, 300)], bgr(196, 212, 234), bgr(150, 168, 198), 1)
tepe([(985, 172), (1040, 160), (1066, 184), (1050, 181), (1038, 192), (1022, 180), (1008, 190), (994, 178), (978, 182)], bgr(248, 251, 255), bgr(168, 184, 212), 1); kume(200, 1386, 292, 40, 46, bgr(164, 204, 196), bgr(126, 170, 166), 3); kume(200, 1386, 306, 28, 34, bgr(176, 206, 122), bgr(122, 158, 84), 5); kume(1035, 1386, 318, 40, 30, bgr(228, 158, 66), bgr(160, 98, 34), 7); kume(236, 470, 306, 100, 40, bgr(150, 190, 104), bgr(104, 146, 74), 11)
ye = (300 - u0) * B4; sy[ye:] = (bgr(206, 224, 132) + (bgr(188, 212, 104) - bgr(206, 224, 132)) * np.linspace(0, 1, sy.shape[0] - ye)[:, None, None]); cv2.line(sy, (0, ye), (sy.shape[1], ye), tuple(map(float, bgr(140, 170, 84))), 5, cv2.LINE_AA)
rr = np.random.default_rng(9)
for _ in range(58):
    x, y = rr.uniform(10, 1090) * B4, rr.uniform(220, 290) * B4
    for d in (-5, 0, 5): cv2.line(sy, (int(x), int(y)), (int(x + d * 2.4), int(y - 20 - (d == 0) * 8)), tuple(map(float, bgr(142, 172, 78))), 5, cv2.LINE_AA)
sy = cv2.resize(sy, (1104, 296), interpolation=cv2.INTER_AREA) + K.rng.normal(0, .8, (296, 1104, 1)); tam = K.im.copy(); tam[u0:u0 + 296, s0:s0 + 1104] = sy
mk = np.zeros((H, W), np.uint8); mk[188:386, 424:1342] = 1; mk[226:386, 300:440] = 1; mk[94:140, 1122:1342] = 1; mk[136:386, 936:1340] = 1; cv2.fillPoly(mk, [np.round(Z(pol)).astype(int)], 1); mk = cv2.dilate(mk, np.ones((5, 5), np.uint8)); mk[386:] = 0; a = cv2.GaussianBlur(mk.astype(np.float32), (0, 0), 1.2)[..., None]; K.im = K.im * (1 - a) + tam * a
A, B = [np.median(ham[382:486, a:b].astype(np.float32), axis=1) for a, b in ((461, 466), (1103, 1108))]; B[:40] = A[:40]; yer = np.median(ham[384:404, 236:244].reshape(-1, 3), axis=0)
for y in range(382, 486):
    sol = int(276 - (y - 384) * 1.02); son = 1092 + int((y - 384) * .82); x = np.arange(max(sol, 184), son); t = ((x - 463) / 640).clip(0, 1)[:, None]; r = A[y - 382] * (1 - t) + B[y - 382] * t + K.rng.normal(0, 1, (len(x), 1)); K.im[y, x] = r
    if y < 425: K.im[y, max(sol, 236):sol + 2] = (58, 92, 134); g0 = np.arange(244, max(sol, 244)); K.im[y, g0] = yer + K.rng.normal(0, 1, (len(g0), 1))
K.im[382:385, 276:1092] = (62, 100, 146)
# --- kartlar: aralıklardan; düğme ve puan yazısı
ar = [180] + [int(266 + 79.1 * i) for i in range(11)] + [1137]; C = np.array([np.median(ham[482:592, x - 2:x + 2].astype(np.float32), axis=1) for x in ar]); C[0] = np.median(ham[482:592, 173:177].astype(np.float32), axis=1); C[11] = C[10]; C[12, 46:] = np.median(ham[528:592, 1138:1141].astype(np.float32), axis=1); C[12, :46] = C[10, :46]
for x in range(178, 1137): i = min(np.searchsorted(ar, x, 'right') - 1, 11); i = max(i, 0); t = np.clip((x - ar[i]) / (ar[i + 1] - ar[i]), 0, 1); K.im[482:592, x] = C[i] * (1 - t) + C[i + 1] * t + K.rng.normal(0, 1, (110, 1))
K.satir(548, 602, 1002, 657, 6)
# --- yan panel ve balon
def boya(q, renk, cizgi=None, kalin=1.5):
    """kenarı yumuşak çokgen (4 kat büyük çizilir)"""
    b = [np.round(np.array(q, float) * 64).astype(int)]; t = np.zeros((H * 4, W * 4), np.uint8); cv2.fillPoly(t, b, 255, cv2.LINE_AA, 4); a = cv2.resize(t, (W, H), interpolation=cv2.INTER_AREA)[..., None] / 255.; K.im = K.im * (1 - a) + renk * a
    if cizgi is not None: t[:] = 0; cv2.polylines(t, b, True, 255, int(kalin * 4), cv2.LINE_AA, 4); a = cv2.resize(t, (W, H), interpolation=cv2.INTER_AREA)[..., None] / 255.; K.im = K.im * (1 - a) + cizgi * a
# ağaçların altındaki çalılar (valizin arkasında kalan kesik kenarı örter)
rc = np.random.default_rng(12); xx = np.arange(284, 462, .5); hh = np.zeros(len(xx))
for c in (300, 330, 362, 392, 420, 444): w = rc.uniform(22, 28); hh = np.maximum(hh, rc.uniform(52, 70) * (1 - ((c - 366) / 150) ** 2) + 26 * np.sqrt(np.clip(1 - ((xx - c) / w) ** 2, 0, 1)) - 26 * (abs(xx - c) >= w) * 9)
hh = np.maximum(hh, 2); boya([(284, 300)] + list(zip(xx, 300 - hh * np.clip(np.minimum(xx - 284, 462 - xx) / 14, 0, 1) ** .5)) + [(462, 300)], bgr(146, 186, 98), bgr(100, 142, 70), 1.2)
# masanın sağındaki çimen, ağaç gövdesi ve sonbahar yaprakları
boya([(1093, 385), (1342, 385), (1342, 500), (1176, 488)], bgr(188, 212, 104)); boya([(1120, 505), (1176, 486), (1342, 482), (1342, 528), (1120, 528)], bgr(236, 212, 170))
boya([(1112, 486), (1176, 486), (1180, 498), (1174, 505), (1112, 505)], bgr(180, 118, 66)); 
for q in ([(1093, 384), (1177, 487), (1180, 498), (1174, 505), (1112, 505), (1112, 504), (1173, 504), (1178, 498), (1175, 487)], [(1112, 486), (1176, 486), (1176, 487), (1112, 487)]): boya(q, bgr(120, 76, 40))
boya([(1306, 80), (1354, 80), (1354, 430), (1276, 430), (1294, 396), (1300, 300)], bgr(146, 96, 58), bgr(92, 56, 32), 2)
for x0, y0, y1 in ((1312, 110, 390), (1326, 140, 405), (1340, 100, 380)): boya([(x0, y0), (x0 + 3, y0), (x0 - 2, y1), (x0 - 4, y1)], bgr(116, 72, 42))
q = np.random.default_rng(4); t = np.zeros((H, W), np.uint8)
for x in range(1132, 1350, 17): cv2.ellipse(t, (x, int(96 + q.uniform(-4, 14))), (int(q.uniform(11, 19)), int(q.uniform(9, 20))), q.uniform(0, 90), 0, 360, 1, -1)
t[:92] = 0; t[:, :1122] = 0; t[:, 1342:] = 0; a = cv2.GaussianBlur(t.astype(np.float32), (0, 0), .8)[..., None]; kay = np.roll(ham.astype(np.float32), 62, axis=0); K.im = K.im * (1 - a) + kay * a
K.webp('park', keskin(buyut(K.im[1:657, 3:], 1.8)), q=86); print('park', K.im[1:657, 3:].shape)
if len(sys.argv) > 1: K.pano(sys.argv[1] + '/d7.png', ['park'], ['valiz-ilkbahar', 'valiz-sonbahar', 'valiz-yaz', 'valiz-kis', 'on-kis', 'tilki', 'gozluk', 'sort', 'mayo', 'sapka', 'atki', 'mont', 'bot', 'yagmurluk', 'semsiye', 'hirka', 'ayakkabi', 'eldiven'])
