/**
 * Karakter seti sayfasından (docs/reference/karakter-seti-referans.png, kullanıcının verdiği görsel)
 * 9 kaşifi ayırır → public/assets/art/characters/kasif-<id>.webp (tam boy) ve kasif-<id>-bust.webp (baş-omuz)
 *   node scripts/art/karakter-kirp.mjs [önizleme-klasörü]
 * Görselin saydamlığı yumuşak bir haledir (karakterlerin çevresinde gri parıltı ve renkli saçak var); bu yüzden
 * zemin, saydam piksellerden başlayan bölge büyütmeyle bulunur: yumuşak parıltı komşudan komşuya izlenir,
 * karakterin keskin kenarında durur. Sonra en büyük parça tutulur ve kenar yumuşatılır.
 */
import sharp from 'sharp'
import fs from 'node:fs'

const SRC = 'docs/reference/karakter-seti-referans.png'
const OUT = 'public/assets/art/characters'
const ONIZLEME = process.argv[2]
// 5 sütun × 2 satırlık sayfa: her karakter kendi hücresinde, aralarında boşluk var (birbirine değmiyorlar)
const HUCRE_W = 2172 / 5, SATIR = [0, 358, 724]
const SIRA = [['maceraci', 'merakli', 'bilim', 'muzik', 'gezgin'], ['sanatci', 'uzay', 'teknoloji', 'doga', null]] // son hücre: tilki (kullanılmıyor)
const K = SIRA.flatMap((satir, r) => satir.map((id, c) => (id ? [id, Math.round(c * HUCRE_W), Math.round((c + 1) * HUCRE_W), SATIR[r], SATIR[r + 1]] : null))).filter(Boolean)
const TOL = Number(process.env.TOL ?? -1) // renk benzerliğiyle zemin büyütme (bu görselde kapalı: -1)
const ALFA = Number(process.env.ALFA ?? 244) // karakter içi alfa 249–253, parıltı hale ≤ ~237: eşik ikisinin arası

