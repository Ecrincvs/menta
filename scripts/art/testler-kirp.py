"""Testler sayfasının simgeleri: proje sahibinin görselinden (docs/reference/testler-referans-3.png). Simgeler ayrılıp yerelde Real-ESRGAN (BSD-3) ile
4 kat netleştirildi (testler-referans-3-simgeler-4x.webp); burada zeminleri saydam yapılır. Görselde büyük hâli olmayan deney şişesi ve küre ana sayfanın görselindendir.
Çalıştır: python scripts/art/testler-kirp.py → public/assets/art/testler/"""
import os, cv2, numpy as np
from PIL import Image
K = 'public/assets/art/testler'; os.makedirs(K, exist_ok=True)
A = np.asarray(Image.open('docs/reference/testler-referans-3-simgeler-4x.webp').convert('RGB')); H = np.asarray(Image.open('docs/reference/ana-sayfa-referans-4x.webp').convert('RGB'))
def yaz(a, al, ad):
    y, x = np.where(al > 0.04); s = np.s_[max(0, y.min() - 2):y.max() + 3, max(0, x.min() - 2):x.max() + 3]
    Image.fromarray(np.dstack([a, (al * 255).astype('uint8')])[s], 'RGBA').save(f'{K}/{ad}.webp', quality=92, method=6)
def doygun(a): return cv2.cvtColor(a, cv2.COLOR_RGB2HSV)[..., 1].astype('float32')
def dolu(a, ad, esik=78, kapa=9, ek=None):
    """dış çizgisi kapalı nesne: çizginin içi dolu, dışı saydam"""
    f = ((doygun(a) > esik) | (a.max(2) < 120)).astype('uint8'); f = cv2.morphologyEx(cv2.copyMakeBorder(f, 20, 20, 20, 20, cv2.BORDER_CONSTANT), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (kapa, kapa)))[20:-20, 20:-20]
    if ek: cv2.fillPoly(f, [np.array(ek)], 1)  # rengi zemine çok yakın yer elle eklenir
    k = [c for c in cv2.findContours(f, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0] if cv2.contourArea(c) > 400]; m = np.zeros(f.shape, 'uint8'); cv2.drawContours(m, k, -1, 1, -1)
    yaz(a, cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), 'uint8')).astype('float32'), (0, 0), 1.0), ad)
kes = lambda x0, y0, x1, y1: A[y0 * 4 + 5:y1 * 4 - 5, x0 * 4 + 5:x1 * 4 - 5].copy()
dolu(kes(241, 0, 401, 118), 'turkce', 66, ek=[(314, 112), (330, 95), (360, 78), (400, 64), (440, 59), (500, 62), (534, 74), (541, 96), (556, 106), (560, 360), (314, 388)]); dolu(kes(182, 118, 292, 230), 'matematik'); dolu(kes(292, 118, 402, 220), 'baslik'); dolu(kes(292, 232, 356, 284), 'hayat')
dolu(H[585:885, 145:405].copy(), 'fen', 132, 13)
dolu(kes(402, 118, 462, 176), 'u1', 110); dolu(kes(462, 118, 532, 176), 'u2'); dolu(kes(104, 232, 160, 288), 'u3'); dolu(kes(160, 232, 230, 288), 'u4')
for k, ad in (((0, 118, 182, 232), 'cicek'), ((0, 0, 120, 118), 'cicek-sol'), ((120, 0, 241, 118), 'cicek-sag')):  # çiçekler: doygun renk
    a = kes(*k)
    if ad != 'cicek': a = a[:-28]
    al = np.clip((doygun(a) - 62) / 26, 0, 1); n, et, st, _ = cv2.connectedComponentsWithStats((al > 0.2).astype('uint8')); al *= np.isin(et, [i for i in range(1, n) if st[i, 4] > 700])
    ust = (al > 0.5).astype('uint8'); ust[int(len(al) * 0.52):] = 0; ust = cv2.morphologyEx(ust, cv2.MORPH_CLOSE, np.ones((5, 5), 'uint8')); cv2.drawContours(ust, cv2.findContours(ust, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], -1, 1, -1); al = np.maximum(al, ust); yaz(a, cv2.GaussianBlur(al, (0, 0), 0.7), ad)
a = H[575:905, 905:1215].copy(); m = np.full(a.shape[:2], cv2.GC_BGD, 'uint8'); cv2.circle(m, (147, 143), 128, cv2.GC_PR_FGD, -1); cv2.rectangle(m, (75, 225), (222, 315), cv2.GC_PR_FGD, -1); cv2.circle(m, (147, 143), 92, cv2.GC_FGD, -1); cv2.ellipse(m, (147, 143), (112, 112), 0, 95, 243, cv2.GC_FGD, 7)
cv2.grabCut(a, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK); yaz(a, cv2.GaussianBlur(np.isin(m, (1, 3)).astype('float32'), (0, 0), 1.0), 'tarih')
