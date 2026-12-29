/**
 * Abonelik tasarımından (docs/reference/abonelik-aylik-referans.png, kullanıcının verdiği görsel) üst resmi çıkarır:
 * ortadaki yazı ve düğmeler silinir (uygulamanın kendi yazıları gelir) → public/assets/art/panel/abonelik-hero.webp
 *   node scripts/art/abonelik-kirp.mjs
 */
import sharp from 'sharp'

const X = 302, W = 1438, H = 236
const { data, info } = await sharp('docs/reference/abonelik-aylik-referans.png').extract({ left: X, top: 0, width: W, height: H }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const n = info.channels
const al = (buf, x, y, c) => buf[(Math.max(0, Math.min(H - 1, y)) * W + Math.max(0, Math.min(W - 1, x - X))) * n + c]
const ort = (x, y, c, r = 3) => {
  let t = 0, s = 0
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { t += al(data, x + dx, y + dy, c); s++ }
  return t / s
}
const yumusak = (k) => { const t = Math.max(0, Math.min(1, k)); return t * t * (3 - 2 * t) }
/** her satırda silinecek aralık [a, b]: sarı ışınlar + başlık (üst), alt başlık (orta), dönem düğmesi (alt) */
const aralik = (y) => (y < 98 ? [620, y < 84 ? 1474 : 1410] : y < 142 ? [708, 1400] : [768, 1335])
const ZEMIN = [243, 240, 254]
const dolu = Buffer.from(data)
const maske = Buffer.alloc(W * H)
for (let y = 0; y < H; y++) {
  const [a, b] = aralik(y)
  for (let x = a; x <= b; x++) {
    // kenarlarda çevredeki renk, ortaya doğru düz lavanta
    const sol = 1 - yumusak((x - a) / 150), sag = 1 - yumusak((b - x) / 90)
    for (let c = 0; c < 3; c++) {
      const kl = y < 98 ? ort(Math.min(x, 700), 101, c) : ort(a, y, c)
      dolu[(y * W + x - X) * n + c] = Math.round(ZEMIN[c] * (1 - sol) * (1 - sag) + kl * sol * (1 - sag) + ort(b, y, c) * sag)
    }
    maske[y * W + x - X] = 255
  }
}
// silinen alan bulanıklaştırılır (satır izleri kalmasın); tasarımdaki x=612 dikey çizgisi de yumuşatılır
const bulanik = await sharp(dolu, { raw: { width: W, height: H, channels: n } }).blur(9).raw().toBuffer()
const son = Buffer.from(dolu)
for (let y = 0; y < H - 6; y++) for (let x = X; x < X + W; x++) {
  const i = y * W + x - X
  let w = maske[i] ? 1 : 0
  if (y < 98 && x >= 545 && x < 620) w = yumusak((x - 575) / 40)
  if (!w) continue
  for (let c = 0; c < 3; c++) son[i * n + c] = Math.round(dolu[i * n + c] * (1 - w) + bulanik[i * n + c] * w)
}
await sharp(son, { raw: { width: W, height: H, channels: n } }).webp({ quality: 90 }).toFile('public/assets/art/panel/abonelik-hero.webp')
