"""Sağlıklı besin sepeti deneyi: mutfak temizlenir (kartlar, ok, düğme, yan panel), tepsi, sepet önleri ve besinler kesilir.
Kullanım: python scripts/art/lab-04-besinler.py [önizleme klasörü]   Koordinatlar 1357x681 görünüme göredir."""
import cv2, numpy as np, sys, os
from PIL import Image
ham = cv2.imread('docs/reference/lab-04-besinler-bos.png'); im = ham.astype(np.float32)
OUT = 'public/assets/art/lab/04/'; os.makedirs(OUT, exist_ok=True); rng = np.random.default_rng(4); B = 2  # büyütme
def satir(a, u, b, d, w=5, doku=1.0):
    """satır satır soldan sağa geçiş (yatay çizgiler korunur)"""
    L = np.median(im[u:d, a - w:a], axis=1)[:, None]; R = np.median(im[u:d, b:b + w], axis=1)[:, None]; s = np.linspace(0, 1, b - a)[None, :, None]; s = s * s * (3 - 2 * s)
    im[u:d, a:b] = L * (1 - s) + R * s + rng.normal(0, doku, (d - u, b - a, 1))
def tek(al):
    n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.uint8); kon, _ = cv2.findContours(al, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); al[:] = 0; cv2.drawContours(al, kon, -1, 1, -1); return al
# --- aşama çubuğu: dolap, davlumbaz ve duvarın üst kenarı (sahne 45'ten başlar)
# --- imleç, ok ve etiket: fayans duvar
m = np.zeros(im.shape[:2], np.uint8)
P = [(668, 164), (655, 167), (640, 172), (625, 179), (610, 189), (597, 200), (585, 214), (575, 230), (567, 247), (561, 262)]
cv2.polylines(m, [np.array(P)], False, 255, 13); cv2.fillPoly(m, [np.array([(550, 252), (572, 260), (560, 276), (554, 272)])], 255); m = cv2.dilate(m, np.ones((3, 3), np.uint8))
im = cv2.inpaint(np.clip(im, 0, 255).astype(np.uint8), m, 4, cv2.INPAINT_TELEA).astype(np.float32)
duvar = im.copy(); satir(622, 146, 727, 220, 4, .6)
cizgi = np.array((178, 205, 232.)); cv_im = im.copy()
for x in (640, 667, 694, 721):
    cv2.line(cv_im, (x, 146), (x, 219), tuple(cizgi), 1, cv2.LINE_AA)
