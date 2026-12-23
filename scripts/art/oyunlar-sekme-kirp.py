"""Oyunlar sekmesi resimleri: docs/reference/oyunlar-referans.png → public/assets/art/oyunlar/*.webp"""
import cv2, numpy as np, os
im = cv2.imread('docs/reference/oyunlar-referans.png')
CIKTI = 'public/assets/art/oyunlar'; os.makedirs(CIKTI, exist_ok=True)
KAT = 3

def buyut(k):
    k = cv2.resize(k, None, fx=KAT, fy=KAT, interpolation=cv2.INTER_LANCZOS4)
    return cv2.addWeighted(k, 1.5, cv2.GaussianBlur(k, (0, 0), 2.2), -0.5, 0)
def yaz(ad, k, a=None, kalite=90):
    if a is not None: k = np.dstack([k, a])
    cv2.imwrite(f'{CIKTI}/{ad}.webp', k, [cv2.IMWRITE_WEBP_QUALITY, kalite]); print(ad, k.shape)

# oyun kartlarının solundaki renkli yuvarlak alan + simge: x0, y0, x1, y1
KART = {'satranc': (47, 388, 190, 506), 'kizma': (480, 388, 616, 506), 'dort': (47, 521, 189, 638), 'xox': (481, 521, 618, 636),
        'sos': (47, 654, 191, 770), 'birlestir': (481, 652, 617, 770), 'solo': (46, 794, 190, 911)}
for ad, (x0, y0, x1, y1) in KART.items():
    ek = 9 if ad == 'solo' else 0  # ok, alanın dışına taşar
    k = im[y0:y1, x0:x1 + ek]; b = buyut(k); H, W = b.shape[:2]; w = (x1 - x0) * KAT
    yy, xx = np.mgrid[0:H, 0:W].astype(float) + .5
    i = 3
    m = np.ones((H, W)) * (xx < w) * (xx > i) * (yy > i) * (yy < H - i)
    r = 38 * KAT  # sol köşeler kartın köşesi
    for cy, s in ((r, yy < r), (H - r, yy > H - r)):
        m = np.where(s & (xx < r) & ((xx - r) ** 2 + (yy - cy) ** 2 > (r - i) ** 2), 0, m)
    rx, ry = w * .36, H / 2 - i  # sağ kenar yarım elips
    m = np.where((xx > w - rx) & (((xx - (w - rx)) / rx) ** 2 + ((yy - H / 2) / ry) ** 2 > 1), 0, m)
    if ad == 'solo':
        hsv = cv2.cvtColor(b, cv2.COLOR_BGR2HSV); m = np.where((xx > w * .7) & (yy < H * .5) & (hsv[..., 1] > 130), 1, m)
    a = cv2.GaussianBlur((m * 255).astype(np.uint8), (0, 0), 1.3)
    yaz(ad, b, a)

def kes(ad, kutu, zemin_esik, doldur):
    """nesneyi düz geçişli zeminden ayırır: zemin, kutunun kenarlarından ikinci derece yüzeyle kestirilir"""
    x0, y0, x1, y1 = kutu; k = im[y0:y1, x0:x1].astype(float); h, w = k.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w] / max(h, w); A = np.stack([np.ones_like(xx), xx, yy, xx * yy, xx ** 2, yy ** 2], -1).reshape(-1, 6)
    kenar = np.zeros((h, w), bool); kenar[:4] = kenar[-4:] = kenar[:, :4] = kenar[:, -4:] = True
    z = np.stack([A @ np.linalg.lstsq(A[kenar.ravel()], k[..., c][kenar], rcond=None)[0] for c in range(3)], -1).reshape(h, w, 3)
    f = np.linalg.norm(k - z, axis=2); m = (f > zemin_esik).astype(np.uint8)
    n, et, ist, _ = cv2.connectedComponentsWithStats(m); 
    for i in range(1, n):
        a0, b0, gw, gh, alan = ist[i]
        # küçük lekeler ve kutunun kenarına değen komşu öğeler (ok düğmesi)
        if alan < 25 or (alan < 900 and (a0 == 0 or b0 == 0 or a0 + gw == w or b0 + gh == h)): m[et == i] = 0
    if doldur:
        c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(m, c, -1, 1, -1)
    a = cv2.resize(m * 255, None, fx=KAT, fy=KAT, interpolation=cv2.INTER_CUBIC); a = cv2.GaussianBlur(a, (0, 0), 3.2)
    a = np.clip((a.astype(float) - 115) * 255 / 100, 0, 255).astype(np.uint8)
    yaz(ad, buyut(im[y0:y1, x0:x1]), a)
kes('zarf', (298, 48, 424, 163), 62, True)
kes('kupa', (733, 40, 896, 166), 62, True)

# arkadaş panelinin altındaki manzara (üstü ekranda yumuşak geçişle erir); yuvarlak köşeler zeminle doldurulur
x0, y0, x1, y1 = 950, 706, 1593, 930
k = im[y0:y1, x0:x1].copy(); h, w = k.shape[:2]; m = np.zeros((h, w), np.uint8); r = 40
for cx, sol in ((r, True), (w - r, False)):
    q = np.zeros((h, w), np.uint8); q[h - r:, (0 if sol else w - r):(r if sol else w)] = 255; cv2.circle(q, (cx, h - r), r - 3, 0, -1); m |= q
k = cv2.inpaint(k, m, 5, cv2.INPAINT_TELEA)
yaz('manzara', cv2.resize(buyut(k), (w * 2, h * 2), interpolation=cv2.INTER_AREA), kalite=88)
