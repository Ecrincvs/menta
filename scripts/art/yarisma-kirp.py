"""Yarışma Modu resimleri: docs/reference/yarisma-mavi-referans.png → public/assets/art/yarisma/*.webp
Çocuklar ve kupalı kitaplar zeminden ayrılır (saydam); simgeler kodda çizilir (screens/yarisma/ikonlar.tsx)."""
import cv2, numpy as np, os
im = cv2.imread('docs/reference/yarisma-mavi-referans.png')
os.makedirs('public/assets/art/yarisma', exist_ok=True)

# tabletteki kitap amblemi başka bir markayı andırıyor: silinir, yerine düz yuvarlak (proje sahibi 2026-12-23)
m = np.zeros(im.shape[:2], np.uint8); cv2.rectangle(m, (937, 396), (983, 435), 255, -1)
im = cv2.inpaint(im, m, 7, cv2.INPAINT_TELEA)
buyuk = cv2.resize(im[380:450, 920:1000], None, fx=8, fy=8, interpolation=cv2.INTER_CUBIC)
cv2.circle(buyuk, (40 * 8, 35 * 8), 12 * 8, (252, 217, 184), -1, cv2.LINE_AA)
im[380:450, 920:1000] = cv2.resize(buyuk, (80, 70), interpolation=cv2.INTER_AREA)

def kaydet(ad, k, a, kat=2):
    h, w = a.shape
    k = cv2.resize(k, (w * kat, h * kat), interpolation=cv2.INTER_LANCZOS4)
    k = cv2.addWeighted(k, 1.6, cv2.GaussianBlur(k, (0, 0), 2.0), -0.6, 0)
    a = cv2.GaussianBlur(cv2.resize(a, (w * kat, h * kat), interpolation=cv2.INTER_CUBIC), (0, 0), 1.0)
    a = np.clip((a.astype(np.float32) - 90) * 255 / 130, 0, 255).astype(np.uint8)  # kenarı biraz içeri al
    cv2.imwrite(f'public/assets/art/yarisma/{ad}.webp', np.dstack([k, a]), [cv2.IMWRITE_WEBP_QUALITY, 90])

def grab(x0, y0, x1, y1, on, arka):
    k = im[y0:y1, x0:x1].copy(); m = np.full(k.shape[:2], cv2.GC_PR_BGD, np.uint8)
    for p in on: cv2.fillPoly(m, [np.array(p) - (x0, y0)], cv2.GC_PR_FGD)
    for p in arka: cv2.fillPoly(m, [np.array(p) - (x0, y0)], cv2.GC_BGD)
    cv2.grabCut(k, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
    a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
    n, l, s, _ = cv2.connectedComponentsWithStats(a)
    a = np.isin(l, [i for i in range(1, n) if s[i, 4] > 400]).astype(np.uint8) * 255
    ters, lt, st, _ = cv2.connectedComponentsWithStats(255 - a)
    for i in range(1, ters):
        # içteki küçük delikler ve mavi zemin olmayan yerler (ağız, giysi) dolu kalır
        if st[i, 4] < 260 or (st[i, 4] < 6000 and x0 > 600 and k[lt == i][:, 0].mean() < k[lt == i][:, 2].mean() + 12): a[lt == i] = 255
    return k, a

# çocuklar
k, a = grab(650, 150, 1160, 443,
  [[(668,446),(690,385),(722,330),(745,300),(712,250),(715,215),(745,165),(815,155),(870,180),(880,215),(868,300),(850,325),(880,350),(893,370),(940,365),(950,330),(945,260),(975,215),(1040,212),(1080,214),(1125,240),(1110,290),(1130,370),(1135,446)]],
  [[(650,150),(700,150),(700,330),(650,400)], [(890,150),(1160,150),(1160,205),(900,205)], [(1145,206),(1160,206),(1160,446),(1145,446)]])
kaydet('cocuklar', k, a)
# kupa ve kitaplar (açık kart zemini)
k, a = grab(45, 596, 366, 856,
  [[(66,700),(100,652),(150,665),(160,610),(330,606),(330,680),(290,725),(358,738),(358,830),(210,850),(70,800)]],
  [[(45,596),(150,596),(90,645),(45,690)], [(340,596),(366,596),(366,720),(340,700)]])
kaydet('kupa', k, a)