im = im * .35 + cv_im * .65
# okun geçtiği kulp parçası: kırmızı sepetin aynı yerinden alınır, yeşile boyanır
k = ham[186:226, 912:954].astype(np.float32); hs = cv2.cvtColor(ham[186:226, 912:954], cv2.COLOR_BGR2HSV); kir = ((hs[..., 1] > 118) & ((hs[..., 0] < 13) | (hs[..., 0] > 168))).astype(np.uint8); kir = cv2.morphologyEx(kir, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)) > 0
y = ham[226:262, 610:648]; yh = cv2.cvtColor(y, cv2.COLOR_BGR2HSV); yes = y[(yh[..., 0] > 30) & (yh[..., 0] < 60) & (yh[..., 1] > 90)].astype(np.float32); g = k.mean(-1); gz = (g - g[kir].mean()) / g[kir].std(); yeni = yes.mean(0) + gz[..., None] * yes.std(0)
a = cv2.GaussianBlur(kir.astype(np.float32), (0, 0), .7)[..., None]; im[186:226, 578:620] = im[186:226, 578:620] * (1 - a) + yeni * a
# okun geçtiği fayanslar temiz çizilir (kulp korunur), tezgâhtaki iz komşusundan alınır
hs = cv2.cvtColor(np.clip(im, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV); yk = tek(((hs[..., 0] > 28) & (hs[..., 0] < 62) & (hs[..., 1] > 95)).astype(np.uint8)[150:300, 480:680]); yk = cv2.dilate(yk, np.ones((3, 3), np.uint8)); ku = np.zeros(im.shape[:2], np.uint8); ku[150:300, 480:680] = yk
bol = cv2.dilate(m, np.ones((13, 13), np.uint8)); bol[273:] = 0; bol[:, :546] = 0; bol = (bol > 0) & (ku == 0); fay = im.copy()
for r in range(140, 273): fay[r] = np.median(ham[r - 3 if r > 150 else r:r + 4, 512:526].reshape(-1, 3), axis=0) if r < 260 else np.median(ham[256:262, 512:526].reshape(-1, 3), axis=0)
for r in (195, 222, 248): fay[r - 1:r + 2] = (212, 230, 246)
for r in range(140, 273): fay[r] = fay[r] if r in range(194, 197) or r in range(221, 224) or r in range(247, 250) else np.median(ham[206:216, 512:526].reshape(-1, 3), axis=0)
for c in (557.5, 584, 610.5, 640): cv2.line(fay, (int(c), 140), (int(c), 272), (205, 224, 242), 1, cv2.LINE_AA)
al = cv2.GaussianBlur(bol.astype(np.float32), (0, 0), .7)[..., None]; im = im * (1 - al) + fay * al; im[271:284, 548:573] = im[271:284, 523:548]
# --- etiket yazıları (yazı SVG'de, düzgün ve keskin)
sl = np.median(im[379:417, 433:439], axis=1)[:, None]; im[379:417, 440:586] = sl + (np.median(im[392:405, 586:589], axis=(0, 1)) - np.median(sl[13:26], axis=(0, 1))) * np.linspace(0, 1, 146)[None, :, None] ** 2
im[417:421, 495:574] = np.median(im[417:421, 445:470], axis=1)[:, None]; kr = np.median(im[379:417, 787:790], axis=1)[:, None]; im[384:408, 758:932] = kr[5:29]; im[379:417, 764:926] = kr
# --- düğme ve alt yazı: masanın ön yüzü
satir(584, 596, 776, 652); satir(464, 655, 896, 676)
# --- yan panel: buzdolabı ve masa sağa doğru sürer (oyunun kendi paneli üstünü kapatır)
W = im.shape[1]; yan = im.copy()
for x in range(1108, W):
    t = (x - 1108) % 200; k = 1107 - (t if t < 100 else 199 - t); im[:, x] = yan[:, k]
    c = np.arange(380, im.shape[0]); im[c, x] = yan[np.minimum(c, 372), k]  # buzdolabı gövdesi aşağı sürer
ay = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(ay, [np.array([(1000, 386), (1015, 386), (1244, 584), (1250, 592), (1248, 616), (1238, 622), (1212, 622), (1212, 681), (1000, 681)])], 255, cv2.LINE_AA); ay[:415, :1108] = 0; ay = ay[..., None] / 255. * np.clip((np.arange(W) - 1040) / 66, 0, 1)[None, :, None]; sol = yan.copy(); sol = cv2.flip(yan, 1); sol = np.roll(sol, 1360 - W + 1, 1); im = im * (1 - ay) + sol * ay
# --- tepsi: kesilir, içi boşaltılır, masadan silinir
def buyut(p, f): return np.clip(cv2.resize(p, None, fx=f, fy=f, interpolation=cv2.INTER_LANCZOS4), 0, 255)
def keskin(p, g=.55): return np.clip(p * (1 + g) - cv2.GaussianBlur(p, (0, 0), 1.6) * g, 0, 255)
ic = np.median(np.concatenate([ham[478:562, a:b] for a, b in ((409, 416), (496, 500), (579, 583), (662, 667), (746, 750), (829, 833), (912, 917))], 1).astype(np.float32), axis=1)
tep = ham.astype(np.float32).copy(); y0, y1 = 476, 563; t = np.linspace(0, 1, 666)[None, :, None]; tep[478:562, 331:997] = ic[:, None] + (np.median(tep[478:562, 325:330], axis=1)[:, None] - ic[:, None]) * np.clip(1 - t * 8, 0, 1) + (np.median(tep[478:562, 998:1003], axis=1)[:, None] - ic[:, None]) * np.clip(1 - (1 - t) * 8, 0, 1); tep[476:478, 330:998] = tep[476:478, 409:410]
t = tep[462:582, 264:1064].copy()
kes = np.array([(70, 2), (724, 2), (738, 12), (752, 26), (765, 32), (795, 92), (796, 108), (786, 116), (14, 116), (4, 108), (5, 92), (34, 32), (48, 26), (58, 10)]) * B
T = keskin(buyut(t, B)); al = np.zeros(T.shape[:2], np.uint8); cv2.fillPoly(al, [kes], 255, cv2.LINE_AA)
def webp(ad, bgr, a=None, q=90):
    rgb = cv2.cvtColor(np.clip(bgr, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB); Image.fromarray(rgb if a is None else np.dstack([rgb, a])).save(OUT + ad + '.webp', quality=q, method=6)
webp('tepsi', T, al)
satir(300, 460, 1070, 480, 6, 1); satir(255, 480, 1105, 512, 6, 1); satir(255, 512, 1140, 590, 6, 1)
# --- sahne
S = keskin(buyut(im[45:676], B)); webp('mutfak', S, q=88)
# --- sepetlerin ön yüzü: besinler bunun arkasında kalır
for ad, x in (('on-yesil', 0), ('on-kirmizi', 334.5)):
    ust = [(511.5 + x + 121 * np.cos(a), 327 + 23.5 * np.sin(a)) for a in np.linspace(np.pi, 0, 40)]
    pol = [(368 + x, 322), (388 + x, 322)] + ust + [(634 + x, 322), (657 + x, 322), (657 + x, 345), (640 + x, 400), (618 + x, 436), (560 + x, 450), (460 + x, 450), (404 + x, 436), (384 + x, 400), (368 + x, 345)]
    q = np.zeros(S.shape[:2], np.uint8); cv2.fillPoly(q, [np.round((np.array(pol) - (0, 45)) * B * 8).astype(int)], 255, cv2.LINE_AA, 3)
    a0, b0 = int((366 + x) * B), int((660 + x) * B); webp(ad, S[(320 - 45) * B:(452 - 45) * B, a0:b0], q[(320 - 45) * B:(452 - 45) * B, a0:b0])
# --- besinler
def nesne(ad, p, esik=22):
    f = 5; g = buyut(p.astype(np.float32), f); g = cv2.bilateralFilter(g.astype(np.float32), 9, 18, 5); g = keskin(g, .8); z = np.median(g[:8 * f // 2, :6 * f], axis=(0, 1))
    al = (np.abs(cv2.GaussianBlur(g, (0, 0), 1.5) - z).max(-1) > esik).astype(np.uint8); al = tek(cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))); al = cv2.erode(al, np.ones((6, 6), np.uint8)); a = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), 1.3)
    yy, xx = np.where(a > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); webp(ad, g[c], a[c].astype(np.uint8)); return ad, a[c].shape
