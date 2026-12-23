"""
Giriş sahnesini canlandırma katmanları: python scripts/art/giris-katman.py
Kaynaklar: docs/reference/mentaclass-giris-arka-plan.png (gözü kapalı tilkili sahne) ve proje sahibinin gözü açık tilkisi
(tilki-gozu-acik.png; aynı çizim, sahneye benzerlik dönüşümüyle oturtulur). Çıktı: public/assets/art/giris/katman/*.webp + src/components/girisKatman.ts
"""
import json, os
import cv2, numpy as np
from PIL import Image
R, OUT = 'docs/reference/', 'public/assets/art/giris/katman/'
os.makedirs(OUT, exist_ok=True)
b = cv2.imread(R + 'mentaclass-giris-arka-plan.png'); H, W = b.shape[:2]
a = cv2.imread(R + 'tilki-gozu-acik.png')
M = np.array([[.8704, -.0008, 31.5483], [.0008, .8704, 111.3289]]); M[:, 2] += M[:, :2] @ np.array([300, 330])
K = 2  # yüz katmanları iki kat çözünürlükte (gözler net kalsın)
yer = {}

def poly(p, k=1, yum=0):
    m = np.zeros((H * k, W * k), np.uint8); cv2.fillPoly(m, [np.int32(np.array(p, float) * k * 16)], 255, cv2.LINE_AA, 4)
    return cv2.GaussianBlur(m, (0, 0), yum) if yum else m
def buyut(m, n): return cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1,) * 2))
def kucult(m, n): return cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1,) * 2))
def doldur(img, m, r=5):
    ys, xs = np.where(m > 0); p = 24
    y0, y1, x0, x1 = max(ys.min() - p, 0), ys.max() + p, max(xs.min() - p, 0), xs.max() + p
    o = img.copy(); o[y0:y1, x0:x1] = cv2.inpaint(img[y0:y1, x0:x1], (m[y0:y1, x0:x1] > 0).astype(np.uint8), r, cv2.INPAINT_TELEA); return o
def yaz(ad, img, m, k=1, q=90):
    ys, xs = np.where(m > 3); x0, y0, x1, y1 = xs.min() // k * k, ys.min() // k * k, xs.max() + 1, ys.max() + 1
    c = np.dstack([img[y0:y1, x0:x1, ::-1], m[y0:y1, x0:x1]]); Image.fromarray(c).save(OUT + ad + '.webp', quality=q, method=6)
    yer[ad] = [round(float(v) / k, 2) for v in (x0, y0, x1 - x0, y1 - y0)]
def kes(iz, band=5):
    """elle çizilen iz ±band içinde GrabCut ile gerçek kenara oturur"""
    m = poly(iz); ic, dis = kucult(m, band), buyut(m, band)
    g = np.full((H, W), cv2.GC_BGD, np.uint8); g[dis > 127] = cv2.GC_PR_BGD; g[m > 127] = cv2.GC_PR_FGD; g[ic > 127] = cv2.GC_FGD
    x, y, w, h = cv2.boundingRect((dis > 127).astype(np.uint8)); s = np.s_[max(y - 12, 0):y + h + 12, max(x - 12, 0):x + w + 12]
    gc = g[s].copy(); cv2.grabCut(b[s].copy(), gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    o = np.zeros((H, W), np.uint8); o[s] = np.where((gc == 1) | (gc == 3), 255, 0)
    return cv2.morphologyEx(cv2.medianBlur(o, 3), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))

