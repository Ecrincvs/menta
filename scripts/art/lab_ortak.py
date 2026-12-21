"""Lab kesim betiklerinin ortak işleri (6. deneyden başlayarak)."""
import cv2, numpy as np, os
from PIL import Image

def buyut(p, f): return np.clip(cv2.resize(p, None, fx=f, fy=f, interpolation=cv2.INTER_LANCZOS4), 0, 255)
def keskin(p, g=.55): return np.clip(p * (1 + g) - cv2.GaussianBlur(p, (0, 0), 1.6) * g, 0, 255)
def tek(al):
    """yalnızca en büyük parça, içi dolu"""
    n, et, ist, _ = cv2.connectedComponentsWithStats(al); al = (et == 1 + ist[1:, 4].argmax()).astype(np.uint8); kon, _ = cv2.findContours(al, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); al[:] = 0; cv2.drawContours(al, kon, -1, 1, -1); return al
class Kesim:
    def __init__(s, kaynak, cikis, tohum):
        s.ham = cv2.imread(kaynak); s.im = s.ham.astype(np.float32); s.OUT = cikis; os.makedirs(cikis, exist_ok=True); s.rng = np.random.default_rng(tohum)
    def satir(s, a, u, b, d, w=5, doku=1.0):
        """satır satır soldan sağa geçiş (yatay çizgiler korunur)"""
        L = np.median(s.im[u:d, a - w:a], axis=1)[:, None]; R = np.median(s.im[u:d, b:b + w], axis=1)[:, None]; t = np.linspace(0, 1, b - a)[None, :, None]; t = t * t * (3 - 2 * t); s.im[u:d, a:b] = L * (1 - t) + R * t + s.rng.normal(0, doku, (d - u, b - a, 1))
    def sil(s, m, r=4): s.im = cv2.inpaint(np.clip(s.im, 0, 255).astype(np.uint8), m, r, cv2.INPAINT_TELEA).astype(np.float32)
    def webp(s, ad, bgr, a=None, q=90):
        rgb = cv2.cvtColor(np.clip(bgr, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB); Image.fromarray(rgb if a is None else np.dstack([rgb, a])).save(s.OUT + ad + '.webp', quality=q, method=4)
    def nesne(s, ad, x0, y0, x1, y1, esik=22, f=5, delik=False):
        """düz zemindeki küçük resim"""
        g = buyut(s.ham[y0:y1, x0:x1].astype(np.float32), f); g = keskin(cv2.bilateralFilter(g.astype(np.float32), 9, 18, 5), .8); z = np.median(np.concatenate([g[:3 * f].reshape(-1, 3), g[-2 * f:].reshape(-1, 3)]), axis=0)
        al = (np.abs(cv2.GaussianBlur(g, (0, 0), 1.5) - z).max(-1) > esik).astype(np.uint8); al = tek(cv2.morphologyEx(al, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))); al = cv2.erode(al, np.ones((5, 5), np.uint8))
        if delik: al[cv2.dilate(cv2.morphologyEx((np.abs(cv2.GaussianBlur(g, (0, 0), 1.5) - z).max(-1) < 12).astype(np.uint8), cv2.MORPH_OPEN, np.ones((6, 6), np.uint8)), np.ones((4, 4), np.uint8)) > 0] = 0
        a = cv2.GaussianBlur(al.astype(np.float32) * 255, (0, 0), 1.3)
        yy, xx = np.where(a > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); s.webp(ad, g[c], a[c].astype(np.uint8)); print(ad, a[c].shape)
    def tilki(s, x0, y0, x1, y1, ad='tilki', tol=5, f=3):
        """düz zeminden kenardan taşırarak ayrılır"""
        p = buyut(s.ham[y0:y1, x0:x1].astype(np.float32), f); p = keskin(cv2.bilateralFilter(p.astype(np.float32), 7, 14, 4), .6).astype(np.uint8); h, w = p.shape[:2]; mk = np.zeros((h + 2, w + 2), np.uint8); yum = cv2.bilateralFilter(p, 7, 20, 5)
        for q in [(x, 2) for x in range(0, w, 6)] + [(x, yy) for yy in range(0, h - 3, 6) for x in (2, w - 3)]:
            if not mk[q[1] + 1, q[0] + 1] and p[q[1], q[0]].min() > 160: cv2.floodFill(yum, mk, q, 0, (tol,) * 3, (tol,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
        al = tek(cv2.morphologyEx((mk[1:-1, 1:-1] == 0).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))); a = cv2.GaussianBlur(cv2.erode(al, np.ones((3, 3), np.uint8)).astype(np.float32) * 255, (0, 0), 1.1); yy, xx = np.where(a > 8); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); s.webp(ad, p[c], a[c].astype(np.uint8)); print(ad, a[c].shape)
    def pano(s, dosya, sahneler, parcalar):
        t = Image.new('RGB', (1800, 1800), '#ff9ad5'); y = 0
        for f in sahneler: i = Image.open(s.OUT + f + '.webp').convert('RGB'); i = i.resize((1359, i.height * 1359 // i.width)); t.paste(i, (0, y)); y += i.height + 6
        x = 4
        for f in parcalar:
            i = Image.open(s.OUT + f + '.webp').convert('RGBA')
            if i.height > 420: i = i.resize((i.width * 420 // i.height, 420))
            if x + i.width > 1790: x = 4; y += 300
            t.paste(i, (x, y), i); x += i.width + 8
        t.save(dosya)
