"""Soru Kutusu görsellerini proje sahibinin tasarımından keser: python scripts/art/kutu-kirp.py
Kaynak: docs/reference/soru-kutusu-referans.png → public/assets/art/kutu/{tilki,kutu,kup}.webp"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

REF = Image.open('docs/reference/soru-kutusu-referans.png').convert('RGB')
OUT = 'public/assets/art/kutu/'
B = 3  # kenarlar yumuşak olsun diye büyütülmüş hâlde kesilir

def kes(ad, kutu, zemin_mi, sil=(), kaynak=REF):
    im = kaynak.crop(kutu)
    im = im.resize((im.width * B, im.height * B), Image.LANCZOS)
    a = np.asarray(im).astype(int)
    zemin = zemin_mi(a[..., 0], a[..., 1], a[..., 2])
    for x0, y0, x1, y1 in sil:
        zemin[max(0, y0 - kutu[1]) * B:(y1 - kutu[1]) * B, max(0, x0 - kutu[0]) * B:(x1 - kutu[0]) * B] = True
    # yalnızca dışarıdan ulaşılan zemin silinir (gözlük camı, soru işareti kalır)
    m = Image.fromarray(np.where(zemin, 255, 0).astype('uint8')).convert('L')
    m = Image.fromarray(np.pad(np.asarray(m), 1, constant_values=255)).copy()
    ImageDraw.floodfill(m, (0, 0), 128)
    dis = Image.fromarray(np.where(np.asarray(m)[1:-1, 1:-1] == 128, 0, 255).astype('uint8'))
    acik = dis.filter(ImageFilter.MinFilter(13)).filter(ImageFilter.MaxFilter(19))  # kenardaki benekler gider
    dis = Image.fromarray(np.minimum(np.asarray(dis), np.asarray(acik)))
    alfa = dis.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.6))
    im.putalpha(alfa)
    im = im.crop(alfa.getbbox()).resize([int(v * 2 / B) for v in im.crop(alfa.getbbox()).size], Image.LANCZOS)
    im.save(OUT + ad + '.webp', quality=92, method=6)
    print(ad, im.size)

lila = lambda r, g, b: (b > r - 6) & (r > 195)
kes('tilki', (1294, 45, 1530, 262), lila)
kes('kutu', (236, 236, 410, 392), lila, sil=[(383, 236, 410, 274)])
kes('kup', (208, 96, 322, 204), lambda r, g, b: (b - g) < 62)
PANEL = Image.open('docs/reference/ebeveyn-paneli-referans.png').convert('RGB')
kes('kitaplar', (1296, 108, 1590, 218), lambda r, g, b: (b > r - 6) & (r > 170) & (g > 150), sil=[(1296, 100, 1332, 154)], kaynak=PANEL)