# ------------------------------------------------------------ tilkinin dış hatları (sahne birimi)
KUYRUK = [(437,581),(420,583),(395,579),(370,583),(345,595),(325,615),(314,640),(310,665),(314,685),(320,672),(333,667),(345,678),(352,695),(356,712),(365,728),(380,742),(400,749),(424,750)]
KUYRUK_IC = [(434,738),(448,720),(468,711),(467,695),(477,660),(484,645),(470,640),(452,629),(441,621),(446,614),(437,609),(443,599)]
BAS_DIS = [(437,582),(420,570),(403,550),(392,525),(384,500),(381,475),(385,461),(397,457),(420,459),(445,467),(478,478),(495,474),(515,474),(525,470),(528,455),(534,437),(543,420),(552,411),(560,409),(572,415),(583,428),(592,442),(599,458),(609,466),(613,478),(622,490),(631,505),(635,522),(645,537),(655,545),(667,543),(667,549),(662,553),(669,557),(671,567),(668,580),(660,590)]
KOL_DIS = [(664,605),(660,618),(650,628),(648,636),(657,655),(668,675),(671,690),(668,698)]
KITAP_UST = [(650,694),(632,694),(615,698),(598,706),(588,712),(575,707),(560,701),(540,699),(510,702),(480,708),(469,711)]
CENE = [(484,644),(515,645),(500,638),(496,625),(497,615),(508,610),(520,609),(526,613),(529,620),(540,621),(549,630),(552,641),(575,644),(590,645),(597,643),(605,636),(617,628),(619,620),(628,613),(638,608),(639,597),(645,591),(653,590),(660,590)]
tilki = kes(KUYRUK + [(434,738),(448,720)] + KITAP_UST[::-1] + KOL_DIS[::-1] + BAS_DIS[::-1])
kitap = poly([(440,728),(448,716)] + KITAP_UST[::-1] + [(668,698),(760,720),(770,790),(420,790),(420,750),(434,738)])
tilki[kitap > 127] = 0
kuyruk = cv2.bitwise_and(tilki, poly(KUYRUK + KUYRUK_IC))
govde = cv2.bitwise_and(cv2.subtract(tilki, kuyruk), poly(CENE + [(680,590),(690,720),(440,720),(467,695)]))
bas0 = cv2.subtract(cv2.subtract(tilki, kuyruk), govde)
KUL_SOL = [(370,440),(478,478),(464,489),(460,503),(461,514),(453,530),(443,552),(437,584),(370,600)]
KUL_SAG = [(500,400),(620,400),(601,462),(590,456),(575,453),(560,455),(552,460),(548,468),(537,469),(524,472)]
kul_sol, kul_sag = (cv2.bitwise_and(bas0, poly(p)) for p in (KUL_SOL, KUL_SAG))
bas = cv2.subtract(cv2.subtract(bas0, kul_sol), kul_sag)

def uzat(m, komsu, n):
    """parça, önündeki parçanın altına n piksel uzar: kımıldarken arada boşluk görünmez"""
    ek = cv2.bitwise_and(buyut(m, n), komsu); ek[m > 0] = 0
    img = b.copy(); dis = cv2.bitwise_and(buyut(ek, 3), cv2.bitwise_not(m)); img = doldur(img, dis, 6)
    return img, cv2.bitwise_or(m, ek)
# kenarda 2 px özgün zemin payı: durağan hâlde ek yeri görünmez
yum = lambda m: cv2.GaussianBlur(buyut(m, 2), (0, 0), .7)

