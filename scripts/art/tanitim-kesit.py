"""Tanıtım sayfası örnek ekranları: screenshots/tanitim/ham/k-*.png (tanitim-kesit.mjs) → public/assets/art/tanitim/*.webp"""
import glob, os
from PIL import Image
for y in sorted(glob.glob('screenshots/tanitim/ham/k-*-[123]*.png')):
    ad = os.path.basename(y)[2:-4]
    m = Image.open(y).convert('RGB'); m.thumbnail((1500, 1500) if ad.endswith('-1') else (1000, 1100)); m.save(f'public/assets/art/tanitim/{ad}.webp', quality=86, method=6); print(ad, m.size)
