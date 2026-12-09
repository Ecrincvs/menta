/**
 * PDF'ten SORU AYIRMA (tarayıcıda, pdf.js ile; dosya hiçbir yere gönderilmez).
 *
 * Test kâğıtları çoğunlukla iki sütunludur, kesir/şekil/fotoğraf içerir; bunları metne çevirmek soruyu bozar.
 * Bu yüzden her soru SAYFADAN OLDUĞU GİBİ KESİLİR ve soruya görsel olarak eklenir:
 *   1) Sayfa bir tuvale çizilir, yazı parçalarının yerleri alınır.
 *   2) Sütunlar bulunur (ortadaki dikey boşluk).
 *   3) Sütunun sol kenarında "1." "2)" "Soru 3" gibi başlayan satırlar soru başlangıcıdır (numaralar sırayla artmalı).
 *   4) Her soru, kendi başlangıcından bir sonraki sorunun başlangıcına kadar olan bölgedir; bölge kesilip küçültülür.
 *   5) Şık harfleri (A–E) bölgeden sayılır; cevap anahtarı varsa doğru şık işaretlenir.
 * Yazısı olmayan (taranmış) sayfalarda soru başı bulunamaz; o durumda sayfalar elle kesim için döndürülür.
 */
import type { OdevSoru } from './odev'

interface Oge { x: number; ust: number; w: number; h: number; taban: number; s: string }
interface Satir { ust: number; alt: number; sol: number; metin: string; ilk: string }
export interface PdfSayfa { tuval: HTMLCanvasElement }
export interface PdfSonuc {
  sorular: OdevSoru[]
  sayfalar: PdfSayfa[]
  /** PDF'te seçilebilir yazı var mı (yoksa taranmış belgedir) */
  yaziVar: boolean
}

const OLCEK = 1.7
const EN_COK_SAYFA = 20
const HARF = 'ABCDE'

/** tuvalden bir bölgeyi keser: beyaz kenarları atar, küçültür, JPEG data URL döndürür (içi boşsa undefined) */
export function bolgeKes(tuval: HTMLCanvasElement, x0: number, y0: number, x1: number, y1: number, enCok = 640): string | undefined {
  x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0))
  x1 = Math.min(tuval.width, Math.ceil(x1)); y1 = Math.min(tuval.height, Math.ceil(y1))
  const W = x1 - x0, H = y1 - y0
  if (W < 20 || H < 12) return undefined
  const veri = tuval.getContext('2d', { willReadFrequently: true })!.getImageData(x0, y0, W, H).data
  let sol = W, sag = -1, tepe = H, dip = -1
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const p = (y * W + x) * 4
      if (veri[p] + veri[p + 1] + veri[p + 2] < 690) {
        if (x < sol) sol = x
        if (x > sag) sag = x
        if (y < tepe) tepe = y
        if (y > dip) dip = y
      }
    }
  if (sag < 0 || sag - sol < 16 || dip - tepe < 8) return undefined
  const pay = 8
  const kx = Math.max(0, sol - pay), ky = Math.max(0, tepe - pay)
  const kw = Math.min(W, sag + pay + 1) - kx, kh = Math.min(H, dip + pay + 1) - ky
  const oran = Math.min(1, enCok / kw, 900 / kh)
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(kw * oran))
  c.height = Math.max(1, Math.round(kh * oran))
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'
  g.fillRect(0, 0, c.width, c.height)
  g.drawImage(tuval, x0 + kx, y0 + ky, kw, kh, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.82)
}

/** sayfadaki sütun sınırlarını bulur: ortadaki, üzerinden yazı geçmeyen en geniş dikey boşluk */
function sutunlar(ogeler: Oge[], W: number): [number, number][] {
  if (ogeler.length < 8) return [[0, W]]
  const ortu = new Uint16Array(Math.ceil(W) + 1)
  for (const o of ogeler) for (let x = Math.max(0, Math.floor(o.x)); x <= Math.min(W, Math.ceil(o.x + o.w)); x++) ortu[x]++
  // başlık gibi iki sütunu aşan birkaç satır hoş görülür
  const esik = Math.max(1, Math.floor(ogeler.length * 0.012))
  let enIyi: [number, number] | null = null
  let bas = -1
  for (let x = Math.floor(W * 0.3); x <= Math.ceil(W * 0.7); x++) {
    if (ortu[x] <= esik) { if (bas < 0) bas = x } else if (bas >= 0) { if (!enIyi || x - bas > enIyi[1] - enIyi[0]) enIyi = [bas, x]; bas = -1 }
  }
  if (bas >= 0 && (!enIyi || Math.ceil(W * 0.7) - bas > enIyi[1] - enIyi[0])) enIyi = [bas, Math.ceil(W * 0.7)]
  if (!enIyi || enIyi[1] - enIyi[0] < 9) return [[0, W]]
  const orta = (enIyi[0] + enIyi[1]) / 2
  const solda = ogeler.filter((o) => o.x + o.w / 2 < orta).length
  // iki tarafta da yeterince yazı varsa iki sütun
  return solda > ogeler.length * 0.2 && solda < ogeler.length * 0.8 ? [[0, orta], [orta, W]] : [[0, W]]
}