# ------------------------------------------------------------ yüz: iki çizimden göz ve ağız katmanları
b2 = cv2.resize(b, None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC)
w2 = cv2.warpAffine(a, M * K, (W * K, H * K), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def kar(alt, ust, m): m = m[..., None] / 255.; return (alt * (1 - m) + ust * m).astype(np.uint8)
# ten: burun ve yanaklar açık gözlü çizimden; gözlerin yeri kapalı gözlü çizimden, kirpik silinmiş
yuz = kar(b2, w2, poly([(556,581),(580,566),(600,556),(618,566),(630,555),(652,551),(652,574),(628,590),(622,612),(598,618),(570,616),(545,606),(494,606),(494,594),(540,592)], K, 2.4 * K))
KIRPIK = [poly([(496,574),(506,561),(520,556),(540,556),(556,565),(566,580),(556,578),(540,571),(525,572),(516,578),(514,590),(498,589)], K), poly([(601,566),(600,548),(606,535),(618,529),(630,527),(640,540),(636,554),(631,552),(622,545),(614,548),(610,556),(609,566)], K)]
koyu = (b2.max(2) < 150).astype(np.uint8) * 255
kirpik = [buyut(cv2.bitwise_and(koyu, m), 2) for m in KIRPIK]
goztemiz = doldur(b2, buyut(kirpik[0] | kirpik[1], 5), 9)
GOZ = [[(494,540),(570,540),(572,582),(552,588),(520,592),(494,592)], [(596,518),(622,518),(638,536),(642,556),(622,569),(608,567),(598,556)]]
for g in GOZ: yuz = kar(yuz, goztemiz, poly(g, K, 1.6 * K))
# ağız: iki hâl de ayrı katman, tende ağız yok
AGIZ_A = [(563,590),(568,588),(590,594),(603,587),(603,580),(608,580),(618,590),(624,576),(626,584),(612,598),(609,612),(594,617),(576,610),(564,600)]
ten_a = doldur(w2, poly(AGIZ_A, K), 9); fark = cv2.absdiff(w2, ten_a).max(2)
agiz_acik = cv2.GaussianBlur(buyut(cv2.bitwise_and((fark > 14).astype(np.uint8) * 255, poly(AGIZ_A, K)), 2), (0, 0), 1.4)
yuz = doldur(yuz, buyut(cv2.bitwise_and((cv2.absdiff(w2, ten_a).max(2) > 9).astype(np.uint8) * 255, poly(AGIZ_A, K)), 4), 9)
AGIZ_K = [(558,588),(566,590),(590,596),(599,588),(598,581),(603,581),(604,588),(612,588),(615,575),(621,575),(620,588),(608,596),(598,595),(582,603),(566,600)]
ten_k = doldur(b2, poly(AGIZ_K, K), 9)
agiz_kapali = cv2.GaussianBlur(buyut(cv2.bitwise_and((cv2.absdiff(b2, ten_k).max(2) > 22).astype(np.uint8) * 255, poly(AGIZ_K, K)), 1), (0, 0), 1.1)
yaz('agiz-acik', w2, agiz_acik, K, 92); yaz('agiz-kapali', b2, agiz_kapali, K, 92); yer['agiz-kapali'][0] += 4.5
for m, ad in zip(kirpik, ('sol', 'sag')): yaz(f'kapali-{ad}', b2, cv2.GaussianBlur(m, (0, 0), 1.1), K, 92)
AK = {'sol': [(513,581),(513.5,573),(517,565),(523,559),(531,555.6),(541,555.4),(549,558),(556,564),(560.5,572),(563,580),(562.5,584),(557,588.5),(548,591.5),(535,593),(524,592.5),(518,590),(514.5,586)],
      'sag': [(603.4,548),(604.3,540),(607,533.5),(612.5,529.6),(618.5,530.8),(625.5,536.5),(631,544),(634.3,552),(634.3,557.5),(631,563),(624,566.6),(616,567.6),(610.5,564.5),(606.3,557)]}
IRIS = {'sol': [(528.6,573),(529.5,566),(533,560),(538,556),(544,555.5),(551,558),(557,565),(561,573),(562.6,580),(561,585),(556,588.8),(549,590.8),(541,589.5),(534,585),(530,579.5)],
        'sag': [(607.3,545),(609,537),(613,531.5),(618,530.8),(625,536.5),(630,543.5),(633,551),(632.8,558),(630,563),(623.8,566),(617,563),(611.5,556.5),(608.4,551)]}
CEV = {'sol': [(497,576),(500,560),(514,547),(538,545),(556,552),(567,574),(567,586),(550,595),(520,596),(508,590)], 'sag': [(599,550),(602,528),(613,519),(622,518),(632,522),(638,536),(638,556),(633,567),(618,571),(607,567)]}
for ad in ('sol', 'sag'):
    ak, ir = poly(AK[ad], K), poly(IRIS[ad], K)
    # göz akı: irisin yeri akla dolar, üstte kapağın yumuşak gölgesi kalır
    beyaz = w2.copy(); ys, xs = np.where(ak > 0); t = np.clip((np.arange(H * K) - ys.min()) / (ys.max() - ys.min()), 0, 1)[:, None, None]
    renk = np.array([224., 214, 232]) * (1 - t) + np.array([246., 248, 253]) * t; beyaz = kar(beyaz, np.broadcast_to(renk, w2.shape), buyut(ir, 5))
    yaz(f'ak-{ad}', beyaz, buyut(ak, 2), K, 92)
    yaz(f'iris-{ad}', w2, cv2.GaussianBlur(ir, (0, 0), .9), K, 94)
    # çerçeve: kirpik ve göz kenarı; ortası boş, iris altında gezer
    cev = cv2.bitwise_and(poly(CEV[ad], K), cv2.bitwise_not(ak)); tene = cv2.absdiff(w2, yuz).max(2)
    cev = cv2.bitwise_and(cev, buyut(((tene > 30) & (w2.max(2) < 175)).astype(np.uint8) * 255, 3) | cv2.subtract(buyut(ak, 3), ak))
    yaz(f'cerceve-{ad}', w2, cv2.GaussianBlur(cev, (0, 0), .8), K, 94)

# ------------------------------------------------------------ tilkinin gövde parçaları
img, m = uzat(kuyruk, cv2.bitwise_or(bas0, govde), 26); yaz('kuyruk', img, yum(m))
img, m = uzat(kul_sol, bas, 16); yaz('kulak-sol', img, yum(m))
img, m = uzat(kul_sag, bas, 14); yaz('kulak-sag', img, yum(m))
img, m = uzat(bas, govde, 9)
img2 = cv2.resize(img, None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC); ic = cv2.resize(cv2.GaussianBlur(kucult(bas, 3), (0, 0), 1.2), None, fx=K, fy=K)
yaz('bas', kar(img2, yuz, ic), cv2.resize(yum(m), None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC), K, 88)
yaz('govde', b, yum(govde))

# ------------------------------------------------------------ yapraklar, bitkiler: yeşil/sarı pikseller
hsv = cv2.cvtColor(b, cv2.COLOR_BGR2HSV); yesil = ((hsv[..., 0] > 19) & (hsv[..., 0] < 88) & (hsv[..., 1] > 75)).astype(np.uint8) * 255
def bitki(ad, iz, kapa=5):
    m = cv2.bitwise_and(cv2.morphologyEx(cv2.bitwise_and(yesil, poly(iz)), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kapa, kapa))), poly(iz))
    n, l, st, _ = cv2.connectedComponentsWithStats((m > 127).astype(np.uint8)); m = np.where(np.isin(l, [i for i in range(1, n) if st[i, 4] > 90]), 255, 0).astype(np.uint8)
    yaz(ad, b, cv2.GaussianBlur(buyut(m, 1), (0, 0), .7)); return m
