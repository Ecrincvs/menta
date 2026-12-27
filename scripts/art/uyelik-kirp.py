"""Üyelik kartlarının üst resimleri: docs/reference/uyelik-referans.png → public/assets/art/giris/uye-*.webp
Yuvarlak köşeler ve resme çizilmiş simge dairesi doldurulur (simgeyi uygulama kendisi çizer)."""
import cv2, numpy as np
im = cv2.imread('docs/reference/uyelik-referans.png')
for ad, (x0, x1, cx) in {'ogrenci': (98, 469, 283), 'ogretmen': (506, 857, 681), 'veli': (893, 1245, 1068), 'sinif': (1281, 1644, 1462)}.items():
    y0, y1 = 293, 486
    k = im[y0:y1, x0:x1].copy(); h, w = k.shape[:2]; m = np.zeros((h, w), np.uint8)
    r = 46
    for c in (r, w - r):  # köşeler: dairenin dışı
        kose = np.zeros((h, w), np.uint8); kose[:r, (0 if c == r else w - r):(r if c == r else w)] = 255
        cv2.circle(kose, (c, r), r - 5, 0, -1); m |= kose
    cv2.circle(m, (cx - x0, 482 - y0), 41, 255, -1)
    k = cv2.inpaint(k, m, 5, cv2.INPAINT_TELEA)
    k = cv2.resize(k, (w * 2, h * 2), interpolation=cv2.INTER_LANCZOS4)
    k = cv2.addWeighted(k, 1.7, cv2.GaussianBlur(k, (0, 0), 2.2), -0.7, 0)  # büyütmenin yumuşaklığını alır
    cv2.imwrite(f'public/assets/art/giris/uye-{ad}.webp', k, [cv2.IMWRITE_WEBP_QUALITY, 88])
