"""Suda yüzenler deneyi: laboratuvar sahnesi (lab-02-yuzme.jpg) temizlenir, eşyalar sade sürümden (lab-02-yuzme-sade.jpg) kesilir.
Kullanım: python scripts/art/lab-02-yuzme.py [önizleme klasörü]   Koordinatlar 2576x1449 görünüme göredir."""
import cv2, numpy as np, sys, glob, os
from PIL import Image
K = 2688 / 2576
im = cv2.imread('docs/reference/lab-02-yuzme.jpg').astype(np.float32)
sade = cv2.imread('docs/reference/lab-02-yuzme-sade.jpg')
OUT = (sys.argv[2] if len(sys.argv) > 2 else 'public/assets/art/lab/02').rstrip('/') + '/'
q = lambda v: int(round(v * K))
rng = np.random.default_rng(2)
def pts(l): return [np.round(np.array(l, float) * K).astype(int)]
def poly(l, renk, bulan=.8):
    """yumuşak kenarlı çokgen; renk sabit ya da satır satır"""
    global im
    m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, pts(l), 255, cv2.LINE_AA)
    a = cv2.GaussianBlur(m, (0, 0), bulan)[..., None] / 255.; im = im * (1 - a) + renk * a

# --- pano: patlama yazısı, top ve kenar çizgileri (satırlar soldan uzatılır)
def tahta(y0, y1, x0, a, b):
    k = np.median(im[q(y0):q(y1), q(a):q(b)], axis=1)[:, None]; k = cv2.GaussianBlur(k, (1, 51), 0, borderType=cv2.BORDER_REPLICATE).reshape(-1, 1, 3); im[q(y0):q(y1), q(x0):q(1621)] = k
tahta(462, 498, 1457, 1452, 1457)
tahta(498, 583, 1436, 1424, 1436)
tahta(545, 583, 1364, 1359, 1364)
im[q(484):q(512), q(1618):q(1646)] = np.median(im[q(476):q(483), q(1618):q(1646)], axis=0)[None]
sol = np.median(im[q(583):q(646), q(1359):q(1367)], axis=1)[:, None]
im[q(583):q(646), q(1367):q(1612)] = sol
im[q(616):q(646), q(1116):q(1335)] = sol[q(616) - q(583):]
# --- su üstü (cam arkasındaki pano) ve su yüzeyi
ic = im[q(646):q(706), q(938):q(1640)]; im[q(646):q(706), q(938):q(1640)] = cv2.GaussianBlur(np.median(ic, axis=1)[:, None], (1, 9), 0).reshape(-1, 1, 3)
y = np.arange(im.shape[0])[:, None, None]
def gecis(y0, y1, a, b): t = np.clip((y - q(y0)) / (q(y1) - q(y0)), 0, 1); return np.array(a[::-1], float) * (1 - t) + np.array(b[::-1], float) * t
poly([(934, 706), (1644, 706), (1724, 774), (855, 774)], gecis(706, 774, (158, 212, 236), (190, 232, 247)))
for cx, cy, w in ((1010, 730, 60), (1180, 748, 80), (1330, 726, 55), (1470, 752, 85), (1600, 734, 50), (1080, 762, 60), (1620, 764, 50)):
    cv2.ellipse(im, (q(cx), q(cy)), (q(w), q(5)), 0, 200, 350, (252, 246, 236), 3, cv2.LINE_AA)
# --- su kütlesi
orn = lambda yy: np.median(im[q(yy):q(yy + 5), q(1105):q(1125)], axis=(0, 1))
ys = [812, 830, 870, 935, 950, 1000]; renk = np.array([orn(v) for v in ys])
sat = np.stack([np.interp(y[:, 0, 0], [q(v) for v in ys], renk[:, c]) for c in range(3)], -1)[:, None]; sat = cv2.GaussianBlur(sat.astype(np.float32), (1, 61), 0).reshape(-1, 1, 3)
poly([(861, 772), (1718, 772), (1718, 1072), (861, 1072)], sat, 2)
for x0, x1, a in ((905, 990, .10), (1015, 1060, .08), (1500, 1590, .08)):
    kat = im.copy(); cv2.fillPoly(kat, pts([(x0, 774), (x1, 774), (x1 + 110, 1010), (x0 + 60, 1010)]), (255, 252, 244)); im = im * (1 - a) + kat * a
