"""Tanıtım sayfasının ekran görüntüleri: screenshots/tanitim/ham (örnek hesap; veli: tanitim-cek.mjs) → public/assets/art/tanitim"""
import os
from PIL import Image
# (çıktı, ham, kutu, ölçek): plan/deney 800×500 ızgarasında, veli 1180×820 ekranında
for ad, ham, kutu, k in [('plan', 'plan', (145, 55, 790, 428), 2.4), ('deney', 'deney', (0, 43, 800, 493), 2.4), ('ders', 'ders', (0, 0, 1180, 630), 2), ('veli', 'veli', (204, 266, 1168, 680), 2), ('veli-dar', 'veli', (204, 376, 653, 680), 2)]:
    yol = f'screenshots/tanitim/ham/{ham}.png'
    if not os.path.exists(yol): print('ham yok:', ham); continue
    m = Image.open(yol).convert('RGB').crop(tuple(round(v * k) for v in kutu))
    m.thumbnail((1440, 1440)); m.save(f'public/assets/art/tanitim/{ad}.webp', quality=84, method=6); print(ad, m.size)