bitkiler = [bitki('dal-orta', [(234,-2),(450,-2),(450,75),(300,75),(258,30),(234,26)]), bitki('dal-ust', [(128,-2),(234,-2),(240,58),(190,75),(150,60),(118,40)]),
            bitki('tac', [(-2,-2),(118,-2),(118,40),(195,95),(195,240),(-2,240)]), bitki('dal-sol', [(16,300),(112,300),(112,402),(16,402)]),
            bitki('cali', [(-2,588),(104,588),(100,625),(66,650),(58,735),(-2,735)]), bitki('bitki-sol', [(-2,798),(265,798),(265,943),(-2,943)], 9), bitki('bitki-sag', [(1405,790),(1674,790),(1674,943),(1405,943)], 9)]
# kale ve tepe: arkasından bulut geçer
kale = cv2.bitwise_and(((hsv[..., 1] > 62) | (hsv[..., 2] < 205)).astype(np.uint8) * 255, poly([(606,425),(612,392),(630,372),(655,350),(672,350),(692,384),(735,408),(745,430)]))
kale = cv2.morphologyEx(kale, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)); yaz('kale', b, cv2.GaussianBlur(kale, (0, 0), .7))

# ------------------------------------------------------------ boş sahne: kımıldayan parçaların arkası doldurulur
bos = doldur(b, buyut(tilki, 4) & cv2.bitwise_not(kitap), 7)
for m in bitkiler: bos = doldur(bos, buyut(m, 3), 5)
def bulut(ad, x0, y0, x1, y1, haric=None, yatay=False):
    global bos
    m = np.zeros((H, W), np.uint8); m[y0:y1, x0:x1] = 255
    if haric is not None: m[buyut(haric, 2) > 0] = 0
    # gökyüzü yumuşak bir geçiştir: karşılıklı iki kenar arasında doğrusal doldurulur
    f = bos.astype(float); gok = f.copy()
    ilk, son = (f[y0:y1, x0 - 6:x0].mean(1), f[y0:y1, x1:x1 + 6].mean(1)) if yatay else (f[y0 - 4:y0, x0:x1].mean(0), f[y1:y1 + 4, x0:x1].mean(0))
    ilk, son = (cv2.GaussianBlur(k[:, None] if yatay else k[None], (0, 0), 14).reshape(k.shape) for k in (ilk, son))
    t = np.linspace(0, 1, (x1 - x0) if yatay else (y1 - y0))
    gok[y0:y1, x0:x1] = ilk[:, None] * (1 - t)[None, :, None] + son[:, None] * t[None, :, None] if yatay else ilk[None] * (1 - t)[:, None, None] + son[None] * t[:, None, None]
    gecis = cv2.GaussianBlur(kucult(m, 6), (0, 0), 3)[..., None] / 255.; gok = f * (1 - gecis) + gok * gecis if haric is None else gok
    d = np.abs(f - gok).max(2)
    al = np.clip((d - 5) / 26, 0, 1) * (m > 0); al = cv2.GaussianBlur((al * 255).astype(np.uint8), (0, 0), .8)
    renk = bos
    if haric is not None:  # kalenin önünde kalan delik kapanır: bulut kayınca görünmesin
        delik = cv2.bitwise_and(buyut(haric, 3), poly([(x0, y0), (x1, y0), (x1, 362), (x0, 362)])); renk = doldur(bos, delik, 4); al = doldur(cv2.merge([al] * 3), delik, 4)[..., 0]
    yaz(ad, renk, al); bos = np.where(m[..., None] > 0, gok, bos).astype(np.uint8)
