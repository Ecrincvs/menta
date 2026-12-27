"""Giriş sahnesinin mavi hâli: mor/pembe-lila tonlar maviye çekilir, tilki, ağaç, çiçek ve çimen aynı kalır.
public/assets/art/giris/{arka,katman/*}.webp → <hedef>/ (özgün dosyalar değişmez). Kullanım: python scripts/art/giris-mavi.py [hedef]"""
import sys, os, numpy as np
from PIL import Image
K = 'public/assets/art/giris/'
H = sys.argv[1] if len(sys.argv) > 1 else K + 'mavi/'
os.makedirs(H, exist_ok=True)
def mavi(im, sag=0):
    # sag: bu sütundan sonra ufuktaki açık pembe/şeftali ışık da maviye döner
    a = np.asarray(im.convert('RGBA')).astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a[..., :3].max(-1), a[..., :3].min(-1); d = np.maximum(mx - mn, 1e-3)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    # morun payı: 225°–335° arası, kenarlarda yumuşak; hedef açı 210° civarı
    w = np.clip((h - 215) / 15, 0, 1) * np.clip((345 - h) / 25, 0, 1)
    if sag:
        yer = np.clip((np.arange(a.shape[1]) - sag) / 80, 0, 1)[None, :]
        s0 = d / np.maximum(mx, 1)
        w = np.maximum(w, yer * np.clip((.34 - s0) / .1, 0, 1) * np.clip((mx - 205) / 20, 0, 1) * ((h > 300) | (h < 60)))
    yeni = 206 + np.clip(np.where(h < 60, h + 360, h) - 215, 0, 60) * .10
    s = d / np.maximum(mx, 1); s2 = np.clip(s * 1.25 + .02 * (s > .02), 0, 1); v = mx
    k = lambda n: (n + yeni / 60) % 6
    ton = np.stack([v - v * s2 * np.clip(np.minimum(k(n), 4 - k(n)), 0, 1) for n in (5, 3, 1)], -1)
    a[..., :3] = a[..., :3] * (1 - w[..., None]) + ton * w[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGBA')
mavi(Image.open(K + 'arka.webp'), 1000).convert('RGB').save(H + 'arka.webp', quality=90)
for ad in ('bos', 'bulut-buyuk', 'bulut-orta', 'bulut-kale', 'kale', 'cerceve-sol', 'cerceve-sag'):
    i = Image.open(K + 'katman/' + ad + '.webp'); o = mavi(i, 1000 if ad == 'bos' else 0)
    (o.convert('RGB') if i.mode == 'RGB' else o).save(H + ad + '.webp', quality=90)
