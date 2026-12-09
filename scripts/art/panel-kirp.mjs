/**
 * Eğitim Paneli referansından (docs/reference/egitim-paneli-referans.png, kullanıcının verdiği görsel)
 * ana sayfa görsellerini kırpar → public/assets/art/panel/
 *   node scripts/art/panel-kirp.mjs
 * Büyük resimdeki hazır yazı balonu ve rozetler yamalanır (üzerine uygulamanın kendi öğeleri gelir).
 */
import sharp from 'sharp'
import fs from 'node:fs'

const SRC = 'docs/reference/egitim-paneli-referans.png'
const OUT = 'public/assets/art/panel'
fs.mkdirSync(OUT, { recursive: true })
const webp = (img, name, q = 90) => img.webp({ quality: q }).toFile(`${OUT}/${name}.webp`)
const cut = (l, t, w, h) => sharp(SRC).extract({ left: l, top: t, width: w, height: h })

// ---------------------------------------------------------------- büyük resim (yazı balonu + rozetler yamalı)
const HX = 285, HW = 1387, HH = 380
const { data, info } = await cut(HX, 0, HW, HH).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const ch = info.channels
const px = (buf, x, y) => (Math.max(0, Math.min(HH - 1, y)) * HW + x) * ch
const patched = Buffer.from(data)
const mask = Buffer.alloc(HW * HH) // 255 = yamalı alan
/** üst ve alt kenar satırlarının rengini dikeyde yay (ikisi arasında yumuşak geçiş): pencere çubukları gibi dikey çizgiler korunur */
function patch(x0, y0, x1, y1) {
  const H = y1 - y0
  for (let y = y0; y < y1; y++) {
    const k = y0 === 0 ? 1 : (y - y0) / H // üst kenar ekran kenarıysa yalnız alt satır
    const w = k * k * (3 - 2 * k)
    for (let x = x0; x < x1; x++) {
      const a = px(data, x, y0 - 3)
      const b = px(data, x, y1 + 3)
      const o = px(patched, x, y)
      for (let c = 0; c < 3; c++) patched[o + c] = Math.round(data[a + c] * (1 - w) + data[b + c] * w)
      mask[y * HW + x] = 255
    }
  }
}
/** ayna yaması: alanın üst yarısı üstündeki, alt yarısı altındaki görüntünün yansımasıyla dolar (doku korunur, dikey leke olmaz) */
function patchAyna(x0, y0, x1, y1) {
  const H = y1 - y0
  const P = y0 - 1 // üstteki temiz şeridin yüksekliği: gidiş-dönüş (ping-pong) yansıtılır, satır tekrarı (leke) olmaz
  for (let y = y0; y < y1; y++) {
    const d = (y - y0) % (2 * P)
    const ust = d < P ? P - d : d - P
    // yalnızca en alttaki %8'de alttaki görüntüye yumuşak geçiş (kitap ve yaprakların yansıması oluşmasın)
    const k = Math.max(0, ((y - y0) / (H - 1) - 0.92) / 0.08)
    const w = k * k * (3 - 2 * k)
    const alt = Math.min(HH - 1, y1 + 1)
    for (let x = x0; x < x1; x++) {
      const a = px(data, x, ust)
      const b = px(data, x, alt)
      const o = px(patched, x, y)
      // kaynağa da yazılır (yansıma satırları alanın dışında olduğu için güvenli): bu alan bulanıklaştırılmaz
      for (let c = 0; c < 3; c++) patched[o + c] = data[o + c] = Math.round(data[a + c] * (1 - w) + data[b + c] * w)
    }
  }
}
patchAyna(30, 82, 526, 252) // avatar + "Merhaba" balonu
patch(740, 0, 1368, 104) // üst rozetler + zil
const blurred = await sharp(patched, { raw: info }).blur(9).removeAlpha().raw().toBuffer()
const soft = await sharp(mask, { raw: { width: HW, height: HH, channels: 1 } }).blur(7).extractChannel(0).raw().toBuffer()
if (blurred.length !== data.length || soft.length !== HW * HH) throw new Error('tampon boyutu uyuşmuyor')
const out = Buffer.alloc(data.length)
for (let i = 0; i < HW * HH; i++) {
  const m = soft[i] / 255
  for (let c = 0; c < 3; c++) out[i * ch + c] = Math.round(data[i * ch + c] * (1 - m) + blurred[i * ch + c] * m)
}
await webp(sharp(out, { raw: info }), 'hero', 92)

// ---------------------------------------------------------------- ders kartı çizimleri (ok düğmesi dahil)
const KART = { turkce: 312, matematik: 583, hayat: 853, fen: 1123, tarih: 1393 }
for (const [id, x] of Object.entries(KART)) await webp(cut(x + 12, 452, 234, 136), `kart-${id}`, 92)

// ---------------------------------------------------------------- öğrenme yolculuğu manzarası, ağaç
await webp(cut(778, 681, 452, 196), 'yolculuk', 92)
await webp(cut(0, 590, 285, 351), 'agac', 92)
console.log('tamam →', OUT)