bulut('bulut-buyuk', 1050, 72, 1372, 162); bulut('bulut-orta', 462, 214, 636, 268); bulut('bulut-kale', 566, 300, 776, 370, kale, True)
Image.fromarray(bos[..., ::-1]).save(OUT + 'bos.webp', quality=88, method=6)

# ------------------------------------------------------------ uçuşanlar: gözü açık çizimdeki yapraklar ve kelebek
for ad, dosya, kutu in (('yaprak-1', 'giris-yaprak-kelebek.png', (0, 60)), ('yaprak-2', 'giris-yaprak-kelebek.png', (60, 120)), ('kelebek', 'giris-kelebek.png', (0, 82))):
    i = cv2.imread(R + dosya)[:, kutu[0]:kutu[1]]; h = cv2.cvtColor(i, cv2.COLOR_BGR2HSV); m = ((h[..., 0] < 62) & (h[..., 1] > 70)).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)); n, l, st, _ = cv2.connectedComponentsWithStats(m); m = np.where(l == 1 + st[1:, 4].argmax(), 255, 0).astype(np.uint8)
    m = cv2.GaussianBlur(m, (0, 0), .7); ys, xs = np.where(m > 8); s = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    Image.fromarray(np.dstack([i[s][..., ::-1], m[s]])).save(OUT + ad + '.webp', quality=92)
open('src/components/girisKatman.ts', 'w', encoding='utf8', newline='\n').write('/** scripts/art/giris-katman.py üretir: her katmanın sahnedeki yeri [x, y, en, boy] (1672 × 941) */\nexport const YER = ' + json.dumps(yer).replace('], "', '],\n  "').replace('{"', '{\n  "').replace(']}', '],\n}') + ' as const\n')
print(sum(os.path.getsize(OUT + f) for f in os.listdir(OUT)) // 1024, 'KB')
# denetim: katmanlar üst üste konunca özgün sahne çıkmalı
def ust(z, ad, dx=0):
    x, y, en, boy = yer[ad]; c = Image.open(OUT + ad + '.webp').resize((round(en), round(boy)), Image.LANCZOS); z.alpha_composite(c, (round(x + dx), round(y)))
z = Image.open(OUT + 'bos.webp').convert('RGBA'); z.save('screenshots/katman-bos.png')
for n in ('bulut-buyuk', 'bulut-orta', 'bulut-kale', 'kale', 'cali', 'dal-sol', 'tac', 'dal-ust', 'dal-orta', 'bitki-sol', 'bitki-sag', 'kuyruk', 'kulak-sol', 'kulak-sag', 'bas'): ust(z, n)
k = z.copy(); [ust(k, n) for n in ('kapali-sol', 'kapali-sag', 'agiz-kapali', 'govde')]; k.save('screenshots/katman-kapali.png')
[ust(z, n) for n in ('ak-sol', 'ak-sag', 'iris-sol', 'iris-sag', 'cerceve-sol', 'cerceve-sag', 'agiz-acik', 'govde')]; z.save('screenshots/katman-acik.png')
fark = cv2.absdiff(np.array(k.convert('RGB'))[..., ::-1], b); print('özgün sahneyle ortalama fark', fark.mean().round(2)); cv2.imwrite('screenshots/katman-fark.png', cv2.convertScaleAbs(fark, alpha=3))
