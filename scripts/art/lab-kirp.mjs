/**
 * Menta Lab tasarımından (docs/reference/menta-lab-referans.jpg, proje sahibinin verdiği görsel) kart resimlerini ve
 * deneylerde kullanılan parçaları (zemini silinmiş) keser → public/assets/art/lab/
 *   node scripts/art/lab-kirp.mjs
 * Bilgi düzeltmeleri: pusula harfleri N/E/S/W → K/D/G/B; kâğıt mavi, plastik sarı kutuya gider (Sıfır Atık renkleri).
 */
import sharp from 'sharp'
import fs from 'node:fs'

const KAYNAK = 'docs/reference/menta-lab-referans.jpg'
const CIKTI = 'public/assets/art/lab'
fs.mkdirSync(CIKTI, { recursive: true })

// iki kutunun yerini değiştir + pusula harflerini Türkçe yaz
const kutu = (x) => ({ left: x, top: 752, width: 80, height: 96 })
const mavi = await sharp(KAYNAK).extract(kutu(1463)).png().toBuffer()
const sari = await sharp(KAYNAK).extract(kutu(1605)).png().toBuffer()
const HARF = [[2006, 738, 'K', '#d2382b'], [1967, 777, 'B', '#26324f'], [2046, 777, 'D', '#26324f'], [2005, 817, 'G', '#26324f']]
const harfler = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2688" height="1512" font-family="Nunito, Arial" font-weight="800" font-size="20" text-anchor="middle">${HARF.map(([x, y, h, r]) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="19" rx="6" fill="#fbf9f2"/><text x="${x}" y="${y + 7}" fill="${r}">${h}</text>`).join('')}</svg>`)
const resim = await sharp(KAYNAK).composite([{ input: sari, left: 1463, top: 752 }, { input: mavi, left: 1605, top: 752 }, { input: harfler, left: 0, top: 0 }]).png().toBuffer()

/* ---- 20 kart resmi (sol üstten sağa, kart sırasıyla) */
const SUTUN = [517, 946, 1375, 1804, 2233]
const SATIR = [372, 676, 979, 1282]
for (let i = 0; i < 20; i++)
  await sharp(resim).extract({ left: SUTUN[i % 5] + 6, top: SATIR[Math.floor(i / 5)], width: 392, height: 174 }).webp({ quality: 88 }).toFile(`${CIKTI}/kart-${i + 1}.webp`)

/* ---- parçalar: kenardan başlayan taşma doldurmasıyla zemin silinir, en büyük parça kalır. [x, y, genişlik, yükseklik, hoşgörü] */
const PARCALAR = {
  tilki: [503, 42, 204, 187, 16],
  sulama: [540, 376, 112, 90, 26],
  saksi: [634, 458, 86, 82, 26],
  filiz: [755, 406, 88, 134, 26],
  ordek: [1064, 392, 66, 55, 26],
  kutu: [576, 698, 126, 138, 26],
  kulak: [744, 698, 44, 66, 14],
  yagmurluk: [1170, 690, 88, 152, 26],
  'kutu-sari': [1463, 748, 80, 98, 26],
  'kutu-mavi': [1605, 748, 80, 98, 26],
  agiz: [754, 1020, 122, 124, 20],
  cocuk: [974, 984, 84, 164, 16],
  araba: [1192, 1060, 122, 84, 26],
  'bardak-sol': [1836, 1038, 94, 84, 12],
  'bardak-sag': [2084, 1038, 92, 84, 12],
  fener: [2258, 1068, 122, 76, 34],
  miknatis: [572, 1296, 130, 122, 26],
  civi: [756, 1394, 88, 46, 26],
  damlalik: [1440, 1296, 120, 78, 26],
  sise: [1411, 682, 62, 86, 26],
  pil: [1874, 1312, 106, 54, 26],
}
for (const [ad, [left, top, w, h, tol]] of Object.entries(PARCALAR)) {
  const { data } = await sharp(resim).extract({ left, top, width: w, height: h }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const zemin = new Uint8Array(w * h)
  const yigin = []
  const kose = [0, w - 1, (h - 1) * w, h * w - 1]
  const renk = [0, 1, 2].map((c) => kose.map((i) => data[i * 4 + c]).sort((a, b) => a - b)[2])
  const uzak = (i, r) => Math.hypot(data[i * 4] - r[0], data[i * 4 + 1] - r[1], data[i * 4 + 2] - r[2])
  const ekle = (i) => { if (!zemin[i] && uzak(i, renk) < tol * 1.7) { zemin[i] = 1; yigin.push(i) } }
  for (let x = 0; x < w; x++) { ekle(x); ekle((h - 1) * w + x) }
  for (let y = 0; y < h; y++) { ekle(y * w); ekle(y * w + w - 1) }
  while (yigin.length) {
    const i = yigin.pop(), x = i % w
    if (x) ekle(i - 1)
    if (x < w - 1) ekle(i + 1)
    if (i >= w) ekle(i - w)
    if (i < w * (h - 1)) ekle(i + w)
  }
  // en büyük bağlı parça
  const no = new Int32Array(w * h)
  let enIyi = 0, enBuyuk = 0, sira = 0
  for (let s = 0; s < w * h; s++) {
    if (zemin[s] || no[s]) continue
    let n = 0; sira++; no[s] = sira; const y2 = [s]
    while (y2.length) {
      const i = y2.pop(), x = i % w; n++
      for (const k of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (k >= 0 && k < w * h && !zemin[k] && !no[k]) { no[k] = sira; y2.push(k) }
    }
    if (n > enBuyuk) { enBuyuk = n; enIyi = sira }
  }
  for (let i = 0; i < w * h; i++) {
    if (no[i] !== enIyi && ad !== 'tilki') data[i * 4 + 3] = 0
    else if (zemin[i]) data[i * 4 + 3] = 0
    else {
      // kenar yumuşatma: zemine komşu ve zemin rengine yakın piksel yarı saydam
      const x = i % w
      const komsu = (x && zemin[i - 1]) || (x < w - 1 && zemin[i + 1]) || (i >= w && zemin[i - w]) || (i < w * (h - 1) && zemin[i + w])
      if (komsu) data[i * 4 + 3] = Math.min(255, Math.round(uzak(i, renk) * 1.7))
    }
  }
  const png = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
  await sharp(png).trim({ threshold: 1 }).resize({ width: w * 2, kernel: 'lanczos3', withoutEnlargement: false }).webp({ quality: 90, alphaQuality: 95 }).toFile(`${CIKTI}/${ad}.webp`)
}
console.log('tamam:', fs.readdirSync(CIKTI).length, 'dosya')
// NOT: kart-3'teki “BOOM!” yazısı proje sahibinin isteğiyle silindi; bu betik yeniden çalıştırılırsa yazı geri gelir (262,72–342,102 alanı zeminle doldurulur).