for x in (934, 1643): cv2.line(im, (q(x), q(774)), (q(x), q(1006)), (206, 170, 118), 2, cv2.LINE_AA)
# --- kum
t = np.linspace(0, 1, 60)
arka = [(934 + v * 710, 1006 + 7 * np.sin(v * 9.5)) for v in t]; on = [(858 + v * 864, 1071 + 6 * np.sin(v * 11 + 1)) for v in t]
poly(arka + on[::-1], gecis(1000, 1076, (222, 199, 150), (238, 217, 170)))
poly(on + [(1722, 1108), (858, 1108)], gecis(1066, 1108, (206, 180, 130), (193, 168, 122)))
for l in (arka, on): cv2.polylines(im, pts(l), False, (112, 160, 192), 2, cv2.LINE_AA)
for _ in range(230):
    x, yy = rng.uniform(945, 1640), rng.uniform(1018, 1102); cv2.circle(im, (q(x), q(yy)), int(rng.integers(1, 4)), tuple(int(v) for v in (np.array([120, 160, 188]) + rng.integers(-20, 30))), -1, cv2.LINE_AA)
# cam kenarlarının iç gölgesi
kat = im.copy(); cv2.line(kat, (q(856), q(776)), (q(856), q(1104)), (188, 142, 78), 4); cv2.line(kat, (q(1721), q(776)), (q(1721), q(1104)), (188, 142, 78), 4); im = im * .3 + kat * .7

# --- yan paneller (üstlerine yine kart gelir)
def sutun(x0, y0, x1, y1, w=6):
    a, b, u, d = q(x0), q(x1), q(y0), q(y1); U = np.median(im[u - w:u, a:b], axis=0)[None]; D = np.median(im[d:d + w, a:b], axis=0)[None]
    s = np.linspace(0, 1, d - u)[:, None, None]; im[u:d, a:b] = U * (1 - s) + D * s
sutun(1916, 506, 2036, 732)
# kartların arkası: odanın yanındaki bölüm keskin biçimde aynalanır
def ayna(x0, y0, x1, y1, sol):
    a, b, u, d = q(x0), q(x1), q(y0), q(y1); n = b - a; k = (im[u:d, b:b + n] if sol else im[u:d, a - n:a])[:, ::-1].copy()
    w = np.ones((d - u, n), np.float32); r = np.linspace(0, 1, 5); w[:5] *= r[:, None]; w[-5:] *= r[::-1, None]; im[u:d, a:b] = im[u:d, a:b] * (1 - w[..., None]) + k * w[..., None]
ayna(70, 428, 450, 1206, True); ayna(2024, 428, 2500, 1206, False)

s = np.clip(im, 0, 255).astype(np.uint8)[q(406):q(1229), q(54):q(2523)]
Image.fromarray(cv2.cvtColor(s, cv2.COLOR_BGR2RGB)).save(OUT + 'oda.webp', quality=88, method=6)

# --- eşyalar: grabCut ile zeminden ayrılır
def kes(ad, x0, y0, x1, y1, sil=()):
    p = sade[q(y0):q(y1), q(x0):q(x1)].copy(); h, w = p.shape[:2]
    m = np.zeros((h, w), np.uint8); cv2.grabCut(p, m, (5, 5, w - 10, h - 10), np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_RECT)
    al = ((m == 1) | (m == 3)).astype(np.uint8)
    for a, b, c, d in sil: al[max(0, q(b) - q(y0)):q(d) - q(y0), max(0, q(a) - q(x0)):q(c) - q(x0)] = 0
    al = cv2.morphologyEx(al, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); al = cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.uint8)
    if ad == 'anahtar': al[(p[..., 0].astype(int) - p[..., 2]) > 48] = 0
    f = p.astype(np.float32)
    af = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), .8); yy, xx = np.where(af > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1))
    Image.fromarray(np.dstack([cv2.cvtColor(f.astype(np.uint8), cv2.COLOR_BGR2RGB), af.astype(np.uint8)])[c]).save(OUT + ad + '.webp', quality=92, method=6)
