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

class Sahne16(Kesim):
    """17. deneyden başlayarak: koordinatlar referansın 1600x900 görünümüne göredir"""
    k = 1.68
    def n(s, *v): return [int(round(q * s.k)) for q in v]
    def sat(s, x0, y0, x1, y1, w=4): a, u, b, d = s.n(x0, y0, x1, y1); s.satir(a, u, b, d, w)
    def dikey(s, x0, y0, x1, y1, v0, v1): a, u, b, d, v, w = s.n(x0, y0, x1, y1, v0, v1); s.im[u:d, a:b] = np.median(s.im[v:w, a:b], axis=0)[None] + s.rng.normal(0, 1, (d - u, b - a, 1))
    def dgecis(s, x0, y0, x1, y1, w=4):
        a, u, b, d = s.n(x0, y0, x1, y1); U = np.median(s.im[u - w:u, a:b], axis=0)[None]; D = np.median(s.im[d:d + w, a:b], axis=0)[None]; t = np.linspace(0, 1, d - u)[:, None, None]; s.im[u:d, a:b] = U * (1 - t) + D * t + s.rng.normal(0, 1, (d - u, b - a, 1))
    def tekyan(s, x0, y0, x1, y1, kay, w=4):
        """yalnızca kay sütunundan doldurur"""
        a, u, b, d, c = s.n(x0, y0, x1, y1, kay); s.im[u:d, a:b] = np.median(s.im[u:d, c - w:c + w], axis=1)[:, None] + s.rng.normal(0, 1, (d - u, b - a, 1))
    def kopya(s, x0, y0, x1, y1, dx, dy=0): a, u, b, d, p, q = s.n(x0, y0, x1, y1, dx, dy); s.im[u:d, a:b] = s.im[u + q:d + q, a + p:b + p].copy()
    def ince(s, pts, kal=5, r=4):
        """çizgi ya da nokta: çevresinden doldurulur"""
        m = np.zeros(s.im.shape[:2], np.uint8); cv2.polylines(m, [np.round(np.array(pts, float) * s.k).astype(int)], False, 255, int(kal * s.k)); s.sil(m, r)
    def ayir(s, ad, kutu, kesin=(), olmaz=(), f=2, tur=8, kaynak=None):
        """GrabCut: kesin nesne ve kesin zemin çokgenleriyle"""
        x0, y0, x1, y1 = kutu; a, u, b, d = s.n(*kutu); p = (s.ham if kaynak is None else kaynak)[u:d, a:b]; m = np.full(p.shape[:2], cv2.GC_PR_FGD, np.uint8); m[:3] = m[-3:] = 0; m[:, :3] = m[:, -3:] = 0
        for L, v in ((olmaz, 0), (kesin, 1)):
            for q in L: cv2.fillPoly(m, [np.round((np.array(q, float) - (x0, y0)) * s.k).astype(int)], v)
        cv2.grabCut(p, m, None, np.zeros((1, 65)), np.zeros((1, 65)), tur, cv2.GC_INIT_WITH_MASK); al = tek(((m == 1) | (m == 3)).astype(np.uint8)).astype(np.float32)
        return s._yaz(ad, p, al, (a, u), f)
    def cokgen(s, ad, pts, f=3, delik=(), acik=None):
        """elle çizilen sınır; acik: kenardan içeri bu parlaklıktan açık zemin de atılır"""
        P = np.array(pts, float); x0, y0 = np.floor(P.min(0) - 3); x1, y1 = np.ceil(P.max(0) + 3); a, u, b, d = s.n(x0, y0, x1, y1); m = np.zeros(((d - u) * 4, (b - a) * 4), np.uint8); cv2.fillPoly(m, [np.round((P * s.k - (a, u)) * 4).astype(int)], 1)
        for q in delik: cv2.fillPoly(m, [np.round((np.array(q, float) * s.k - (a, u)) * 4).astype(int)], 0)
        if acik:
            g = cv2.resize(cv2.GaussianBlur(s.ham[u:d, a:b], (0, 0), .6), (m.shape[1], m.shape[0]), interpolation=cv2.INTER_CUBIC); bos = np.where((m == 0) | (g.min(-1) > acik), 1, 0).astype(np.uint8); mk = np.zeros((m.shape[0] + 2, m.shape[1] + 2), np.uint8); cv2.floodFill(bos, mk, (0, 0), 2); m = tek(cv2.morphologyEx((bos != 2).astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)))
        return s._yaz(ad, s.ham[u:d, a:b], cv2.resize(m.astype(np.float32), (b - a, d - u), interpolation=cv2.INTER_AREA), (a, u), f)
    def _yaz(s, ad, p, al, bas, f):
        g = keskin(buyut(p.astype(np.float32), f), .4); al = np.clip((cv2.GaussianBlur(cv2.resize(al, None, fx=f, fy=f, interpolation=cv2.INTER_LINEAR), (0, 0), 1.5) - .5) * 2.4 + .35, 0, 1); yy, xx = np.where(al > .03); c = (slice(yy.min(), yy.max() + 1), slice(xx.min(), xx.max() + 1)); s.webp(ad, g[c], (al[c] * 255).astype(np.uint8))
        print(ad, *[round(float(v), 1) for v in ((bas[0] + xx.min() / f) / s.k, (bas[1] + yy.min() / f) / s.k - 84, (xx.max() - xx.min()) / f / s.k, (yy.max() - yy.min()) / f / s.k)])
    def sahne(s, ad, ust=84, alt=900):
        u, d = s.n(ust, alt); i = cv2.resize(s.im[u:d], (2200, int((d - u) * 2200 / s.im.shape[1])), interpolation=cv2.INTER_AREA); s.webp(ad, keskin(i, .2), q=88)
    def onizle(s, dosya, sahne, parcalar):
        t = Image.new('RGB', (1900, 1560), '#ff9ad5'); i = Image.open(s.OUT + sahne + '.webp'); t.paste(i.resize((1900, i.height * 1900 // 2200)), (0, 0)); x, y = 0, 975
        for f in parcalar:
            q = Image.open(s.OUT + f + '.webp').convert('RGBA'); q.thumbnail((460, 285))
            if x + q.width > 1890: x = 0; y += 292
            t.paste(q, (x, y), q); x += q.width + 8
        t.save(dosya)