function satirlaraBol(ogeler: Oge[]): Satir[] {
  const grup: { taban: number; o: Oge[] }[] = []
  for (const o of [...ogeler].sort((a, b) => a.taban - b.taban)) {
    const g = grup.find((k) => Math.abs(k.taban - o.taban) <= Math.max(3, o.h * 0.4))
    if (g) g.o.push(o)
    else grup.push({ taban: o.taban, o: [o] })
  }
  return grup.map((g) => {
    const s = g.o.sort((a, b) => a.x - b.x)
    return { ust: Math.min(...s.map((o) => o.ust)), alt: Math.max(...s.map((o) => o.taban + o.h * 0.3)), sol: s[0].x, metin: s.map((o) => o.s).join(' ').replace(/\s+/g, ' ').trim(), ilk: s.slice(0, 2).map((o) => o.s).join('').trim() }
  }).filter((s) => s.metin).sort((a, b) => a.ust - b.ust)
}

export async function pdfSorulari(dosya: File): Promise<PdfSonuc> {
  const pdfjs = await import('pdfjs-dist')
  const isci = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
  pdfjs.GlobalWorkerOptions.workerSrc = isci
  const belge = await pdfjs.getDocument({ data: new Uint8Array(await dosya.arrayBuffer()) }).promise

  interface Aday { no: number; sayfa: number; sutun: number; ust: number; x0: number; x1: number; h: number }
  const adaylar: Aday[] = []
  const sayfalar: (PdfSayfa & { sutunSatir: { x0: number; x1: number; satirlar: Satir[] }[] })[] = []
  let tumMetin = ''
  let yaziVar = false

  for (let n = 1; n <= Math.min(belge.numPages, EN_COK_SAYFA); n++) {
    const sayfa = await belge.getPage(n)
    const gorunum = sayfa.getViewport({ scale: OLCEK })
    const tuval = document.createElement('canvas')
    tuval.width = Math.ceil(gorunum.width)
    tuval.height = Math.ceil(gorunum.height)
    const cizim = tuval.getContext('2d', { willReadFrequently: true })!
    cizim.fillStyle = '#fff'
    cizim.fillRect(0, 0, tuval.width, tuval.height)
    await sayfa.render({ canvasContext: cizim, viewport: gorunum }).promise

    const ogeler: Oge[] = []
    for (const it of (await sayfa.getTextContent()).items) {
      if (!('str' in it) || !it.str.trim()) continue
      const [x, taban] = gorunum.convertToViewportPoint(it.transform[4], it.transform[5])
      const h = Math.max(6, Math.abs(it.height || it.transform[3]) * OLCEK)
      ogeler.push({ x, taban, ust: taban - h, h, w: Math.max(2, it.width * OLCEK), s: it.str })
    }
    if (ogeler.length) yaziVar = true
    const sutunSatir = sutunlar(ogeler, tuval.width).map(([x0, x1]) => ({ x0, x1, satirlar: satirlaraBol(ogeler.filter((o) => o.x + o.w / 2 >= x0 && o.x + o.w / 2 < x1)) }))
    sutunSatir.forEach((st, si) => {
      if (!st.satirlar.length) return
      const solKenar = Math.min(...st.satirlar.map((s) => s.sol))
      const gen = st.x1 - st.x0
      for (const s of st.satirlar) {
        tumMetin += s.metin + '\n'
        // soru başı: sütunun sol kenarında, "12." / "12)" / "Soru 12" ile başlayan satır
        const m = s.ilk.match(/^(?:soru\s*)?(\d{1,3})\s*[.)\-:]/i) ?? s.metin.match(/^(?:soru\s*)?(\d{1,3})\s*[.)]\s/i)
        if (m && s.sol <= solKenar + gen * 0.14) adaylar.push({ no: Number(m[1]), sayfa: n - 1, sutun: si, ust: s.ust, x0: st.x0, x1: st.x1, h: s.alt - s.ust })
      }
    })
    sayfalar.push({ tuval, sutunSatir })
  }

  // numaralar okuma sırasında artmalı: "3. sınıfta…" gibi satır içi sayılar ve sayfa numaraları elenir
  const baslar: Aday[] = []
  for (const a of adaylar) {
    const son = baslar[baslar.length - 1]
    if (!son) { if (a.no === 1 || !adaylar.some((x) => x.no === 1)) baslar.push(a) }
    else if (a.no === son.no + 1 || a.no === son.no + 2) baslar.push(a)
  }

  // cevap anahtarı (varsa) ve satır içi "Cevap: B"
  const anahtar = new Map<number, number>()
  const ak = tumMetin.search(/cevap\s*anahtar[ıi]|yan[ıi]t\s*anahtar[ıi]|\bcevaplar\b/i)
  if (ak >= 0) for (const m of tumMetin.slice(ak).matchAll(/(\d{1,3})\s*[-–.):]?\s*([A-Ea-e])(?![A-Za-zçğıöşüÇĞİÖŞÜ])/g)) if (!anahtar.has(Number(m[1]))) anahtar.set(Number(m[1]), HARF.indexOf(m[2].toUpperCase()))

  const sorular: OdevSoru[] = []
  baslar.forEach((b, i) => {
    const sy = sayfalar[b.sayfa]
    const st = sy.sutunSatir[b.sutun]
    const sonraki = baslar.slice(i + 1).find((x) => x.sayfa === b.sayfa && x.sutun === b.sutun)
    const anahtarSatiri = st.satirlar.find((s) => s.ust > b.ust && /cevap\s*anahtar[ıi]|yan[ıi]t\s*anahtar[ıi]/i.test(s.metin))
    const ustPay = b.h * 0.9 // kesrin payı gibi satırın üstünde duran parçalar da girsin
    const y0 = b.ust - ustPay
    // sütunun son sorusu: son yazı satırının biraz altında biter (sayfa altındaki süs, sayfa numarası vb. girmesin)
    const sonYazi = Math.max(...st.satirlar.filter((x) => x.ust >= b.ust).map((x) => x.alt))
    const y1 = Math.min(sonraki ? sonraki.ust - sonraki.h * 0.9 : Math.min(sy.tuval.height, sonYazi + b.h * 2.2), anahtarSatiri ? anahtarSatiri.ust - 4 : Infinity)
    const gorsel = bolgeKes(sy.tuval, b.x0 + 2, y0, b.x1 - 2, y1)
    if (!gorsel) return
    const bolge = st.satirlar.filter((s) => s.ust >= y0 - 2 && s.ust < y1)
    const metin = bolge.map((s) => s.metin).join(' ')
    // şık sayısı: bölgede geçen en büyük şık harfi (A) B) C) D) …), bulunamazsa 4
    let enBuyuk = -1
    for (const m of metin.matchAll(/(?:^|[\s(])([A-E])\s*\)/g)) enBuyuk = Math.max(enBuyuk, HARF.indexOf(m[1]))
    const adet = enBuyuk >= 1 ? enBuyuk + 1 : 4
    const ic = metin.match(/(?:cevap|yan[ıi]t)\s*[:：]\s*\(?([A-Ea-e])\)?/i)
    const dogru = ic ? HARF.indexOf(ic[1].toUpperCase()) : anahtar.get(b.no)
    sorular.push({ soru: `${b.no}. soru`, gorsel, secenekler: HARF.slice(0, adet).split(''), dogru: dogru !== undefined && dogru >= 0 && dogru < adet ? dogru : undefined })
  })
  return { sorular, sayfalar, yaziVar }
}

/** Resim dosyasını (öğretmenin elle eklediği) küçültüp data URL yapar */
export async function resmiKucult(dosya: File): Promise<string | undefined> {
  try {
    const bit = await createImageBitmap(dosya)
    const oran = Math.min(1, 640 / bit.width, 900 / bit.height)
    const t = document.createElement('canvas')
    t.width = Math.max(1, Math.round(bit.width * oran))
    t.height = Math.max(1, Math.round(bit.height * oran))
    const c = t.getContext('2d')!
    c.fillStyle = '#fff'
    c.fillRect(0, 0, t.width, t.height)
    c.drawImage(bit, 0, 0, t.width, t.height)
    return t.toDataURL('image/jpeg', 0.82)
  } catch {
    return undefined
  }
}