for ad, a, b in (('elma', 338, 402), ('havuc', 424, 503 - 12), ('sut', 508, 572), ('balik', 589, 658), ('seker', 674, 740), ('donut', 757, 823), ('brokoli', 840, 906), ('gazoz', 924, 990)): print(nesne(ad, ham[480:529, a:b]))
# --- tilki: panelin düz zemininden ayrılır
p = buyut(ham[172:346, 1140:1322].astype(np.float32), 3); p = keskin(cv2.bilateralFilter(p.astype(np.float32), 7, 14, 4), .6).astype(np.uint8); h, w = p.shape[:2]; mk = np.zeros((h + 2, w + 2), np.uint8); yum = cv2.bilateralFilter(p, 7, 20, 5)
for q in [(x, 2) for x in range(0, w, 6)] + [(x, yy) for yy in range(0, h - 3, 6) for x in (2, w - 3)]:
    if not mk[q[1] + 1, q[0] + 1] and p[q[1], q[0]].min() > 170: cv2.floodFill(yum, mk, q, 0, (5,) * 3, (5,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
al = tek(cv2.morphologyEx((mk[1:-1, 1:-1] == 0).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))); a = cv2.GaussianBlur(cv2.erode(al, np.ones((3, 3), np.uint8)).astype(np.float32) * 255, (0, 0), 1.1); yy, xx = np.where(a > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); webp('tilki', p[c], a[c].astype(np.uint8))
if len(sys.argv) > 1:
    t = Image.new('RGB', (2000, 1900), '#ff9ad5'); s = Image.open(OUT + 'mutfak.webp').resize((1357, 631)); t.paste(s, (0, 0)); x, y = 4, 640
    for f in ('tepsi', 'on-yesil', 'on-kirmizi', 'tilki', 'elma', 'havuc', 'sut', 'balik', 'seker', 'donut', 'brokoli', 'gazoz'):
        i = Image.open(OUT + f + '.webp').convert('RGBA'); 
        if x + i.width > 1990: x, y = 4, y + 300
        t.paste(i, (x, y), i); x += i.width + 10
    t.save(sys.argv[1] + '/d4.png')