for (const [id, x0, x1, Y0, Y1] of K) {
  const w = x1 - x0, h = Y1 - Y0
  const { data } = await sharp(SRC).ensureAlpha().extract({ left: x0, top: Y0, width: w, height: h }).raw().toBuffer({ resolveWithObject: true })
  const N = w * h
  const bg = new Uint8Array(N)
  const q = new Int32Array(N)
  let qh = 0, qt = 0
  const push = (i) => { if (!bg[i]) { bg[i] = 1; q[qt++] = i } }
  for (let i = 0; i < N; i++) if (data[i * 4 + 3] < ALFA) push(i) // saydam/yarı saydam hale
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x) }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1) }
  const fark = (a, b) => Math.max(Math.abs(data[a * 4] - data[b * 4]), Math.abs(data[a * 4 + 1] - data[b * 4 + 1]), Math.abs(data[a * 4 + 2] - data[b * 4 + 2]))
  while (qh < qt) {
    const i = q[qh++]
    const x = i % w, y = (i / w) | 0
    if (x > 0 && !bg[i - 1] && fark(i, i - 1) <= TOL) push(i - 1)
    if (x < w - 1 && !bg[i + 1] && fark(i, i + 1) <= TOL) push(i + 1)
    if (y > 0 && !bg[i - w] && fark(i, i - w) <= TOL) push(i - w)
    if (y < h - 1 && !bg[i + w] && fark(i, i + w) <= TOL) push(i + w)
  }
  // karakterin içindeki saydamlık delikleri: kırpımın kenarına bağlanmayan zemin adacıkları ön plana alınır
  {
    const dis = new Uint8Array(N)
    qh = 0; qt = 0
    const gir = (i) => { if (bg[i] && !dis[i]) { dis[i] = 1; q[qt++] = i } }
    for (let x = 0; x < w; x++) { gir(x); gir((h - 1) * w + x) }
    for (let y = 0; y < h; y++) { gir(y * w); gir(y * w + w - 1) }
    while (qh < qt) {
      const i = q[qh++]
      const x = i % w, y = (i / w) | 0
      if (x > 0) gir(i - 1)
      if (x < w - 1) gir(i + 1)
      if (y > 0) gir(i - w)
      if (y < h - 1) gir(i + w)
    }
    for (let i = 0; i < N; i++) if (bg[i] && !dis[i]) bg[i] = 0
  }
  // ince artıkları temizle: ön planı 2 piksel aşındır, sonra geri genişlet
  const R = 2
  const gecis = (src) => {
    const tmp = new Uint8Array(N), o = new Uint8Array(N)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let d = -R; d <= R; d++) { const xx = x + d; if (xx >= 0 && xx < w && src[y * w + xx]) { v = 1; break } } tmp[y * w + x] = v }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let d = -R; d <= R; d++) { const yy = y + d; if (yy >= 0 && yy < h && tmp[yy * w + x]) { v = 1; break } } o[y * w + x] = v }
    return o
  }
  const asinmis = gecis(bg)
  const cekirdek = new Uint8Array(N)
  for (let i = 0; i < N; i++) cekirdek[i] = asinmis[i] ? 0 : 1
  const genis = gecis(cekirdek)
  for (let i = 0; i < N; i++) if (!bg[i] && !genis[i]) bg[i] = 1
  // en büyük ön plan parçası (komşu karakterden taşan parçalar atılır)
  const lab = new Int32Array(N)
  let best = 0, bestN = 0, cur = 0
  for (let s = 0; s < N; s++) {
    if (bg[s] || lab[s]) continue
    cur++
    let n = 0
    qh = 0; qt = 0; q[qt++] = s; lab[s] = cur
    while (qh < qt) {
      const i = q[qh++]; n++
      const x = i % w, y = (i / w) | 0
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]) if (j >= 0 && !bg[j] && !lab[j]) { lab[j] = cur; q[qt++] = j }
    }
    if (n > bestN) { bestN = n; best = cur }
  }
  const alpha = Buffer.alloc(N)
  for (let i = 0; i < N; i++) alpha[i] = lab[i] === best ? 255 : 0
  const a2 = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } }).blur(1.1).linear(1.6, -70).extractChannel(0).raw().toBuffer()
  const rgba = Buffer.alloc(N * 4)
  for (let i = 0; i < N; i++) { rgba[i * 4] = data[i * 4]; rgba[i * 4 + 1] = data[i * 4 + 1]; rgba[i * 4 + 2] = data[i * 4 + 2]; rgba[i * 4 + 3] = a2[i] }
  const tr = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).trim().raw().toBuffer({ resolveWithObject: true })
  const TW = tr.info.width, TH = tr.info.height
  const tam = sharp(tr.data, { raw: tr.info })
  await tam.clone().webp({ quality: 93 }).toFile(`${OUT}/kasif-${id}.webp`)
  if (ONIZLEME) await tam.clone().flatten({ background: '#2d6cdf' }).resize({ height: 330 }).png().toFile(`${ONIZLEME}/k-${id}.png`)

  // baş-omuz görseli: yüzü yatayda ortalayan kare kırpım
  let sx = 0, sn = 0
  for (let y = Math.round(TH * 0.08); y < Math.round(TH * 0.36); y++) for (let x = 0; x < TW; x++) if (tr.data[(y * TW + x) * 4 + 3] > 128) { sx += x; sn++ }
  const cx = sn ? sx / sn : TW / 2
  const kenar = Math.round(TH * 0.54)
  const sol = Math.round(cx - kenar / 2)
  const dolgu = { left: Math.max(0, -sol), right: Math.max(0, sol + kenar - TW), top: Math.round(kenar * 0.06), bottom: 0 }
  const dolgulu = await sharp(tr.data, { raw: tr.info }).extend({ ...dolgu, background: { r: 0, g: 0, b: 0, alpha: 0 } }).raw().toBuffer({ resolveWithObject: true })
  const bust = sharp(dolgulu.data, { raw: dolgulu.info }).extract({ left: Math.max(0, sol), top: 0, width: kenar, height: kenar }).resize(360, 360, { kernel: 'lanczos3' })
  await bust.clone().webp({ quality: 93 }).toFile(`${OUT}/kasif-${id}-bust.webp`)
  if (ONIZLEME) await bust.clone().flatten({ background: '#e6defb' }).resize(200, 200).png().toFile(`${ONIZLEME}/b-${id}.png`)
  console.log(id, `${TW}x${TH}`, Math.round((bestN / N) * 100) + '% ön plan')
}