kes('ordek', 958, 646, 1114, 812)
kes('blok', 1168, 686, 1324, 818)
kes('yaprak', 1478, 704, 1636, 822)
# top: camın arkasında kaldığı için aynı renklerle vektör çizilir
def nok(c, r, a): return c[0] + r * np.cos(a), c[1] + r * np.sin(a)
M, C = (64, 64), (54, 46); aci = [np.radians(20 + 60 * i) for i in range(6)]; yol = ''
for i, renk in enumerate(('#4a8fd6', '#ffffff', '#ec5f4f', '#ffffff', '#4a8fd6', '#fdf7ea')):
    a, b = aci[i], aci[(i + 1) % 6]; A, B = nok(M, 58, a), nok(M, 58, b); ka, kb = nok(((C[0] + A[0]) / 2, (C[1] + A[1]) / 2), 9, a + 1.4), nok(((C[0] + B[0]) / 2, (C[1] + B[1]) / 2), 9, b + 1.4)
    yol += f'<path d="M{C[0]} {C[1]}Q{ka[0]:.1f} {ka[1]:.1f} {A[0]:.1f} {A[1]:.1f}A58 58 0 0 1 {B[0]:.1f} {B[1]:.1f}Q{kb[0]:.1f} {kb[1]:.1f} {C[0]} {C[1]}Z" fill="{renk}" stroke="#3f648c" stroke-width="1.6"/>'
open(OUT + 'top.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><radialGradient id="g" cx=".36" cy=".3" r=".8"><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#244a78" stop-opacity=".38"/></radialGradient></defs>{yol}<circle cx="54" cy="46" r="8" fill="#fff" stroke="#3f648c" stroke-width="1.6"/><circle cx="64" cy="64" r="58" fill="url(#g)" stroke="#3f648c" stroke-width="4"/><ellipse cx="38" cy="30" rx="13" ry="7" transform="rotate(-38 38 30)" fill="#fff" opacity=".75"/></svg>')
if os.path.exists(OUT + 'top.webp'): os.remove(OUT + 'top.webp')
kes('tas', 958, 954, 1112, 1070)
kes('anahtar', 1222, 954, 1378, 1076)
kes('para', 1500, 968, 1602, 1062)
kes('patlama', 1444, 462, 1642, 606)
# kartlardaki küçük simgeler
for ad, cy in (('ordek', 504), ('blok', 713), ('yaprak', 1131)):
    p = sade[q(cy - 28):q(cy + 28), q(160):q(219)].copy(); h, w = p.shape[:2]; p = cv2.resize(p, (w * 3, h * 3), interpolation=cv2.INTER_LANCZOS4)
    fark = np.abs(p.astype(int) - np.median(p[:12, :12], axis=(0, 1))).max(-1); al = (fark > 26).astype(np.uint8); al = cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.uint8); kon, _ = cv2.findContours(al, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); al[:] = 0; cv2.drawContours(al, kon, -1, 1, -1); al = cv2.erode(al, np.ones((3, 3), np.uint8))
    yy, xx = np.where(al > 0); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1))
    Image.fromarray(np.dstack([cv2.cvtColor(p, cv2.COLOR_BGR2RGB), (cv2.GaussianBlur(al.astype(np.float32), (0, 0), 1.2) * 255).astype(np.uint8)])[c]).save(OUT + 'k-' + ad + '.webp', quality=92, method=6)
# büyüteçli tilki: kart zemini taşırılarak
p = sade[q(543):q(753), q(2284):q(2514)].copy(); h, w = p.shape[:2]; m = np.zeros((h + 2, w + 2), np.uint8); yum = cv2.bilateralFilter(p, 5, 15, 4)
for x in list(range(0, w, 3)):
    for yy in (0,): 
        if not m[yy + 1, x + 1]: cv2.floodFill(yum, m, (x, yy), 0, (4,) * 3, (4,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
for yy in range(0, h, 3):
    for x in (0, w - 1):
        if not m[yy + 1, x + 1]: cv2.floodFill(yum, m, (x, yy), 0, (4,) * 3, (4,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
al = (m[1:-1, 1:-1] == 0).astype(np.uint8); al = cv2.morphologyEx(al, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.uint8)
Image.fromarray(np.dstack([cv2.cvtColor(p, cv2.COLOR_BGR2RGB), (cv2.GaussianBlur(al.astype(np.float32), (0, 0), .8) * 255).astype(np.uint8)])).save(OUT + 'tilki.webp', quality=92, method=6)

if len(sys.argv) > 1:
    t = Image.new('RGB', (1500, 230), '#ff9ad5'); x = 6
    for f in sorted(glob.glob(OUT + '*.webp')):
        if 'oda' in f: continue
        i = Image.open(f).convert('RGBA'); print(os.path.basename(f), i.size); t.paste(i, (x, 4), i); x += i.width + 10
    t.save(sys.argv[1] + '/parca.png'); Image.open(OUT + 'oda.webp').save(sys.argv[1] + '/oda.png')
