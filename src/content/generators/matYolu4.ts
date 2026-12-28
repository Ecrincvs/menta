/**
 * 4. SINIF MATEMATİK YOLU — çalışma kitabının 6 ünitesi, 7 ada (kaynak: docs/meb-kitaplar/analiz/matematik-4.md).
 * SINIRLAR (aşılmaz): doğal sayılar en çok 6 basamak (birler ve binler bölüğü); yuvarlama ≤ 4 basamaklı sayılarda onluk/yüzlük/binlik;
 * toplama-çıkarma en çok 4 basamaklı, toplam ≤ 9999, fark ≥ 0; çarpma en çok üç basamaklı × bir basamaklı ya da iki × iki basamaklı;
 * 10/100/1000 ile kısa yol; bölme: bölünen ≤ 999, bölen 2–9, kalan < bölen; kesir: basit/bileşik/tam sayılı tanıma, denk kesir,
 * eşit paydalı (ve birim kesirlerde) karşılaştırma, eşit paydalı toplama-çıkarma, bir çokluğun basit kesir kadarı; ondalık/yüzde yok;
 * zaman: saniye-dakika-saat, gün-hafta-ay-yıl; uzunluk mm-cm-m-km; kütle g-kg-t; sıvı mL-L; açı: dar/dik/geniş; alan: birim kare.
 */
import { pick, randInt, shuffle, type Rng } from '../../learning/rng'
import { choice, input, numChoice, order, sayiOku, sort, type Gen } from './helpers'
import type { Question, Visual } from '../../games/quiz/types'
import { ch, img, karma, mt, ord, rot, srt, tf, type Alan, type O, type P, type Q, type TF } from './yolKit'
export type { Act, Alan } from './yolKit'

const f = (n: number) => n.toLocaleString('tr-TR')
const inp = (prompt: string, answer: number, explain: string, visual?: Visual, unit?: string): Question => input({ prompt, answer: String(answer), keys: 'digits', explain, visual, unit })
const uniq = (xs: number[], ans: number, lo = 0, hi = 999999) => [...new Set(xs)].filter((x) => Number.isInteger(x) && x >= lo && x <= hi && x !== ans)
const buyukHarf = (s: string) => s[0].toLocaleUpperCase('tr-TR') + s.slice(1)
const pad = (n: number) => String(n).padStart(2, '0')
const yuvarla = (n: number, k: number) => Math.floor((n + k / 2) / k) * k
const ISARET = ['<', '>', '=']
const isaret = (a: number, b: number) => (a < b ? '<' : a > b ? '>' : '=')

/* ================================================================ 1. ADA · DOĞAL SAYILAR */
const hane = (l: number) => (l === 1 ? 4 : l === 2 ? 5 : 6)
const sayi = (rng: Rng, l: number) => randInt(rng, 10 ** (hane(l) - 1) + 1, 10 ** hane(l) - 1)
const sonIkiDegis = (n: number) => { const s = String(n); return Number(s.slice(0, -2) + s[s.length - 1] + s[s.length - 2]) }
const sayiOku4: Gen = (rng, _g, l) => {
  const n = sayi(rng, l), lo = 10 ** (hane(l) - 1)
  if (rng() < 0.5) return inp(`“${sayiOku(n)}” sayısını rakamla yaz.`, n, `${buyukHarf(sayiOku(n))} = ${f(n)}`, img('pencil'))
  return choice(rng, { prompt: `“${sayiOku(n)}” sayısı hangisi?`, correct: f(n), wrong: uniq([sonIkiDegis(n), n + 10, n - 10, n + 1000, n - 1000, n + 100], n, lo, lo * 10 - 1).map(f), explain: `Önce binler bölüğü, sonra birler bölüğü okunur: ${f(n)}`, max: 3 })
}
const BAS_AD = ['birler', 'onlar', 'yüzler', 'binler', 'on binler', 'yüz binler']
const basamak4: Gen = (rng, _g, l) => {
  const b = hane(l)
  const ds = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, b)
  const n = Number(ds.join(''))
  const k = randInt(rng, 0, b - 1)
  const d = ds[b - 1 - k]
  const deger = d * 10 ** k
  const v = randInt(rng, 0, 2)
  if (v === 0) return numChoice(rng, { prompt: `${f(n)} sayısında ${d} rakamının basamak değeri kaçtır?`, answer: deger, explain: `${d}, ${BAS_AD[k]} basamağında; basamak değeri ${f(deger)}.`, near: uniq([d * 10 ** ((k + 1) % b), d * 10 ** ((k + 2) % b), d * 10 ** ((k + 3) % b)], deger) })
  if (v === 1) return choice(rng, { prompt: `${f(n)} sayısında ${d} rakamı hangi basamaktadır?`, correct: `${buyukHarf(BAS_AD[k])} basamağı`, wrong: BAS_AD.slice(0, b).filter((_, i) => i !== k).map((x) => `${buyukHarf(x)} basamağı`), explain: `Sağdan sola: ${BAS_AD.slice(0, b).join(', ')} basamağı.`, max: 3 })
  const binler = rng() < 0.5
  return inp(`${f(n)} sayısının ${binler ? 'binler' : 'birler'} bölüğündeki sayı kaçtır?`, binler ? Math.floor(n / 1000) : n % 1000, `Sağdaki üç basamak birler bölüğü (${n % 1000}), solundakiler binler bölüğüdür (${Math.floor(n / 1000)}).`, img('numbers'))
}
const karsilastir4: Gen = (rng, _g, l) => {
  const a = sayi(rng, l)
  const r = rng()
  const yakin = sonIkiDegis(a) !== a ? sonIkiDegis(a) : a % 100 >= 10 ? a - 10 : a + 10
  const b = r < 0.12 ? a : r < 0.6 ? yakin : sayi(rng, l)
  const s = isaret(a, b)
  return choice(rng, { prompt: `${f(a)} □ ${f(b)}. Kutuya hangi işaret gelir?`, visual: { kind: 'equation', text: `${f(a)} □ ${f(b)}` }, correct: s, wrong: ISARET, explain: `Basamak sayıları eşitse en büyük basamaktan başlayarak karşılaştırırız: ${f(a)} ${s} ${f(b)}.`, max: 3, layout: 'tiles' })
}
const sirala4: Gen = (rng, _g, l) => {
  const taban = sayi(rng, l)
  const set = new Set<number>([taban])
  while (set.size < 4) set.add(rng() < 0.5 ? sayi(rng, l) : Math.floor(taban / 1000) * 1000 + randInt(rng, 0, 999))
  const buyuk = rng() < 0.5
  const s = [...set].sort((x, y) => (buyuk ? y - x : x - y))
  return order({ prompt: `Sayıları ${buyuk ? 'büyükten küçüğe' : 'küçükten büyüğe'} sırala.`, pieces: s.map(f), joiner: ' ', explain: s.map(f).join(buyuk ? ' > ' : ' < '), style: 'chain' })
}
const yuvarla4: Gen = (rng, _g, l) => {
  const k = l === 1 ? 10 : l === 2 ? pick(rng, [10, 100]) : pick(rng, [100, 1000])
  let n = randInt(rng, 1001, 9989)
  if (n % k === 0) n += 7
  const alt = Math.floor(n / k) * k, ust = alt + k
  const c = yuvarla(n, k)
  const ad = k === 10 ? 'onluğa' : k === 100 ? 'yüzlüğe' : 'binliğe'
  const p = `${f(n)} sayısını en yakın ${ad} yuvarla.`
  const ex = `${f(n)}, ${f(alt)} ile ${f(ust)} arasındadır ve ${f(c)} sayısına daha yakındır (tam ortadaysa yukarı yuvarlanır).`
  const vis: Visual = { kind: 'sequence', items: [f(alt), '…', f(n), '…', f(ust)] }
  if (rng() < 0.4) return inp(p, c, ex, vis)
  return choice(rng, { prompt: p, visual: vis, correct: f(c), wrong: uniq([c === alt ? ust : alt, yuvarla(n, 10), yuvarla(n, 100), yuvarla(n, 1000), c + k, c - k], c, 0, 10000).map(f), explain: ex, max: 3 })
}
const oruntu4: Gen = (rng, _g, l) => {
  const adim = pick(rng, l === 1 ? [100, 100, 200] : l === 2 ? [100, 1000, 500] : [1000, 250, 2500, 10000])
  const bas = randInt(rng, 11, l === 1 ? 9000 : l === 2 ? 90000 : 900000)
  const geri = rng() < 0.4
  const dizi = Array.from({ length: 5 }, (_, i) => bas + i * adim)
  if (geri) dizi.reverse()
  const g = randInt(rng, 2, 4)
  const p = `Örüntü her adımda ${f(adim)} ${geri ? 'azalıyor' : 'artıyor'}. “?” yerine hangi sayı gelir?`
  const vis: Visual = { kind: 'sequence', items: dizi.map((x, i) => (i === g ? '?' : f(x))) }
  const ex = dizi.map(f).join(' → ')
  return rng() < 0.5 ? inp(p, dizi[g], ex, vis) : numChoice(rng, { prompt: p, answer: dizi[g], visual: vis, explain: ex, near: uniq([dizi[g] + adim, dizi[g] - adim, dizi[g] + 10, dizi[g] - 10, dizi[g] + adim / 10], dizi[g]) })
}
const DOGAL_TF: TF[] = [
  ['Altı basamaklı bir sayının en büyük basamağı yüz binler basamağıdır.', true, 'Basamaklar: birler, onlar, yüzler, binler, on binler, yüz binler.'],
  ['Birler bölüğünde birler, onlar ve yüzler basamağı bulunur.', true, 'Sağdan ilk üç basamak birler bölüğüdür.'],
  ['Binler bölüğü sayının en sağındaki üç basamaktır.', false, 'En sağdaki üç basamak birler bölüğüdür; binler bölüğü onun solundadır.'],
  ['En büyük altı basamaklı doğal sayı 999.999’dur.', true, 'Her basamağa en büyük rakam olan 9 yazılır.'],
  ['En küçük beş basamaklı doğal sayı 11.111’dir.', false, 'En küçük beş basamaklı doğal sayı 10.000’dir.'],
  ['Basamak sayısı fazla olan doğal sayı daha büyüktür.', true, 'Örneğin 10.000, 9.999’dan büyüktür.'],
  ['Bir rakamın sayı değeri, bulunduğu basamağa göre değişir.', false, 'Sayı değeri değişmez; basamağa göre değişen basamak değeridir.'],
  ['4.650 en yakın yüzlüğe yuvarlanınca 4.700 olur.', true, 'Onlar basamağı 5 olduğu için bir sonraki yüzlüğe yuvarlanır.'],
]

/* ================================================================ 2. ADA · TOPLAMA VE ÇIKARMA */
const toplama4: Gen = (rng, _g, l) => {
  const a = randInt(rng, 1000, 8500), b = l === 1 ? randInt(rng, 100, 999) : randInt(rng, 1000, 9999 - a)
  return inp(`${f(a)} + ${f(b)} = ?`, a + b, `Birlerden başlayarak toplarız; 10 ve fazlası olunca elde bir sonraki basamağa eklenir. Sonuç ${f(a + b)}.`, { kind: 'column', a, b, op: '+' })
}
const cikarma4: Gen = (rng, _g, l) => {
  const a = randInt(rng, 2100, 9999), b = l === 1 ? randInt(rng, 100, 999) : randInt(rng, 1000, a - 100)
  return inp(`${f(a)} − ${f(b)} = ?`, a - b, `Birlerden başlarız; çıkmayan basamakta bir soldaki basamaktan onluk bozarız. Sonuç ${f(a - b)}.`, { kind: 'column', a, b, op: '−' })
}
const yakin4 = (n: number) => uniq([n + 10, n - 10, n + 100, n - 100, n + 1000, n - 1000], n, 0, 9999)
const zihinden4: Gen = (rng, _g, l) => {
  const v = randInt(rng, 0, l === 1 ? 1 : 3)
  if (v === 0) { const a = randInt(rng, 1000, 9000), b = randInt(rng, 1, 9) * 100; return numChoice(rng, { prompt: `Zihinden hesapla: ${f(a)} + ${b}`, answer: a + b, explain: `Yüzer sayarak ekleriz: ${f(a)} + ${b} = ${f(a + b)}`, near: yakin4(a + b) }) }
  if (v === 1) { const a = randInt(rng, 1000, 9999), b = randInt(rng, 1, 9) * 100; return numChoice(rng, { prompt: `Zihinden hesapla: ${f(a)} − ${b}`, answer: a - b, explain: `Geriye yüzer sayarız: ${f(a)} − ${b} = ${f(a - b)}`, near: yakin4(a - b) }) }
  if (v === 2) { const a = randInt(rng, 1000, 8900), b = pick(rng, [99, 199, 999]); return numChoice(rng, { prompt: `Zihinden hesapla: ${f(a)} + ${b}`, answer: a + b, explain: `${b + 1} ekleyip 1 çıkarırız: ${f(a)} + ${f(b + 1)} − 1 = ${f(a + b)}`, near: yakin4(a + b) }) }
  const a = randInt(rng, 1000, 5000), b = randInt(rng, 1, 4) * 1000
  return numChoice(rng, { prompt: `Zihinden hesapla: ${f(a)} + ${f(b)}`, answer: a + b, explain: `Yalnız binler basamağı değişir: ${f(a + b)}`, near: yakin4(a + b) })
}
const eksikOge4: Gen = (rng, _g, l) => {
  const a = randInt(rng, 1200, 5000), b = l === 1 ? randInt(rng, 100, 900) : randInt(rng, 1000, 4500)
  const t = randInt(rng, 0, 3)
  const es = [`□ + ${f(b)} = ${f(a + b)}`, `${f(a)} + □ = ${f(a + b)}`, `□ − ${f(b)} = ${f(a)}`, `${f(a + b)} − □ = ${f(a)}`][t]
  const ans = [a, b, a + b, b][t]
  const ex = [`Toplamdan verilen toplananı çıkarırız: ${f(a + b)} − ${f(b)} = ${f(a)}`, `${f(a + b)} − ${f(a)} = ${f(b)}`, `Eksilen = fark + çıkan: ${f(a)} + ${f(b)} = ${f(a + b)}`, `Çıkan = eksilen − fark: ${f(a + b)} − ${f(a)} = ${f(b)}`][t]
  return inp(`${es}. Kutuya hangi sayı gelir?`, ans, ex, { kind: 'equation', text: es })
}
const PROBLEM_TC = (rng: Rng): [string, number, string, string] => {
  const t = randInt(rng, 0, 5)
  if (t === 0) { const a = randInt(rng, 2000, 5000), b = randInt(rng, 300, 1500), c = randInt(rng, 200, 1200); return [`Kütüphanede ${f(a)} kitap vardı. ${f(b)} kitap daha alındı, ${f(c)} kitap ödünç verildi. Rafta kaç kitap var?`, a + b - c, `${f(a)} + ${f(b)} = ${f(a + b)}; ${f(a + b)} − ${f(c)} = ${f(a + b - c)}`, 'books'] }
  if (t === 1) { const a = randInt(rng, 1200, 4800), b = randInt(rng, 1100, 4900); return [`Bir bahçeden ${f(a)} kg elma, ${f(b)} kg armut toplandı. Toplam kaç kilogram meyve toplandı?`, a + b, `${f(a)} + ${f(b)} = ${f(a + b)} kg`, 'apple'] }
  if (t === 2) { const a = randInt(rng, 4000, 9500), b = randInt(rng, 1200, a - 500); return [`Stadyumda ${f(a)} seyirci vardı. İlk yarı bitince ${f(b)} seyirci ayrıldı. Stadyumda kaç seyirci kaldı?`, a - b, `${f(a)} − ${f(b)} = ${f(a - b)}`, 'ball'] }
  if (t === 3) { const a = randInt(rng, 1500, 5000), b = a + randInt(rng, 150, 2500); return [`Bir atölye pazartesi ${f(a)}, salı ${f(b)} oyuncak üretti. Salı günü kaç oyuncak fazla üretildi?`, b - a, `${f(b)} − ${f(a)} = ${f(b - a)}`, 'teddy'] }
  if (t === 4) { const a = randInt(rng, 2500, 5100), b = randInt(rng, 900, a - 300); return [`Bir dağın zirvesi ${f(a)} metre yüksekliktedir. ${f(b)} metreye çıkan dağcının zirveye kaç metresi kaldı?`, a - b, `${f(a)} − ${f(b)} = ${f(a - b)} m`, 'mountain'] }
  const a = randInt(rng, 3000, 5500), b = randInt(rng, 800, 2500), c = a + b + randInt(rng, 100, 1500)
  return [`Bilgisayar ${f(a)} TL, yazıcı ${f(b)} TL. ${f(c)} TL’si olan Elif Hanım ikisini de alırsa kaç TL’si kalır?`, c - a - b, `${f(a)} + ${f(b)} = ${f(a + b)}; ${f(c)} − ${f(a + b)} = ${f(c - a - b)} TL`, 'laptop']
}
const problemTC: Gen = (rng) => {
  const [q, a, ex, im] = PROBLEM_TC(rng)
  return rng() < 0.6 ? inp(q, a, ex, img(im)) : numChoice(rng, { prompt: q, answer: a, explain: ex, visual: img(im), near: yakin4(a) })
}
const ISLEM4_Q: Q[] = [
  { q: '3.250 + 1.430 = 4.680 işleminde 4.680’e ne denir?', a: 'Toplam', w: ['Toplanan', 'Fark', 'Eksilen'], ex: 'Toplama işleminin sonucu toplamdır.' },
  { q: '7.500 − 2.300 = 5.200 işleminde 7.500’e ne denir?', a: 'Eksilen', w: ['Çıkan', 'Fark', 'Toplam'], ex: 'Kendisinden çıkarma yapılan sayı eksilendir.' },
  { q: '7.500 − 2.300 = 5.200 işleminde 2.300’e ne denir?', a: 'Çıkan', w: ['Eksilen', 'Fark', 'Toplanan'], ex: 'Eksilenden çıkarılan sayı çıkandır.' },
  { q: 'Bir çıkarma işleminin doğruluğunu nasıl kontrol ederiz?', a: 'Fark ile çıkanı toplarız', w: ['Fark ile eksileni toplarız', 'Eksileni ikiyle çarparız', 'Çıkanı ikiye böleriz'], ex: 'Fark + çıkan = eksilen olmalıdır.' },
  { q: 'Toplananların yeri değişirse toplam nasıl olur?', a: 'Değişmez', w: ['Artar', 'Azalır', 'Sıfır olur'], ex: '1.200 + 350 = 350 + 1.200.' },
  { q: 'Problemde “kaç fazla?” diye soruluyorsa genellikle hangi işlemi yaparız?', a: 'Çıkarma', w: ['Toplama', 'Çarpma', 'Bölme'], ex: 'İki çokluk arasındaki fark çıkarma ile bulunur.' },
  { q: '4.618 + 2.275 işlemini tahmin ederken sayıları yüzlüğe yuvarlarsak hangisini buluruz?', a: '4.600 + 2.300', w: ['4.700 + 2.300', '4.600 + 2.200', '5.000 + 2.000'], ex: '4.618 ≈ 4.600 ve 2.275 ≈ 2.300.' },
]

/* ================================================================ 3. ADA · ÇARPMA VE BÖLME */
const kisaYol4: Gen = (rng, _g, l) => {
  const k = pick(rng, l === 1 ? [10, 100] : [10, 100, 1000])
  const n = randInt(rng, 2, k === 1000 ? 99 : 999)
  const sifir = k === 10 ? 'bir' : k === 100 ? 'iki' : 'üç'
  if (rng() < 0.55) return numChoice(rng, { prompt: `${f(n)} × ${f(k)} = ?`, answer: n * k, explain: `${f(k)} ile çarparken sayının sağına ${sifir} sıfır yazarız: ${f(n * k)}`, near: uniq([n * k * 10, (n * k) / 10, n * k + k, n + k], n * k, 0, 9999999) })
  return inp(`${f(n * k)} ÷ ${f(k)} = ?`, n, `${f(k)} ile bölerken sayının sağından ${sifir} sıfır sileriz: ${f(n)}`, { kind: 'equation', text: `${f(n * k)} ÷ ${f(k)} = ?` })
}
const kisaEsle: Gen = (rng, g, l) => {
  const k = pick(rng, [10, 100, 1000])
  const ns = shuffle(rng, Array.from({ length: 88 }, (_, i) => i + 12)).slice(0, 5)
  return mt('İşlemi sonucuyla eşleştir.', '10 ile çarparken bir, 100 ile iki, 1000 ile üç sıfır ekleriz.', ns.map((n): P => [`${n} × ${f(k)}`, f(n * k)]), 4)(rng, g, l, [])
}
const carpma4: Gen = (rng, _g, l) => {
  const a = l === 2 ? randInt(rng, 101, 999) : randInt(rng, 11, 99)
  const b = l === 3 ? randInt(rng, 11, 49) : randInt(rng, 2, 9)
  const ex = l === 3
    ? `${a} × ${b - (b % 10)} = ${f(a * (b - (b % 10)))}, ${a} × ${b % 10} = ${a * (b % 10)}; toplam ${f(a * b)}`
    : `${a - (a % 10)} × ${b} = ${f((a - (a % 10)) * b)}, ${a % 10} × ${b} = ${(a % 10) * b}; toplam ${f(a * b)}`
  return inp(`${a} × ${b} = ?`, a * b, ex, { kind: 'equation', text: `${a} × ${b} = ?` })
}
const bolme4: Gen = (rng, _g, l) => {
  const bolen = randInt(rng, 2, 9)
  const bolum = l === 1 ? randInt(rng, 3, Math.floor(99 / bolen) - 1) : randInt(rng, 12, Math.floor(999 / bolen) - 1)
  const kalan = rng() < 0.6 ? randInt(rng, 1, bolen - 1) : 0
  const n = bolen * bolum + kalan
  const kont = `Sağlama: ${bolen} × ${bolum}${kalan ? ` + ${kalan}` : ''} = ${n}`
  const vis: Visual = { kind: 'equation', text: `${n} ÷ ${bolen}` }
  const v = randInt(rng, 0, 2)
  if (v === 0 || !kalan) return inp(`${n} ÷ ${bolen} işleminde bölüm kaçtır?`, bolum, `${n} ÷ ${bolen} = ${bolum}${kalan ? `, kalan ${kalan}` : ''}. ${kont}`, vis)
  if (v === 1) return inp(`${n} ÷ ${bolen} işleminde kalan kaçtır?`, kalan, `${bolen} × ${bolum} = ${bolen * bolum}; ${n} − ${bolen * bolum} = ${kalan}. Kalan bölenden küçüktür.`, vis)
  return choice(rng, { prompt: `${n} ÷ ${bolen} = ?`, correct: `${bolum}, kalan ${kalan}`, wrong: [`${bolum + 1}, kalan ${kalan}`, `${bolum}, kalan ${kalan + bolen}`, `${bolum - 1}, kalan ${kalan + 1}`], explain: kont, max: 3 })
}
const tahminCB: Gen = (rng, _g, l) => {
  if (l > 1 && rng() < 0.45) {
    const b = randInt(rng, 3, 9), q = randInt(rng, 2, 9), d = pick(rng, [-4, -3, -2, -1, 1, 2, 3, 4])
    const n = b * q * 10 + d
    return choice(rng, { prompt: `${n} ÷ ${b} işleminin sonucu hangisine en yakındır?`, correct: String(q * 10), wrong: [String(q * 10 + 10), String(q * 10 - 10), String(q * 10 + 20)], explain: `${n} ≈ ${b * q * 10}; ${b * q * 10} ÷ ${b} = ${q * 10}`, max: 3 })
  }
  const k = l === 3 ? 100 : 10
  let a = l === 3 ? randInt(rng, 110, 890) : randInt(rng, 12, 98)
  if (a % k === 0) a += 3
  const b = randInt(rng, 2, 9)
  const t = yuvarla(a, k) * b
  return choice(rng, { prompt: `${a} × ${b} işleminin sonucunu, ${a} sayısını en yakın ${k === 10 ? 'onluğa' : 'yüzlüğe'} yuvarlayarak tahmin et.`, correct: f(t), wrong: uniq([t + b * k, t - b * k, t + k, a * b], t).map(f), explain: `${a} ≈ ${yuvarla(a, k)}; ${yuvarla(a, k)} × ${b} = ${f(t)}. Gerçek sonuç ${f(a * b)}.`, max: 3 })
}
const PROBLEM_CB = (rng: Rng): [string, number, string, string] => {
  const t = randInt(rng, 0, 5)
  if (t === 0) { const p = pick(rng, [12, 24, 30, 36]), g = randInt(rng, 12, 27); return [`Bir kolide ${p} yumurta vardır. ${g} kolide toplam kaç yumurta olur?`, p * g, `${g} × ${p} = ${f(p * g)}`, 'egg'] }
  if (t === 1) { const b = randInt(rng, 3, 9), q = randInt(rng, 15, Math.floor(999 / b)); return [`${b * q} ceviz ${b} torbaya eşit sayıda paylaştırıldı. Her torbada kaç ceviz olur?`, q, `${b * q} ÷ ${b} = ${q}`, 'package'] }
  if (t === 2) { const b = randInt(rng, 6, 9), q = randInt(rng, 6, 20), k = randInt(rng, 1, b - 1); return [`${b * q + k} öğrenci geziye gidecek. Her minibüse ${b} öğrenci biniyor. En az kaç minibüs gerekir?`, q + 1, `${b * q + k} ÷ ${b} = ${q}, kalan ${k}. Kalan öğrenciler için 1 minibüs daha: ${q + 1}`, 'bus'] }
  if (t === 3) { const p = randInt(rng, 45, 180), g = randInt(rng, 3, 6), u = randInt(rng, 5, 150); return [`Bir bilet ${p} TL’dir. ${g} bilet alan Deniz kasaya ${f(p * g + u)} TL verdi. Kaç TL para üstü alır?`, u, `${g} × ${p} = ${f(p * g)}; ${f(p * g + u)} − ${f(p * g)} = ${u} TL`, 'coin'] }
  if (t === 4) { const g = randInt(rng, 12, 35), p = randInt(rng, 6, 9), r = randInt(rng, 5, 40); return [`Bahçıvan ${g} sıraya ${p} fidan dikti. Fidanların ${r} tanesi kurudu. Kaç fidan kaldı?`, g * p - r, `${g} × ${p} = ${g * p}; ${g * p} − ${r} = ${g * p - r}`, 'seedling'] }
  const b = pick(rng, [6, 8, 9]), q = randInt(rng, 12, 60), k = randInt(rng, 1, b - 1)
  return [`${b * q + k} kalem ${b} kalemlik paketlere konuyor. Paketler dolunca kaç kalem artar?`, k, `${b * q + k} ÷ ${b} = ${q}, kalan ${k}. ${k} kalem artar.`, 'pencil']
}
const problemCB: Gen = (rng) => {
  const [q, a, ex, im] = PROBLEM_CB(rng)
  return inp(q, a, ex, img(im))
}
const CB_Q: Q[] = [
  { q: '24 × 6 = 144 işleminde 144’e ne denir?', a: 'Çarpım', w: ['Çarpan', 'Bölüm', 'Kalan'], ex: 'Çarpma işleminin sonucu çarpımdır.' },
  { q: 'Böleni 7 olan bir bölme işleminde kalan en çok kaç olabilir?', a: '6', w: ['7', '8', '5'], ex: 'Kalan her zaman bölenden küçüktür.' },
  { q: 'Bölme işleminin sağlaması nasıl yapılır?', a: 'Bölen × bölüm + kalan', w: ['Bölen + bölüm + kalan', 'Bölünen × bölen', 'Bölüm − kalan'], ex: 'Bölen ile bölüm çarpılır, kalan eklenir; bölünen bulunur.' },
  { q: 'Bir sayıyı 100 ile çarpmanın kısa yolu hangisidir?', a: 'Sağına iki sıfır yazmak', w: ['Sağına bir sıfır yazmak', 'Sağından iki sıfır silmek', 'Sayıyı iki kez toplamak'], ex: '37 × 100 = 3.700.' },
  { q: '4.000 ÷ 1.000 işleminin kısa yolu hangisidir?', a: 'Üç sıfır silmek', w: ['Üç sıfır eklemek', 'Bir sıfır silmek', 'İki sıfır silmek'], ex: '4.000 ÷ 1.000 = 4.' },
  { q: 'Çarpanların yeri değişirse çarpım nasıl olur?', a: 'Değişmez', w: ['Artar', 'Azalır', 'Yarıya iner'], ex: '25 × 4 = 4 × 25 = 100.' },
  { q: '“Eşit paylaştırma” hangi işlemle yapılır?', a: 'Bölme', w: ['Çarpma', 'Toplama', 'Çıkarma'], ex: 'Bir çokluğu eşit gruplara ayırmak bölmedir.' },
]

/* ================================================================ 4. ADA · KESİRLER */
const TUR = ['Basit kesir', 'Bileşik kesir', 'Tam sayılı kesir']
const kesirTur: Gen = (rng) => {
  const d = randInt(rng, 3, 9), t = randInt(rng, 0, 2)
  const n = t === 1 ? randInt(rng, d, 2 * d + 3) : randInt(rng, 2, d - 1)
  const yazi = t === 2 ? `${randInt(rng, 1, 5)} tam ${n}/${d}` : `${n}/${d}`
  const ex = ['Payı paydasından küçük olan kesirler basit kesirdir.', 'Payı paydasına eşit ya da paydasından büyük olan kesirler bileşik kesirdir.', 'Bir doğal sayı ile bir basit kesirden oluşan kesirler tam sayılı kesirdir.'][t]
  return choice(rng, { prompt: `${yazi} kesri hangi tür kesirdir?`, visual: t === 0 ? { kind: 'fraction', n, d, shape: d <= 8 ? 'pie' : 'bar' } : { kind: 'equation', text: yazi }, correct: TUR[t], wrong: TUR, explain: ex, max: 3 })
}
const KESIR_SORT: Parameters<typeof srt>[3] = [
  { label: '2/5', bin: 'basit' }, { label: '1/8', bin: 'basit' }, { label: '7/9', bin: 'basit' }, { label: '3/4', bin: 'basit' }, { label: '5/12', bin: 'basit' },
  { label: '9/4', bin: 'bilesik' }, { label: '6/6', bin: 'bilesik' }, { label: '11/3', bin: 'bilesik' }, { label: '8/5', bin: 'bilesik' }, { label: '15/7', bin: 'bilesik' },
  { label: '1 tam 1/2', bin: 'tam' }, { label: '3 tam 2/7', bin: 'tam' }, { label: '2 tam 3/4', bin: 'tam' }, { label: '5 tam 1/6', bin: 'tam' }, { label: '4 tam 5/9', bin: 'tam' },
]
const KESIR_TF: TF[] = [
  ['Payı 1 olan kesirlere birim kesir denir.', true, '1/2, 1/5, 1/9 birer birim kesirdir.'],
  ['5/5 kesri bir bütüne eşittir.', true, 'Payı ile paydası eşit olan kesir 1 bütündür.'],
  ['Basit kesirler 1 bütünden büyüktür.', false, 'Basit kesirler 1 bütünden küçüktür.'],
  ['Paydaları eşit iki kesirden payı büyük olan daha büyüktür.', true, 'Örneğin 5/8, 3/8’den büyüktür.'],
  ['1/6 kesri 1/3 kesrinden büyüktür.', false, 'Birim kesirlerde paydası büyük olan daha küçüktür: 1/6 < 1/3.'],
  ['1/2 ile 2/4 denk kesirlerdir.', true, 'İkisi de bütünün yarısını gösterir.'],
  ['Paydaları eşit kesirleri toplarken paydalar da toplanır.', false, 'Paylar toplanır, payda aynı kalır: 2/7 + 3/7 = 5/7.'],
]
const denkKesir: Gen = (rng, _g, l) => {
  const d = randInt(rng, 2, 6), n = randInt(rng, 1, d - 1), k = randInt(rng, 2, l + 2)
  const v = randInt(rng, 0, 2)
  const ex = `Pay ve payda aynı sayıyla (${k}) çarpılır: ${n}/${d} = ${n * k}/${d * k}`
  if (v === 0) return inp(`${n}/${d} = □/${d * k}. Kutuya hangi sayı gelir?`, n * k, ex, { kind: 'equation', text: `${n}/${d} = □/${d * k}` })
  if (v === 1) return inp(`${n}/${d} = ${n * k}/□. Kutuya hangi sayı gelir?`, d * k, ex, { kind: 'equation', text: `${n}/${d} = ${n * k}/□` })
  return choice(rng, { prompt: `${n}/${d} kesrine denk olan kesir hangisi?`, visual: { kind: 'fraction', n, d, shape: 'bar' }, correct: `${n * k}/${d * k}`, wrong: [`${n + k}/${d + k}`, `${n * k}/${d}`, `${n}/${d * k}`], explain: ex, max: 3 })
}
const kesirKarsilastir: Gen = (rng, _g, l) => {
  if (l > 1 && rng() < 0.4) {
    const [a, b] = shuffle(rng, [2, 3, 4, 5, 6, 7, 8, 9, 10, 12])
    return choice(rng, { prompt: `1/${a} □ 1/${b}. Kutuya hangi işaret gelir?`, visual: { kind: 'equation', text: `1/${a} □ 1/${b}` }, correct: isaret(b, a), wrong: ISARET, explain: `Birim kesirlerde paydası küçük olan daha büyüktür: 1/${a} ${isaret(b, a)} 1/${b}`, max: 3, layout: 'tiles' })
  }
  const d = randInt(rng, 3, 12), a = randInt(rng, 1, d - 1), b = rng() < 0.12 ? a : randInt(rng, 1, d - 1)
  return choice(rng, { prompt: `${a}/${d} □ ${b}/${d}. Kutuya hangi işaret gelir?`, visual: { kind: 'equation', text: `${a}/${d} □ ${b}/${d}` }, correct: isaret(a, b), wrong: ISARET, explain: `Paydalar eşitse paylara bakarız: ${a} ${isaret(a, b)} ${b}, öyleyse ${a}/${d} ${isaret(a, b)} ${b}/${d}`, max: 3, layout: 'tiles' })
}
const kesirIslem: Gen = (rng, _g, l) => {
  const d = randInt(rng, 3, l === 1 ? 8 : 12)
  const top = rng() < 0.5
  let a: number, b: number
  if (top) { a = randInt(rng, 1, d - 2); b = randInt(rng, 1, l === 3 ? d - 1 : d - 1 - a) } else { a = randInt(rng, 2, d - 1); b = randInt(rng, 1, a - 1) }
  const r = top ? a + b : a - b
  const op = top ? '+' : '−'
  const ex = `Payda aynı kalır, paylar ${top ? 'toplanır' : 'çıkarılır'}: ${a} ${op} ${b} = ${r}; sonuç ${r}/${d}`
  if (rng() < 0.5) return inp(`${a}/${d} ${op} ${b}/${d} = □/${d}. Kutuya hangi sayı gelir?`, r, ex, { kind: 'equation', text: `${a}/${d} ${op} ${b}/${d} = □/${d}` })
  return choice(rng, { prompt: `${a}/${d} ${op} ${b}/${d} = ?`, correct: `${r}/${d}`, wrong: [`${r}/${2 * d}`, `${r + 1}/${d}`, `${top ? r + 2 : a + b}/${d}`], explain: ex, max: 3 })
}
const COKLUK: [string, string][] = [['ceviz', 'package'], ['bilye', 'gem'], ['kurabiye', 'cookie'], ['çilek', 'strawberry'], ['kalem', 'pencil'], ['balon', 'balloon']]
const coklukKesri: Gen = (rng, _g, l) => {
  const d = randInt(rng, 2, 8), n = l === 1 || d === 2 ? 1 : randInt(rng, 2, d - 1), birim = randInt(rng, 2, l === 1 ? 9 : 12)
  const [ad, im] = pick(rng, COKLUK)
  if (l === 3 && rng() < 0.4) return inp(`Bir kutudaki ${ad} sayısının ${n}/${d} kadarı ${n * birim} tanedir. Kutuda toplam kaç ${ad} vardır?`, d * birim, `${n} parça ${n * birim} ise 1 parça ${birim}; ${d} parça ${d} × ${birim} = ${d * birim}`, img(im))
  return inp(`${d * birim} tane ${ad} var. Bunların ${n}/${d} kadarı kaç tanedir?`, n * birim, `${d * birim} ÷ ${d} = ${birim} (bir parça); ${n} × ${birim} = ${n * birim}`, img(im))
}

/* ================================================================ 5. ADA · ZAMAN VE VERİ */
const zamanDonus4: Gen = (rng, _g, l) => {
  const v = randInt(rng, 0, 6)
  const k = randInt(rng, 1, l + 2)
  if (v === 0) { const m = randInt(rng, 1, 11) * 5; return inp(`${k} saat ${m} dakika kaç dakikadır?`, k * 60 + m, `1 saat = 60 dakika: ${k} × 60 + ${m} = ${k * 60 + m}`, img('clock'), 'dakika') }
  if (v === 1) { const m = randInt(rng, 1, 59); return inp(`${k * 60 + m} dakika = □ saat ${m} dakika. Kutuya hangi sayı gelir?`, k, `${k} × 60 = ${k * 60}; ${k * 60 + m} dakika = ${k} saat ${m} dakika`, img('clock'), 'saat') }
  if (v === 2) { const s = randInt(rng, 1, 59); return inp(`${k} dakika ${s} saniye kaç saniyedir?`, k * 60 + s, `1 dakika = 60 saniye: ${k} × 60 + ${s} = ${k * 60 + s}`, img('stopwatch'), 'saniye') }
  if (v === 3) { const a = randInt(rng, 1, 11); return inp(`${k} yıl ${a} ay kaç aydır?`, k * 12 + a, `1 yıl = 12 ay: ${k} × 12 + ${a} = ${k * 12 + a}`, img('calendar'), 'ay') }
  if (v === 4) { const g = randInt(rng, 1, 6); return inp(`${k + 1} hafta ${g} gün kaç gündür?`, (k + 1) * 7 + g, `1 hafta = 7 gün: ${k + 1} × 7 + ${g} = ${(k + 1) * 7 + g}`, img('calendar'), 'gün') }
  if (v === 5) return inp(`${k + 1} gün kaç saattir?`, (k + 1) * 24, `1 gün = 24 saat: ${k + 1} × 24 = ${(k + 1) * 24}`, img('sun'), 'saat')
  return inp(`${k * 60} saniye kaç dakikadır?`, k, `60 saniye = 1 dakika: ${k * 60} ÷ 60 = ${k}`, img('stopwatch'), 'dakika')
}
const saatYaz = (t: number) => `${pad(Math.floor(t / 60))}.${pad(t % 60)}`
const OLAY = ['Film', 'Maç', 'Gezi', 'Kurs', 'Yolculuk', 'Tiyatro oyunu']
const sureHesap: Gen = (rng, _g, l) => {
  const bas = randInt(rng, 7, 18) * 60 + randInt(rng, 0, 11) * 5
  const sure = l === 1 ? randInt(rng, 4, 11) * 5 : l === 2 ? randInt(rng, 13, 35) * 5 : randInt(rng, 31, 200)
  const bit = bas + sure
  const olay = pick(rng, OLAY)
  const ex = `${saatYaz(bas)} + ${Math.floor(sure / 60) ? `${Math.floor(sure / 60)} saat ` : ''}${sure % 60} dakika = ${saatYaz(bit)}`
  if (rng() < 0.5) return inp(`${olay} ${saatYaz(bas)} saatinde başladı, ${saatYaz(bit)} saatinde bitti. Kaç dakika sürdü?`, sure, ex, { kind: 'digital', h: Math.floor(bas / 60), m: bas % 60 }, 'dakika')
  return choice(rng, { prompt: `${olay} ${saatYaz(bas)} saatinde başladı ve ${sure} dakika sürdü. Saat kaçta bitti?`, visual: { kind: 'digital', h: Math.floor(bas / 60), m: bas % 60 }, correct: saatYaz(bit), wrong: [bit + 10, bit - 10, bit + 60, bit - 60].map(saatYaz), explain: ex, max: 3 })
}
const VERI4 = [
  { soru: 'Kulüp seçimi', ne: 'öğrenci', items: [['Satranç', 'puzzle'], ['Müzik', 'music'], ['Resim', 'palette'], ['Spor', 'ball']] },
  { soru: 'Satılan meyve suyu', ne: 'şişe', items: [['Elma', 'apple'], ['Portakal', 'orange'], ['Üzüm', 'grapes'], ['Limon', 'lemon']] },
  { soru: 'Ödünç alınan kitap', ne: 'kitap', items: [['Masal', 'castle'], ['Bilim', 'microscope'], ['Şiir', 'scroll'], ['Macera', 'compass']] },
  { soru: 'Okula geliş yolu', ne: 'öğrenci', items: [['Servis', 'bus'], ['Yürüyerek', 'walking'], ['Bisiklet', 'bicycle'], ['Araba', 'car']] },
]
const cetele4: Gen = (rng) => {
  const k = pick(rng, VERI4)
  const rows = shuffle(rng, k.items).slice(0, 3).map(([label, im]) => ({ label, img: im, count: randInt(rng, 3, 14) }))
  const [a, b] = shuffle(rng, rows)
  const vis: Visual = { kind: 'tally', rows }
  const v = randInt(rng, 0, 2)
  if (v === 0) { const t = rows.reduce((s, x) => s + x.count, 0); return inp(`“${k.soru}” çetele tablosu. Toplam kaç ${k.ne} sayılmış?`, t, `${rows.map((x) => x.count).join(' + ')} = ${t}`, vis) }
  if (v === 1 && a.count !== b.count) { const [x, y] = a.count > b.count ? [a, b] : [b, a]; return inp(`“${k.soru}” çetele tablosunda ${x.label}, ${y.label} satırından kaç fazla?`, x.count - y.count, `${x.count} − ${y.count} = ${x.count - y.count}`, vis) }
  return inp(`“${k.soru}” çetele tablosunda ${a.label} satırında kaç çizgi var?`, a.count, `Her demet 5 çizgidir: ${a.label} = ${a.count}`, vis)
}
const sutun4: Gen = (rng, _g, l) => {
  const k = pick(rng, VERI4)
  const carpan = l === 1 ? 1 : l === 2 ? 5 : 10
  const say = shuffle(rng, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 3)
  const rows = shuffle(rng, k.items).slice(0, 3).map(([label], i) => ({ label, n: say[i] * carpan }))
  const tablo = `Sütun grafiği (${k.soru.toLocaleLowerCase('tr-TR')}): ${rows.map((r) => `${r.label} ${r.n}`).join(', ')}.`
  const v = randInt(rng, 0, 2)
  const sirali = [...rows].sort((x, y) => y.n - x.n)
  if (v === 0) { const t = rows.reduce((s, r) => s + r.n, 0); return inp(`${tablo} Toplam kaç ${k.ne}?`, t, `${rows.map((r) => r.n).join(' + ')} = ${t}`, img('chart')) }
  if (v === 1) return inp(`${tablo} En uzun sütun en kısa sütundan kaç fazla?`, sirali[0].n - sirali[2].n, `${sirali[0].n} − ${sirali[2].n} = ${sirali[0].n - sirali[2].n}`, img('chart'))
  const enCok = rng() < 0.5
  return choice(rng, { prompt: `${tablo} En ${enCok ? 'uzun' : 'kısa'} sütun hangisidir?`, visual: img('chart'), correct: sirali[enCok ? 0 : 2].label, wrong: rows.map((r) => r.label), explain: `En ${enCok ? 'büyük' : 'küçük'} değer ${sirali[enCok ? 0 : 2].n}: ${sirali[enCok ? 0 : 2].label}.`, max: 3 })
}
const VERI_Q: Q[] = [
  { q: 'Sütun grafiğinde sütunun yüksekliği neyi gösterir?', a: 'O seçeneğin sayısını', w: ['Grafiğin başlığını', 'Seçeneğin adını', 'Araştırma sorusunu'], ex: 'Sütun ne kadar uzunsa sayı o kadar büyüktür.', img: 'chart' },
  { q: 'Veri toplarken sayımı kolaylaştırmak için ilk olarak hangisini kullanırız?', a: 'Çetele tablosu', w: ['Cetvel', 'Takvim', 'Terazi'], ex: 'Her veri için bir çizgi atılır; beşinci çizgi demeti kapatır.', img: 'memo' },
  { q: 'Bir grafiğin neyi anlattığını en kısa yoldan nereden öğreniriz?', a: 'Başlığından', w: ['Renginden', 'Büyüklüğünden', 'Kâğıdından'], ex: 'Başlık, grafiğin konusunu söyler.', img: 'chart' },
  { q: 'Çetele tablosunda iki demet ve iki çizgi kaç veriyi gösterir?', a: '12', w: ['4', '10', '7'], ex: '5 + 5 + 2 = 12.', img: 'memo' },
  { q: 'Hangisi iyi bir araştırma sorusudur?', a: 'Sınıfımız en çok hangi sporu seviyor?', w: ['Spor güzel mi?', 'Herkes ne yapıyor?', 'Yarın ne olacak?'], ex: 'İyi bir soru açık, cevaplanabilir ve kime sorulacağı bellidir.', img: 'thinking' },
  { q: 'İki sütun aynı yükseklikteyse ne söyleyebiliriz?', a: 'İki seçenek eşit sayıdadır', w: ['Biri daha fazladır', 'Grafik yanlıştır', 'Veri toplanmamıştır'], ex: 'Aynı yükseklik aynı sayıyı gösterir.', img: 'chart' },
]
const ZAMAN_TF: TF[] = [
  ['1 saat 60 dakikadır.', true, '1 saat = 60 dakika.'],
  ['1 dakika 100 saniyedir.', false, '1 dakika 60 saniyedir.'],
  ['1 yıl 12 aydır.', true, 'Ocaktan aralığa 12 ay vardır.'],
  ['2 hafta 14 gündür.', true, '2 × 7 = 14 gün.'],
  ['90 dakika 1 saat 30 dakikadır.', true, '90 − 60 = 30; 1 saat 30 dakika.'],
  ['1 gün 12 saattir.', false, '1 gün 24 saattir.'],
  ['1 yıl yaklaşık 52 haftadır.', true, '1 yıl 52 hafta, yaklaşık 365 gündür.'],
]

/* ================================================================ 6. ADA · GEOMETRİ VE UZUNLUK */
const ACI = ['Dar açı', 'Dik açı', 'Geniş açı']
const ACI_EX = 'Dik açı 90°’dir; ondan küçük açılar dar, büyük açılar geniş açıdır.'
const aci4: Gen = (rng) => {
  if (rng() < 0.3) {
    const h = randInt(rng, 1, 5)
    return choice(rng, { prompt: `Saat tam ${h}.00 iken akrep ile yelkovan arasındaki açı hangi çeşittir?`, visual: { kind: 'clock', h, m: 0 }, correct: ACI[h < 3 ? 0 : h === 3 ? 1 : 2], wrong: ACI, explain: `Saat 3.00’te kollar dik açı yapar. ${ACI_EX}`, max: 3 })
  }
  const t = randInt(rng, 0, 2)
  const deg = t === 0 ? randInt(rng, 4, 16) * 5 : t === 1 ? 90 : randInt(rng, 21, 34) * 5
  return choice(rng, { prompt: 'Bu açının çeşidi nedir?', visual: { kind: 'angle', deg }, correct: ACI[t], wrong: ACI, explain: ACI_EX, max: 3 })
}
const UCGEN = ['Eşkenar üçgen', 'İkizkenar üçgen', 'Çeşitkenar üçgen']
const ucgen4: Gen = (rng, _g, l) => {
  const a = randInt(rng, 3, 9 + l * 3)
  if (l > 1 && rng() < 0.3) {
    const b = randInt(rng, 2, 2 * a - 1)
    return inp(`İkizkenar bir üçgenin eş kenarları ${a} cm, çevresi ${2 * a + b} cm’dir. Üçüncü kenar kaç cm’dir?`, b, `${a} + ${a} = ${2 * a}; ${2 * a + b} − ${2 * a} = ${b} cm`, { kind: 'shape', shape: 'ucgen', color: '#ffb020' }, 'cm')
  }
  const t = randInt(rng, 0, 2)
  let ks: number[]
  if (t === 0) ks = [a, a, a]
  else if (t === 1) { let b = randInt(rng, 2, 2 * a - 1); if (b === a) b = a + 1; ks = [a, a, b] } else { const b = a + randInt(rng, 1, 4); ks = [a, b, b + randInt(rng, 1, a - 1)] }
  ks = shuffle(rng, ks)
  const ex = ['Üç kenarı da eşit olan üçgen eşkenar üçgendir.', 'Yalnız iki kenarı eşit olan üçgen ikizkenar üçgendir.', 'Kenar uzunlukları birbirinden farklı olan üçgen çeşitkenar üçgendir.'][t]
  return choice(rng, { prompt: `Kenarları ${ks[0]} cm, ${ks[1]} cm ve ${ks[2]} cm olan üçgen hangi çeşittir?`, visual: { kind: 'shape', shape: 'ucgen', color: '#5aa8ff' }, correct: UCGEN[t], wrong: UCGEN, explain: ex, max: 3 })
}
const uzunluk4: Gen = (rng, _g, l) => {
  const v = randInt(rng, 0, l === 1 ? 3 : 5)
  const k = randInt(rng, 2, l === 1 ? 9 : 25)
  if (v === 0) return inp(`${k} km kaç metredir?`, k * 1000, `1 km = 1000 m: ${k} × 1000 = ${f(k * 1000)} m`, img('map'), 'm')
  if (v === 1) return inp(`${k} m kaç santimetredir?`, k * 100, `1 m = 100 cm: ${k} × 100 = ${f(k * 100)} cm`, img('ruler'), 'cm')
  if (v === 2) return inp(`${k} cm kaç milimetredir?`, k * 10, `1 cm = 10 mm: ${k} × 10 = ${k * 10} mm`, img('ruler'), 'mm')
  if (v === 3) return inp(`${k * 10} mm kaç santimetredir?`, k, `10 mm = 1 cm: ${k * 10} ÷ 10 = ${k} cm`, img('ruler'), 'cm')
  if (v === 4) { const r = randInt(rng, 1, 19) * 50; return inp(`${k} km ${r} m kaç metredir?`, k * 1000 + r, `${f(k * 1000)} + ${r} = ${f(k * 1000 + r)} m`, img('map'), 'm') }
  const c = randInt(rng, 1, 9)
  return inp(`${k} cm ${c} mm kaç milimetredir?`, k * 10 + c, `${k} × 10 = ${k * 10}; ${k * 10} + ${c} = ${k * 10 + c} mm`, img('ruler'), 'mm')
}
const SEKIL_Q: Q[] = [
  { q: 'Karenin kenarları için hangisi doğrudur?', a: 'Dört kenarı da eşittir', w: ['Yalnız iki kenarı eşittir', 'Bütün kenarları farklıdır', 'Üç kenarı vardır'], ex: 'Karenin dört kenar uzunluğu eşittir.' },
  { q: 'Dikdörtgenin hangi kenarları birbirine eşittir?', a: 'Karşılıklı kenarları', w: ['Hiçbir kenarı', 'Yalnız komşu kenarları', 'Yalnız bir kenarı'], ex: 'Dikdörtgende karşılıklı kenarlar eşit uzunluktadır.' },
  { q: 'Karenin ve dikdörtgenin köşelerindeki açılar hangi çeşittir?', a: 'Dik açı', w: ['Dar açı', 'Geniş açı'], ex: 'Kare ve dikdörtgenin dört açısı da dik açıdır.' },
  { q: 'Bir küpün açınımında kaç tane kare bulunur?', a: '6', w: ['4', '5', '8'], ex: 'Küpün 6 yüzü vardır; açınımında 6 eş kare olur.' },
  { q: 'Bir üçgenin kaç köşesi ve kaç kenarı vardır?', a: '3 köşe, 3 kenar', w: ['3 köşe, 4 kenar', '4 köşe, 4 kenar', '4 köşe, 3 kenar'], ex: 'Üçgenin 3 köşesi ve 3 kenarı vardır.' },
  { q: 'Küpün açınımındaki yüzler hangi şekildedir?', a: 'Kare', w: ['Üçgen', 'Daire', 'Beşgen'], ex: 'Küpün bütün yüzleri eş karelerdir.' },
  { q: 'Her kare aynı zamanda hangi şeklin özelliklerini taşır?', a: 'Dikdörtgen', w: ['Üçgen', 'Çember', 'Beşgen'], ex: 'Karenin de karşılıklı kenarları eşit, açıları diktir; kare özel bir dikdörtgendir.' },
]
const SIMETRI_TF: TF[] = [
  ['Simetri doğrusu bir şekli iki eş parçaya ayırır.', true, 'Parçalar katlanınca tam üst üste gelir.'],
  ['Karenin 4 simetri doğrusu vardır.', true, 'İki köşegen ve kenar ortalarından geçen iki doğru.'],
  ['Dikdörtgenin köşegeni bir simetri doğrusudur.', false, 'Köşegenden katlanınca parçalar üst üste gelmez; dikdörtgenin 2 simetri doğrusu vardır.'],
  ['Aynadaki görüntümüz, bize aynaya olan uzaklığımız kadar uzak görünür.', true, 'Simetride şekil ile görüntüsü doğruya eşit uzaklıktadır.'],
  ['Bir şeklin simetriği çizilirken şeklin büyüklüğü değişir.', false, 'Simetrik şekiller birbirine eştir.'],
  ['Eşkenar üçgenin 3 simetri doğrusu vardır.', true, 'Her köşeden karşı kenarın ortasına bir simetri doğrusu çizilir.'],
  ['Çeşitkenar üçgenin simetri doğrusu yoktur.', true, 'Kenarları farklı olduğu için iki eş parçaya katlanamaz.'],
]

/* ================================================================ 7. ADA · ÇEVRE, ALAN, TARTMA VE SIVI ÖLÇME */
const cevre4: Gen = (rng, _g, l) => {
  const v = randInt(rng, 0, l === 1 ? 2 : l === 2 ? 3 : 4)
  const a = randInt(rng, 3, 8 + l * 8)
  if (v === 0) return inp(`Bir kenarı ${a} cm olan karenin çevresi kaç cm’dir?`, 4 * a, `Ç = 4 × ${a} = ${4 * a} cm`, { kind: 'shape', shape: 'kare', color: '#5aa8ff' }, 'cm')
  if (v === 1) { const b = a + randInt(rng, 2, 15); return inp(`Kenarları ${b} m ve ${a} m olan dikdörtgen bahçenin çevresi kaç metredir?`, 2 * (a + b), `Ç = 2 × (${b} + ${a}) = ${2 * (a + b)} m`, { kind: 'shape', shape: 'dikdortgen', color: '#5bc236' }, 'm') }
  if (v === 2) return inp(`Bir kenarı ${a} cm olan eşkenar üçgenin çevresi kaç cm’dir?`, 3 * a, `Ç = 3 × ${a} = ${3 * a} cm`, { kind: 'shape', shape: 'ucgen', color: '#ffb020' }, 'cm')
  if (v === 3) return inp(`Çevresi ${4 * a} cm olan karenin bir kenarı kaç cm’dir?`, a, `${4 * a} ÷ 4 = ${a} cm`, { kind: 'shape', shape: 'kare', color: '#ff7aa8' }, 'cm')
  const b = a + randInt(rng, 2, 15)
  return inp(`Çevresi ${2 * (a + b)} cm olan dikdörtgenin uzun kenarı ${b} cm’dir. Kısa kenarı kaç cm’dir?`, a, `${2 * (a + b)} ÷ 2 = ${a + b}; ${a + b} − ${b} = ${a} cm`, { kind: 'shape', shape: 'dikdortgen', color: '#5aa8ff' }, 'cm')
}
const alan4: Gen = (rng, _g, l) => {
  const a = randInt(rng, 2, 5 + l * 2), b = randInt(rng, 2, 4 + l * 2)
  const v = randInt(rng, 0, l === 1 ? 1 : 2)
  if (v === 0) return inp(`Bir dikdörtgen, her sırada ${a} birim kare olacak şekilde ${b} sıra birim kareyle kaplandı. Alanı kaç birim karedir?`, a * b, `${b} sıra × ${a} = ${a * b} birim kare`, a <= 6 && b <= 6 ? { kind: 'groups', img: 'checkered', groups: b, per: a } : { kind: 'shape', shape: 'dikdortgen', color: '#5aa8ff' })
  if (v === 1) return inp(`Bir kenarı ${a} birim olan kare kaç birim kareyle kaplanır?`, a * a, `${a} sıra × ${a} = ${a * a} birim kare`, { kind: 'shape', shape: 'kare', color: '#5bc236' })
  return inp(`Alanı ${a * b} birim kare olan dikdörtgenin her sırasında ${a} birim kare var. Kaç sıra vardır?`, b, `${a * b} ÷ ${a} = ${b} sıra`, { kind: 'shape', shape: 'dikdortgen', color: '#ffb020' })
}
const kutle4: Gen = (rng, _g, l) => {
  const v = randInt(rng, 0, l === 1 ? 2 : 4)
  const k = randInt(rng, 2, l === 1 ? 9 : 30)
  const r = randInt(rng, 1, 19) * 50
  if (v === 0) return inp(`${k} kg kaç gramdır?`, k * 1000, `1 kg = 1000 g: ${k} × 1000 = ${f(k * 1000)} g`, img('scale'), 'g')
  if (v === 1) return inp(`${k} ton kaç kilogramdır?`, k * 1000, `1 t = 1000 kg: ${k} × 1000 = ${f(k * 1000)} kg`, img('truck'), 'kg')
  if (v === 2) return inp(`${f(k * 1000)} g kaç kilogramdır?`, k, `1000 g = 1 kg: ${f(k * 1000)} ÷ 1000 = ${k} kg`, img('scale'), 'kg')
  if (v === 3) return inp(`${k} kg ${r} g kaç gramdır?`, k * 1000 + r, `${f(k * 1000)} + ${r} = ${f(k * 1000 + r)} g`, img('scale'), 'g')
  return inp(`${f(k * 1000 + r)} g = □ kg ${r} g. Kutuya hangi sayı gelir?`, k, `${f(k * 1000)} g = ${k} kg; kalan ${r} g`, img('scale'), 'kg')
}
const sivi4: Gen = (rng, _g, l) => {
  const v = randInt(rng, 0, l === 1 ? 2 : 4)
  const k = randInt(rng, 2, l === 1 ? 9 : 20)
  const r = randInt(rng, 1, 19) * 50
  if (v === 0) return inp(`${k} L kaç mililitredir?`, k * 1000, `1 L = 1000 mL: ${k} × 1000 = ${f(k * 1000)} mL`, img('bottle'), 'mL')
  if (v === 1) return inp(`${f(k * 1000)} mL kaç litredir?`, k, `1000 mL = 1 L: ${f(k * 1000)} ÷ 1000 = ${k} L`, img('droplet'), 'L')
  if (v === 2) { const b = pick(rng, [200, 250, 500]), n = randInt(rng, 2, 8); return inp(`Her biri ${b} mL olan ${n} bardak su toplam kaç mililitredir?`, b * n, `${n} × ${b} = ${f(b * n)} mL`, img('glass'), 'mL') }
  if (v === 3) return inp(`${k} L ${r} mL kaç mililitredir?`, k * 1000 + r, `${f(k * 1000)} + ${r} = ${f(k * 1000 + r)} mL`, img('bottle'), 'mL')
  const b = pick(rng, [250, 500]), n = (1000 / b) * randInt(rng, 2, 6)
  return inp(`${n} tane ${b} mL’lik şişedeki süt toplam kaç litredir?`, (n * b) / 1000, `${n} × ${b} = ${f(n * b)} mL = ${(n * b) / 1000} L`, img('milk'), 'L')
}
const KUTLE_SORT: Parameters<typeof srt>[3] = [
  { label: 'Çilek', img: 'strawberry', bin: 'g' }, { label: 'Kalem', img: 'pencil', bin: 'g' }, { label: 'Bir dilim ekmek', img: 'bread', bin: 'g' }, { label: 'Kurabiye', img: 'cookie', bin: 'g' }, { label: 'Ataş', img: 'paperclip', bin: 'g' },
  { label: 'Karpuz', img: 'watermelon', bin: 'kg' }, { label: 'Okul çantası', img: 'backpack', bin: 'kg' }, { label: 'Bisiklet', img: 'bicycle', bin: 'kg' }, { label: 'Köpek', img: 'dog', bin: 'kg' }, { label: 'Çocuk', img: 'boy', bin: 'kg' },
  { label: 'Kamyon', img: 'truck', bin: 't' }, { label: 'Gemi', img: 'ship', bin: 't' }, { label: 'Fil', img: 'elephant', bin: 't' }, { label: 'Balina', img: 'whale', bin: 't' }, { label: 'Tren', img: 'train', bin: 't' },
]
const OLCU_TF: TF[] = [
  ['1 kilogram 1000 gramdır.', true, '1 kg = 1000 g.'],
  ['1 ton 100 kilogramdır.', false, '1 ton 1000 kilogramdır.'],
  ['1 litre 1000 mililitredir.', true, '1 L = 1000 mL.'],
  ['Yarım litre 500 mililitredir.', true, '1000 ÷ 2 = 500 mL.'],
  ['Bir şeklin çevresi, bütün kenar uzunluklarının toplamıdır.', true, 'Kenarlar toplanarak çevre bulunur.'],
  ['Alan, bir şeklin kenarlarının toplamıdır.', false, 'Alan, şeklin kapladığı yüzeydir; birim karelerle ölçülür.'],
  ['Çeyrek kilogram 250 gramdır.', true, '1000 ÷ 4 = 250 g.'],
  ['Bir çay kaşığı ilaç litre ile ölçülür.', false, 'Az miktardaki sıvılar mililitre ile ölçülür.'],
]

/* ================================================================ EK ETKİNLİKLERİN ÜRETİCİLERİ */
const YESIL = '#22c55e', TURUNCU = '#f59e0b', MAVI = '#3b82f6', KIRMIZI = '#ef4444'
const aralik = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
/** büyüklük sınıfları ayrık [etiket, değer] havuzundan 4 öğe seçip sıralama sorusu kurar */
const siralaSoru = (rng: Rng, havuz: [string, number][], ne: string, ex: string) => {
  const buyuk = rng() < 0.5
  const s = shuffle(rng, havuz).slice(0, 4).sort((x, y) => (buyuk ? y[1] - x[1] : x[1] - y[1]))
  return order({ prompt: `${ne} ${buyuk ? 'büyükten küçüğe' : 'küçükten büyüğe'} sırala.`, pieces: s.map((x) => x[0]), joiner: ' ', explain: `${s.map((x) => x[0]).join(buyuk ? ' > ' : ' < ')}. ${ex}`, style: 'chain' })
}

/* ---------- 1. ada ---------- */
const cozumle4: Gen = (rng, g, l) => {
  const b = hane(l)
  const ds = Array.from({ length: b }, (_, i) => (i === 0 ? randInt(rng, 1, 9) : rng() < 0.2 ? 0 : randInt(rng, 1, 9)))
  const n = Number(ds.join(''))
  const parca = ds.map((d, i) => d * 10 ** (b - 1 - i)).filter((x) => x > 0)
  if (parca.length < 3) return cozumle4(rng, g, l, [])
  if (rng() < 0.6) {
    const i = randInt(rng, 0, parca.length - 1)
    return inp(`${f(n)} = ${parca.map((p, j) => (j === i ? '□' : f(p))).join(' + ')}. Kutuya hangi sayı gelir?`, parca[i], `${f(n)} = ${parca.map(f).join(' + ')}`, img('puzzle'))
  }
  return inp(`${parca.map(f).join(' + ')} toplamı hangi sayıdır?`, n, `Basamak değerleri toplanır: ${f(n)}`, img('puzzle'))
}
const degerEsle: Gen = (rng, g, l) => {
  const ds = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6)
  return mt(`${f(Number(ds.join('')))} sayısındaki rakamları basamak değerleriyle eşleştir.`, 'Basamak değeri, rakamın bulunduğu basamağa göre aldığı değerdir.', ds.map((d, i): P => [`${d} rakamı`, f(d * 10 ** (5 - i))]), 4)(rng, g, l, [])
}
const yuvarlaSepet: Gen = (rng, _g, l) => {
  const c = randInt(rng, 11, 98) * 100
  const sec = (lo: number, bin: string) => shuffle(rng, aralik(lo, lo + 99)).slice(0, 5).map((n) => ({ label: f(n), bin }))
  return sort(rng, { prompt: 'Sayılar en yakın yüzlüğe yuvarlanınca hangisi olur? Sepetlere ayır.', explain: `${f(c - 50)} ile ${f(c + 49)} arasındaki sayılar ${f(c)}, ${f(c + 50)} ile ${f(c + 149)} arasındakiler ${f(c + 100)} olur.`, bins: [{ id: 'a', label: f(c), color: MAVI }, { id: 'b', label: f(c + 100), color: TURUNCU }], items: [...sec(c - 50, 'a'), ...sec(c + 50, 'b')], count: l === 1 ? 4 : l === 2 ? 6 : 8 })
}
const okunusSirala: Gen = (rng) => {
  const k = () => randInt(rng, 1, 9)
  const ns = [randInt(rng, 11, 99), k() * 100 + pick(rng, [0, k()]), k() * 1000 + pick(rng, [0, k() * 10]), k() * 10000 + pick(rng, [0, k() * 100]), k() * 100000 + pick(rng, [0, k() * 1000])]
  return siralaSoru(rng, ns.map((n): [string, number] => [sayiOku(n), n]), 'Okunuşu verilen sayıları', `Rakamla: ${[...ns].sort((x, y) => x - y).map(f).join(', ')}`)
}
const rakamlardanSayi: Gen = (rng, _g, l) => {
  const b = hane(l)
  const ds = shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, b)
  const buyuk = rng() < 0.5
  const asc = [...ds].sort((x, y) => x - y)
  const dizi = buyuk ? [...asc].reverse() : asc[0] === 0 ? [asc[1], 0, ...asc.slice(2)] : asc
  const ans = Number(dizi.join(''))
  return inp(`${ds.join(', ')} rakamlarını birer kez kullanarak yazılabilecek en ${buyuk ? 'büyük' : 'küçük'} ${b} basamaklı sayı kaçtır?`, ans, buyuk ? `Büyük rakamlar büyük basamaklara yazılır: ${f(ans)}` : `Küçük rakamlar büyük basamaklara yazılır; sayı 0 ile başlayamaz: ${f(ans)}`, img('detective'))
}
const oncekiSonraki: Gen = (rng, _g, l) => {
  const n = Math.floor(sayi(rng, l) / 100) * 100 + pick(rng, [99, 0, 9, 90, randInt(rng, 1, 98)])
  const k = pick(rng, l === 1 ? [1, 10, 100] : l === 2 ? [1, 100, 1000] : [1, 1000, 10000])
  const arti = n + k > 999999 ? false : rng() < 0.5
  const ans = arti ? n + k : n - k
  return numChoice(rng, { prompt: `${f(n)} sayısının ${f(k)} ${arti ? 'fazlası' : 'eksiği'} kaçtır?`, answer: ans, explain: `${f(n)} ${arti ? '+' : '−'} ${f(k)} = ${f(ans)}`, near: uniq([ans + k, ans - k, ans + 10 * k, ans - 10 * k, arti ? n - k : n + k], ans) })
}
const SAYI_TF2: TF[] = [
  ['“Otuz bin dört yüz” sayısı rakamla 30.400 diye yazılır.', true, '30 bin ve 400: 30.400.'],
  ['“Beş yüz iki bin on” sayısı rakamla 502.100 diye yazılır.', false, 'Doğrusu 502.010’dur: birler bölüğünde yalnız 10 vardır.'],
  ['60.000 + 4.000 + 20 toplamı 64.020 sayısıdır.', true, 'Yüzler ve birler basamağında 0 vardır.'],
  ['7.999 sayısından 1 sonra gelen sayı 8.000’dir.', true, '7.999 + 1 = 8.000.'],
  ['10.000 sayısından 1 önce gelen sayı 9.990’dır.', false, '10.000 − 1 = 9.999.'],
  ['458.210 sayısının binler bölüğündeki sayı 458’dir.', true, 'Soldaki üç basamak binler bölüğüdür.'],
  ['25.300 sayısı 25.030 sayısından küçüktür.', false, 'Yüzler basamağında 3 > 0 olduğundan 25.300 daha büyüktür.'],
  ['Bir sayının çözümlenmiş hâli, basamak değerlerinin toplamıdır.', true, 'Örneğin 3.405 = 3.000 + 400 + 5.'],
  ['6.449 en yakın yüzlüğe yuvarlanınca 6.500 olur.', false, 'Onlar basamağı 4 olduğu için 6.400 olur.'],
]
const sayiTf2 = tf(SAYI_TF2, 'numbers')

/* ---------- 2. ada ---------- */
const ucToplanan4: Gen = (rng, _g, l) => {
  const a = randInt(rng, 1000, 3500), b = randInt(rng, 100, 2500), c = randInt(rng, 100, l === 1 ? 900 : 3000)
  return inp(`${f(a)} + ${f(b)} + ${f(c)} = ?`, a + b + c, `${f(a)} + ${f(b)} = ${f(a + b)}; ${f(a + b)} + ${f(c)} = ${f(a + b + c)}`, { kind: 'equation', text: `${f(a)} + ${f(b)} + ${f(c)}` })
}
const ikiIslemTC: Gen = (rng) => {
  const t = randInt(rng, 0, 4)
  if (t === 0) { const a = randInt(rng, 800, 2500), b = randInt(rng, 800, 2500), h = a + b + randInt(rng, 200, 2000); return inp(`Kantin pazartesi ${f(a)}, salı ${f(b)} simit sattı. Haftalık hedef ${f(h)} simit. Hedefe kaç simit kaldı?`, h - a - b, `${f(a)} + ${f(b)} = ${f(a + b)}; ${f(h)} − ${f(a + b)} = ${f(h - a - b)}`, img('bread')) }
  if (t === 1) { const a = randInt(rng, 1200, 4000), b = randInt(rng, 150, 900); return inp(`Ali ${f(a)} adım attı. Ece ondan ${b} adım fazla attı. İkisi toplam kaç adım attı?`, 2 * a + b, `Ece: ${f(a)} + ${b} = ${f(a + b)}; toplam ${f(a)} + ${f(a + b)} = ${f(2 * a + b)}`, img('walking')) }
  if (t === 2) { const b = randInt(rng, 600, 1800), c = randInt(rng, 900, 2500), e = randInt(rng, 900, 2500); return inp(`Bir köyde ${f(b + c + e)} kişi yaşıyor: ${f(b)} çocuk, ${f(c)} kadın, gerisi erkek. Köyde kaç erkek var?`, e, `${f(b)} + ${f(c)} = ${f(b + c)}; ${f(b + c + e)} − ${f(b + c)} = ${f(e)}`, img('houses')) }
  if (t === 3) { const b = randInt(rng, 1200, 3500), c = randInt(rng, 1200, 3500), a = b + c + randInt(rng, 300, 2500); return inp(`Bir tır ${f(a)} kg yük taşıyabilir. Tıra ${f(b)} kg ve ${f(c)} kg’lık iki yük kondu. Kaç kg daha yük alabilir?`, a - b - c, `${f(b)} + ${f(c)} = ${f(b + c)}; ${f(a)} − ${f(b + c)} = ${f(a - b - c)} kg`, img('truck')) }
  const b = randInt(rng, 80, 150), c = randInt(rng, 20, 90), a = 2 * b + c + randInt(rng, 60, 400)
  return inp(`${a} sayfalık kitabın ilk hafta ${b} sayfasını, ikinci hafta ${b + c} sayfasını okuyan Defne’nin kaç sayfası kaldı?`, a - 2 * b - c, `${b} + ${b + c} = ${2 * b + c}; ${a} − ${2 * b + c} = ${a - 2 * b - c}`, img('book'))
}
const zihinCift = (rng: Rng, n: number): [string, number][] => {
  const out: [string, number][] = []
  for (const t of shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8]).slice(0, n))
    for (let k = 0; k < 60; k++) {
      const a = t * 1000 + randInt(rng, 100, 899), b = randInt(rng, 1, 9) * 100, top = rng() < 0.5
      const v = top ? a + b : a - b
      if (out.some((x) => x[1] === v)) continue
      out.push([`${f(a)} ${top ? '+' : '−'} ${b}`, v])
      break
    }
  return out
}
const islemEsle: Gen = (rng, g, l) => mt('İşlemi zihinden yap, sonucuyla eşleştir.', 'Yüzlük eklerken ya da çıkarırken yüzer sayarız.', zihinCift(rng, 6).map(([s, v]): P => [s, f(v)]), 4)(rng, g, l, [])
const sonucSirala: Gen = (rng) => {
  const c = zihinCift(rng, 4)
  return siralaSoru(rng, c, 'İşlemleri sonuçlarına göre', `Sonuçlar: ${c.map(([s, v]) => `${s} = ${f(v)}`).join('; ')}`)
}
const sonucSepet: Gen = (rng, _g, l) => {
  const items: { label: string; bin: string }[] = []
  const ekle = (label: string, bin: string) => { if (!items.some((x) => x.label === label)) items.push({ label, bin }) }
  while (items.filter((x) => x.bin === 'k').length < 5) {
    if (rng() < 0.5) { const a = randInt(rng, 1000, 3000), b = randInt(rng, 500, 4900 - a); ekle(`${f(a)} + ${f(b)}`, 'k') } else { const a = randInt(rng, 5400, 9000), b = randInt(rng, a - 4900, a - 500); ekle(`${f(a)} − ${f(b)}`, 'k') }
  }
  while (items.filter((x) => x.bin === 'b').length < 5) {
    if (rng() < 0.5) { const a = randInt(rng, 3000, 6000), b = randInt(rng, Math.max(500, 5100 - a), 9900 - a); ekle(`${f(a)} + ${f(b)}`, 'b') } else { const a = randInt(rng, 7000, 9900), b = randInt(rng, 200, a - 5100); ekle(`${f(a)} − ${f(b)}`, 'b') }
  }
  return sort(rng, { prompt: 'İşlemlerin sonucu 5.000’den küçük mü, büyük mü? Sepetlere ayır.', explain: 'Sayıları yuvarlayıp sonucu tahmin eder, sonra hesaplayıp kontrol ederiz.', bins: [{ id: 'k', label: '5.000’den küçük', color: MAVI }, { id: 'b', label: '5.000’den büyük', color: KIRMIZI }], items, count: l === 1 ? 4 : 6 })
}
const TC_TF2: TF[] = [
  ['Bir sayıya 0 eklenirse sayı değişmez.', true, '4.250 + 0 = 4.250.'],
  ['Bir sayıdan kendisi çıkarılırsa sonuç 0 olur.', true, '3.800 − 3.800 = 0.'],
  ['Çıkarma işleminde eksilen ile çıkanın yeri değişse de sonuç aynıdır.', false, 'Çıkarmada sayıların yeri değiştirilemez.'],
  ['2.999 + 1 işleminin sonucu 3.000’dir.', true, 'Birler, onlar ve yüzler basamağı elde ile değişir.'],
  ['5.000 − 1 işleminin sonucu 4.990’dır.', false, '5.000 − 1 = 4.999.'],
  ['Toplama işleminin doğruluğu, toplamdan bir toplanan çıkarılarak kontrol edilir.', true, 'Toplam − toplanan = diğer toplanan.'],
  ['1.250 + 750 işleminin sonucu 2.000’dir.', true, '1.250 + 750 = 2.000.'],
  ['Üç sayı toplanırken hangi ikisinin önce toplandığı sonucu değiştirir.', false, 'Toplananlar farklı gruplansa da toplam değişmez.'],
  ['4.000 − 1.500 işleminin sonucu 3.500’dür.', false, '4.000 − 1.500 = 2.500.'],
]
const tcTf2 = tf(TC_TF2, 'abacus')

/* ---------- 3. ada ---------- */
const kalanYorum: Gen = (rng, _g, l) => {
  const b = randInt(rng, 4, 9), q = randInt(rng, 6, l === 1 ? 11 : 60), k = randInt(rng, 1, b - 1)
  const n = b * q + k
  const ex = `${n} ÷ ${b} = ${q}, kalan ${k}.`
  const t = randInt(rng, 0, 3)
  if (t === 0) return inp(`${n} kişi teleferikle karşıya geçecek. Teleferik her seferde ${b} kişi alıyor. En az kaç sefer gerekir?`, q + 1, `${ex} Kalan ${k} kişi için 1 sefer daha: ${q + 1}`, img('mountain'))
  if (t === 1) return inp(`${n} TL’si olan Ada, tanesi ${b} TL olan defterlerden en çok kaç tane alabilir?`, q, `${ex} En çok ${q} defter alır.`, img('notebook'))
  if (t === 2) return inp(`${n} TL’si olan Ada, tanesi ${b} TL olan defterlerden alabildiği kadar aldı. Kaç TL’si arttı?`, k, `${ex} ${k} TL artar.`, img('coin'))
  return inp(`${n} çiçekle, her birinde ${b} çiçek olan demetler yapılıyor. Kaç tam demet yapılır?`, q, `${ex} ${q} demet olur, ${k} çiçek artar.`, img('tulip'))
}
const eksikCarpan: Gen = (rng, _g, l) => {
  const b = randInt(rng, 2, 9), a = l === 1 ? randInt(rng, 3, 12) : l === 2 ? randInt(rng, 12, 60) : randInt(rng, 25, 110)
  const t = randInt(rng, 0, 2)
  const es = [`□ × ${b} = ${a * b}`, `${a * b} ÷ □ = ${a}`, `□ ÷ ${b} = ${a}`][t]
  return inp(`${es}. Kutuya hangi sayı gelir?`, [a, b, a * b][t], [`Çarpım bir çarpana bölünür: ${a * b} ÷ ${b} = ${a}`, `Bölünen bölüme bölünür: ${a * b} ÷ ${a} = ${b}`, `Bölünen = bölen × bölüm: ${b} × ${a} = ${a * b}`][t], { kind: 'equation', text: es })
}
const esitlik4: Gen = (rng, _g, l) => {
  const t = randInt(rng, 0, 2)
  if (t === 0) { const a = randInt(rng, 3, l === 1 ? 9 : 25), b = randInt(rng, 2, 9), c = randInt(rng, 1, a * b - 1); const es = `${a} × ${b} = ${c} + □`; return inp(`${es}. Kutuya hangi sayı gelir?`, a * b - c, `${a} × ${b} = ${a * b}; ${a * b} − ${c} = ${a * b - c}`, { kind: 'equation', text: es }) }
  if (t === 1) { const b = randInt(rng, 2, 9), q = randInt(rng, 4, l === 1 ? 11 : 80), c = randInt(rng, 5, 60); const es = `${b * q} ÷ ${b} = □ − ${c}`; return inp(`${es}. Kutuya hangi sayı gelir?`, q + c, `${b * q} ÷ ${b} = ${q}; ${q} + ${c} = ${q + c}`, { kind: 'equation', text: es }) }
  const a = randInt(rng, 3, 12), b = pick(rng, [4, 6, 8]), esit = rng() < 0.5
  const sag = `${2 * a} × ${esit ? b / 2 : b / 2 + 1}`
  return choice(rng, { prompt: `${a} × ${b} □ ${sag}. Kutuya hangi işaret gelir?`, visual: { kind: 'equation', text: `${a} × ${b} □ ${sag}` }, correct: esit ? '=' : '≠', wrong: ['=', '≠'], explain: `${a} × ${b} = ${a * b}; ${sag} = ${2 * a * (esit ? b / 2 : b / 2 + 1)}. ${esit ? 'İki yan eşittir.' : 'İki yan eşit değildir.'}`, max: 2, layout: 'tiles' })
}
const carpimEsle: Gen = (rng, g, l) => {
  const ps: P[] = []
  const gor = new Set<number>()
  for (const [a, b] of shuffle(rng, aralik(2, 9).flatMap((x) => aralik(2, 9).map((y): [number, number] => [x, y])))) {
    if (gor.has(a * b)) continue
    gor.add(a * b)
    ps.push([`${a * 10} × ${b}`, f(a * b * 10)])
    if (ps.length >= 6) break
  }
  return mt('Çarpma işlemini sonucuyla eşleştir.', 'Onluğu çarparken önce rakamları çarpar, sonra sağına bir sıfır yazarız: 30 × 7 = 210.', ps, 4)(rng, g, l, [])
}
const kalanSepet: Gen = (rng, _g, l) => {
  const b = randInt(rng, 3, 9)
  const qs = shuffle(rng, aralik(11, l === 1 ? 30 : Math.floor(999 / b) - 1)).slice(0, 10)
  const items = qs.map((q, i) => (i < 5 ? { label: `${b * q} ÷ ${b}`, bin: 'yok' } : { label: `${b * q + randInt(rng, 1, b - 1)} ÷ ${b}`, bin: 'var' }))
  return sort(rng, { prompt: 'Bölme işlemleri kalanlı mı, kalansız mı? Sepetlere ayır.', explain: `${b} ile tam bölünen sayılarda kalan 0’dır; diğerlerinde ${b}’den küçük bir kalan olur.`, bins: [{ id: 'yok', label: 'Kalansız', color: YESIL }, { id: 'var', label: 'Kalanlı', color: TURUNCU }], items, count: l === 1 ? 4 : 6 })
}
const carpimSirala: Gen = (rng) => {
  const m = new Map<number, string>()
  while (m.size < 4) { const n = randInt(rng, 2, 99), k = pick(rng, [10, 100, 1000]); m.set(n * k, `${n} × ${f(k)}`) }
  const c = [...m].map(([v, s]): [string, number] => [s, v])
  return siralaSoru(rng, c, 'Çarpma işlemlerini sonuçlarına göre', `Sonuçlar: ${c.map(([s, v]) => `${s} = ${f(v)}`).join('; ')}`)
}
const CB_TF: TF[] = [
  ['Bir sayının 1 ile çarpımı kendisine eşittir.', true, '348 × 1 = 348.'],
  ['Bir sayının 0 ile çarpımı kendisine eşittir.', false, 'Her sayının 0 ile çarpımı 0’dır.'],
  ['Bölme işleminde kalan, bölene eşit olabilir.', false, 'Kalan her zaman bölenden küçüktür.'],
  ['60 × 100 işleminin sonucu 6.000’dir.', true, '60’ın sağına iki sıfır yazılır.'],
  ['8.000 ÷ 100 işleminin sonucu 8’dir.', false, 'İki sıfır silinir: 8.000 ÷ 100 = 80.'],
  ['Bir sayı kendisine bölünürse bölüm 1 olur.', true, '75 ÷ 75 = 1.'],
  ['Çarpma, aynı sayının tekrarlı toplamının kısa yoludur.', true, '4 × 25 = 25 + 25 + 25 + 25.'],
  ['45 ÷ 6 işleminde kalan 3’tür.', true, '6 × 7 = 42; 45 − 42 = 3.'],
  ['Bir sayıyı 4’e bölmek, iki kez yarısını almaktır.', true, '80’in yarısı 40, onun yarısı 20: 80 ÷ 4 = 20.'],
]
const cbTf = tf(CB_TF, 'star')

/* ---------- 4. ada ---------- */
const PAYDA_OKU = ['', 'Birde', 'İkide', 'Üçte', 'Dörtte', 'Beşte', 'Altıda', 'Yedide', 'Sekizde', 'Dokuzda', 'Onda']
const SAY_OKU = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on']
const kesirOku = (n: number, d: number) => `${PAYDA_OKU[d]} ${SAY_OKU[n]}`
const kesirModel: Gen = (rng) => {
  const d = randInt(rng, 3, 10), n = randInt(rng, 1, d - 1)
  const vis: Visual = { kind: 'fraction', n, d, shape: d <= 8 && rng() < 0.5 ? 'pie' : 'bar' }
  const t = randInt(rng, 0, 2)
  if (t === 0) return choice(rng, { prompt: 'Boyalı kısmı gösteren kesir hangisi?', visual: vis, correct: `${n}/${d}`, wrong: [`${d}/${n}`, `${d - n}/${d}`, `${n}/${d + 1}`, `${n + 1}/${d + 1}`], explain: `${d} eş parçanın ${n} tanesi boyalı: ${n}/${d}`, max: 3 })
  if (t === 1) return inp('Boyanmayan kısmı gösteren kesrin payı kaçtır?', d - n, `${d} parçanın ${n} tanesi boyalı; ${d} − ${n} = ${d - n} parça boyanmamış: ${d - n}/${d}`, vis)
  return choice(rng, { prompt: `${n}/${d} kesri nasıl okunur?`, visual: vis, correct: kesirOku(n, d), wrong: [kesirOku(d, n), kesirOku(d - n, d), kesirOku(n, d === 10 ? 9 : d + 1)], explain: `Önce payda, sonra pay okunur: ${kesirOku(n, d).toLocaleLowerCase('tr-TR')}.`, max: 3 })
}
const KESIR_OKU_P: P[] = [
  ['3/4', 'Dörtte üç'], ['2/5', 'Beşte iki'], ['7/8', 'Sekizde yedi'], ['9/4', 'Dörtte dokuz'], ['1/6', 'Altıda bir'], ['5/10', 'Onda beş'],
  ['2 tam 1/3', 'İki tam üçte bir'], ['1 tam 3/5', 'Bir tam beşte üç'], ['4/9', 'Dokuzda dört'],
]
const kesirOkuEsle = mt('Kesri okunuşuyla eşleştir.', 'Önce paydayı, sonra payı okuruz; tam sayılı kesirde önce tam kısım okunur.', KESIR_OKU_P, 4)
const kesirSirala: Gen = (rng, _g, l) => {
  if (l > 1 && rng() < 0.4) {
    const ds = shuffle(rng, aralik(2, 12)).slice(0, 4)
    return siralaSoru(rng, ds.map((d): [string, number] => [`1/${d}`, 1000 - d]), 'Birim kesirleri', 'Birim kesirlerde paydası küçük olan kesir daha büyüktür.')
  }
  const d = randInt(rng, 6, 12)
  const ns = shuffle(rng, aralik(1, l === 3 ? 2 * d - 1 : d - 1)).slice(0, 4)
  return siralaSoru(rng, ns.map((n): [string, number] => [`${n}/${d}`, n]), 'Kesirleri', 'Paydalar eşitse payı büyük olan kesir daha büyüktür.')
}
const kesirProblem: Gen = (rng) => {
  const d = pick(rng, [4, 6, 8, 10, 12]), a = randInt(rng, 1, d - 2), b = randInt(rng, 1, d - 1 - a)
  const ne = pick(rng, ['pizza', 'pasta', 'börek', 'kek'])
  const t = randInt(rng, 0, 2)
  if (t === 0) return choice(rng, { prompt: `Bir ${ne} ${d} eş dilime ayrıldı. Ece ${a}, Can ${b} dilim yedi. Yenen kısım hangi kesirle gösterilir?`, correct: `${a + b}/${d}`, wrong: [`${a + b}/${2 * d}`, `${d - a - b}/${d}`, `${a}/${d}`, `${b}/${d}`], explain: `${a}/${d} + ${b}/${d} = ${a + b}/${d}`, max: 3 })
  if (t === 1) return choice(rng, { prompt: `Bir ${ne} ${d} eş dilime ayrıldı. Ece ${a}, Can ${b} dilim yedi. Geriye kalan kısım hangi kesirle gösterilir?`, correct: `${d - a - b}/${d}`, wrong: [`${a + b}/${d}`, `${d - a}/${d}`, `${d - b}/${d}`, `${d - a - b}/${2 * d}`], explain: `Yenen ${a + b}/${d}; kalan ${d}/${d} − ${a + b}/${d} = ${d - a - b}/${d}`, max: 3 })
  return inp(`Deponun ${a + b}/${d} kadarı su doluydu. Deponun ${b}/${d} kadarı kullanıldı. Depoda □/${d} kadar su kaldı. Kutuya ne gelir?`, a, `${a + b}/${d} − ${b}/${d} = ${a}/${d}`, img('droplet'))
}
const DENK_SORT: Parameters<typeof srt>[3] = [
  { label: '2/4', bin: 'denk' }, { label: '3/6', bin: 'denk' }, { label: '4/8', bin: 'denk' }, { label: '5/10', bin: 'denk' }, { label: '6/12', bin: 'denk' },
  { label: '2/3', bin: 'degil' }, { label: '3/5', bin: 'degil' }, { label: '4/6', bin: 'degil' }, { label: '1/4', bin: 'degil' }, { label: '5/8', bin: 'degil' }, { label: '3/4', bin: 'degil' },
]
const denkSrt = srt('Kesirler 1/2 kesrine denk mi? Sepetlere ayır.', 'Payı, paydasının yarısı olan kesirler 1/2’ye denktir: 2/4, 3/6, 4/8…', [{ id: 'denk', label: '1/2’ye denk', color: YESIL }, { id: 'degil', label: 'Denk değil', color: KIRMIZI }], DENK_SORT)
const KESIR_TF2: TF[] = [
  ['3/8 + 2/8 işleminin sonucu 5/8’dir.', true, 'Paylar toplanır, payda aynı kalır.'],
  ['7/9 − 4/9 işleminin sonucu 3/0’dır.', false, 'Payda değişmez: 7/9 − 4/9 = 3/9.'],
  ['20’nin 1/4 kadarı 5’tir.', true, '20 ÷ 4 = 5.'],
  ['12’nin 2/3 kadarı 6’dır.', false, '12 ÷ 3 = 4; 2 × 4 = 8.'],
  ['7/4 kesri 1 bütünden büyüktür.', true, 'Payı paydasından büyük olan kesir 1’den büyüktür.'],
  ['2 tam 1/2 kesri, 2 bütün ve bir yarım demektir.', true, 'Tam sayılı kesirde tam kısım bütünleri gösterir.'],
  ['3/5 ile 6/10 denk kesirlerdir.', true, 'Pay ve payda 2 ile çarpılmıştır.'],
  ['4/7 kesri 6/7 kesrinden büyüktür.', false, 'Paydalar eşit; 4 < 6 olduğundan 4/7 daha küçüktür.'],
  ['Bir bütün 6 eş parçaya bölünürse her parça 1/6’dır.', true, 'Eş parçalardan her biri birim kesirdir.'],
]
const kesirTf2 = tf(KESIR_TF2, 'cake')

/* ---------- 5. ada ---------- */
const zamanTers: Gen = (rng, _g, l) => {
  const k = randInt(rng, 1, l + 3)
  const t = randInt(rng, 0, 3)
  if (t === 0) { const g = randInt(rng, 1, 6); return inp(`${k * 7 + g} gün = □ hafta ${g} gün. Kutuya hangi sayı gelir?`, k, `${k} × 7 = ${k * 7}; ${k * 7 + g} gün = ${k} hafta ${g} gün`, img('calendar'), 'hafta') }
  if (t === 1) { const a = randInt(rng, 1, 11); return inp(`${k * 12 + a} ay = □ yıl ${a} ay. Kutuya hangi sayı gelir?`, k, `${k} × 12 = ${k * 12}; ${k * 12 + a} ay = ${k} yıl ${a} ay`, img('calendar'), 'yıl') }
  if (t === 2) { const s = randInt(rng, 1, 59); return inp(`${k * 60 + s} saniye = ${k} dakika □ saniye. Kutuya hangi sayı gelir?`, s, `${k} dakika = ${k * 60} saniye; ${k * 60 + s} − ${k * 60} = ${s}`, img('stopwatch'), 'saniye') }
  const h = randInt(rng, 1, 23)
  return inp(`${k * 24 + h} saat = ${k} gün □ saat. Kutuya hangi sayı gelir?`, h, `${k} gün = ${k * 24} saat; ${k * 24 + h} − ${k * 24} = ${h}`, img('sun'), 'saat')
}
const ZAMAN_P: P[] = [
  ['1 dakika', '60 saniye', 'stopwatch'], ['1 saat', '60 dakika', 'clock'], ['1 gün', '24 saat', 'sun'], ['1 hafta', '7 gün', 'calendar'], ['1 yıl', '12 ay'],
  ['Yarım saat', '30 dakika'], ['Çeyrek saat', '15 dakika'], ['2 gün', '48 saat'], ['3 hafta', '21 gün'],
]
const zamanEsle = mt('Eşit süreleri eşleştir.', '1 saat = 60 dakika, 1 dakika = 60 saniye, 1 gün = 24 saat, 1 hafta = 7 gün, 1 yıl = 12 ay.', ZAMAN_P, 4)
const ZAMAN_O: O[] = [
  { q: 'Süreleri kısadan uzuna doğru sırala.', s: ['1 saniye', '1 dakika', '1 saat', '1 gün', '1 hafta'], ex: '60 saniye 1 dakika, 60 dakika 1 saat, 24 saat 1 gün, 7 gün 1 hafta eder.' },
  { q: 'Zaman ölçü birimlerini büyükten küçüğe doğru sırala.', s: ['Yıl', 'Ay', 'Hafta', 'Gün', 'Saat'], ex: '1 yıl 12 ay; 1 ay yaklaşık 4 hafta; 1 hafta 7 gün; 1 gün 24 saattir.' },
  { q: 'Bu süreleri en kısadan en uzuna doğru sırala.', s: ['45 saniye', '2 dakika', '90 dakika', '2 saat', '1 gün'], ex: '2 dakika = 120 saniye; 2 saat = 120 dakika; 1 gün = 24 saat.' },
  { q: 'Saatleri sabahtan geceye doğru sırala.', s: ['06.30', '09.15', '12.00', '15.45', '21.10'], ex: 'Önce saate, saatler eşitse dakikaya bakarız.' },
  { q: 'Ayları yılın başından sonuna doğru sırala.', s: ['Ocak', 'Mart', 'Haziran', 'Eylül', 'Aralık'], ex: 'Ocak 1., mart 3., haziran 6., eylül 9., aralık 12. aydır.' },
  { q: 'Süreleri uzundan kısaya doğru sırala.', s: ['1 yıl', '6 ay', '10 hafta', '30 gün', '100 saat'], ex: '6 ay yaklaşık 26 hafta; 10 hafta 70 gün; 30 gün 720 saattir.' },
]
const zamanOrd = ord(ZAMAN_O)
const tabloOku: Gen = (rng) => {
  const [a1, b1, a2, b2] = [0, 0, 0, 0].map(() => randInt(rng, 9, 19))
  const tablo = `Tablo: 4/A’da ${a1} kız, ${b1} erkek; 4/B’de ${a2} kız, ${b2} erkek öğrenci var.`
  const t = randInt(rng, 0, 3)
  const kiz = a1 + a2, erkek = b1 + b2
  if (t === 0) return inp(`${tablo} İki sınıfta toplam kaç kız öğrenci var?`, kiz, `${a1} + ${a2} = ${kiz}`, img('chart'))
  if (t === 1) return inp(`${tablo} İki sınıfta toplam kaç öğrenci var?`, kiz + erkek, `${a1} + ${b1} + ${a2} + ${b2} = ${kiz + erkek}`, img('chart'))
  if (t === 2) return inp(`${tablo} Toplam kız ve erkek öğrenci sayıları arasındaki fark kaçtır?`, Math.abs(kiz - erkek), `Kız ${kiz}, erkek ${erkek}; ${Math.max(kiz, erkek)} − ${Math.min(kiz, erkek)} = ${Math.abs(kiz - erkek)}`, img('chart'))
  const sa = a1 + b1, sb = a2 + b2
  return choice(rng, { prompt: `${tablo} Hangi sınıf daha kalabalıktır?`, visual: img('chart'), correct: sa > sb ? '4/A' : sb > sa ? '4/B' : 'İkisi eşit', wrong: ['4/A', '4/B', 'İkisi eşit'], explain: `4/A: ${a1} + ${b1} = ${sa}; 4/B: ${a2} + ${b2} = ${sb}`, max: 3 })
}
const VERI_SORT: Parameters<typeof srt>[3] = [
  { label: 'En sevilen renk', bin: 'kat' }, { label: 'Göz rengi', bin: 'kat' }, { label: 'Tutulan takım', bin: 'kat' }, { label: 'En sevilen meyve', bin: 'kat' }, { label: 'Okula geliş yolu', bin: 'kat' }, { label: 'Seçilen kulüp', bin: 'kat' },
  { label: 'Kardeş sayısı', bin: 'nic' }, { label: 'Okunan kitap sayısı', bin: 'nic' }, { label: 'Atılan basket sayısı', bin: 'nic' }, { label: 'Evdeki oda sayısı', bin: 'nic' }, { label: 'Günde içilen bardak su', bin: 'nic' }, { label: 'Ayakkabı numarası', bin: 'nic' },
]
const veriSrt = srt('Veri bir kategori mi, sayma ile bulunan bir sayı mı? Sepetlere ayır.', 'Renk, takım, meyve gibi adlar kategorik veridir; kaç tane olduğunu sayarak bulduklarımız sayısal (nicel) veridir.', [{ id: 'kat', label: 'Kategori', img: 'palette', color: MAVI }, { id: 'nic', label: 'Sayı', img: 'numbers', color: TURUNCU }], VERI_SORT)
const zamanProblem: Gen = (rng, _g, l) => {
  const t = randInt(rng, 0, 4)
  if (t === 0) { const m = randInt(rng, 3, 9) * 5, g = randInt(rng, 3, l === 1 ? 7 : 14); return inp(`Her gün ${m} dakika kitap okuyan Zeynep ${g} günde toplam kaç dakika kitap okur?`, m * g, `${g} × ${m} = ${m * g} dakika`, img('openbook'), 'dakika') }
  if (t === 1) { const y1 = randInt(rng, 2012, 2018), yas = randInt(rng, 6, 25); return inp(`${y1} yılında doğan Kerem ${y1 + yas} yılında kaç yaşına girer?`, yas, `${y1 + yas} − ${y1} = ${yas}`, img('cake')) }
  if (t === 2) { const bas = randInt(rng, 8, 20) * 60 + randInt(rng, 0, 11) * 5, e = randInt(rng, 3, 9) * 5; return choice(rng, { prompt: `Tren ${saatYaz(bas)} saatinde kalkıyor. İstasyona ${e} dakika erken gelen yolcu saat kaçta gelmiştir?`, visual: img('train'), correct: saatYaz(bas - e), wrong: [bas + e, bas - e - 10, bas - e + 10, bas - e - 60].map(saatYaz), explain: `${saatYaz(bas)} saatinden ${e} dakika geri sayarız: ${saatYaz(bas - e)}`, max: 3 }) }
  if (t === 3) { const d = pick(rng, [20, 25, 30, 35, 40, 45]), ara = pick(rng, [10, 15]); return inp(`Bir maç ${d} dakikalık iki devreden ve ${ara} dakikalık aradan oluşur. Maç toplam kaç dakika sürer?`, 2 * d + ara, `${d} + ${d} + ${ara} = ${2 * d + ara} dakika`, img('ball'), 'dakika') }
  const h = randInt(rng, 4, 12), g = randInt(rng, 2, 5)
  return inp(`${h} hafta süren bir kursta haftada ${g} gün ders var. Kursta toplam kaç gün ders yapılır?`, h * g, `${h} × ${g} = ${h * g} gün`, img('calendar'), 'gün')
}
const VERI_TF2: TF[] = [
  ['Sütun grafiğinde en kısa sütun en az olanı gösterir.', true, 'Sütun ne kadar kısaysa sayı o kadar küçüktür.'],
  ['Çetele tablosunda her çizgi beş veriyi gösterir.', false, 'Her çizgi bir veridir; beş çizgi bir demet yapar.'],
  ['Tablodaki sayıların toplamı, veri toplanan kişi sayısını verebilir.', true, 'Herkes bir cevap verdiyse toplam kişi sayısına eşittir.'],
  ['Grafikteki sütunların adları yazılmasa da grafik anlaşılır.', false, 'Sütunların neyi gösterdiği yazılmalıdır.'],
  ['İki sınıfın verilerini aynı tabloda karşılaştırabiliriz.', true, 'Tabloda her sınıf için ayrı satır ya da sütun açılır.'],
  ['Veri toplamadan önce bir araştırma sorusu belirleriz.', true, 'Önce soru, sonra plan ve veri toplama gelir.'],
  ['75 dakika 1 saat 15 dakikadır.', true, '75 − 60 = 15.'],
  ['3 yıl 30 aydır.', false, '3 × 12 = 36 aydır.'],
  ['120 saniye 2 dakikadır.', true, '120 ÷ 60 = 2.'],
]
const veriTf2 = tf(VERI_TF2, 'chart')

/* ---------- 6. ada ---------- */
const ACI_SORT: Parameters<typeof srt>[3] = [
  { label: '25°', bin: 'dar' }, { label: '40°', bin: 'dar' }, { label: '60°', bin: 'dar' }, { label: '75°', bin: 'dar' }, { label: '89°', bin: 'dar' },
  { label: '90°', bin: 'dik' }, { label: 'Kare köşesi', bin: 'dik' }, { label: 'Saat 3.00', img: 'clock', bin: 'dik' }, { label: 'Saat 9.00', img: 'clock', bin: 'dik' }, { label: 'Kitap köşesi', img: 'book', bin: 'dik' },
  { label: '95°', bin: 'genis' }, { label: '110°', bin: 'genis' }, { label: '135°', bin: 'genis' }, { label: '150°', bin: 'genis' }, { label: 'Saat 5.00', img: 'clock', bin: 'genis' },
]
const aciSrt = srt('Açıları çeşitlerine göre sepetlere ayır.', 'Dik açı 90°’dir; 90°’den küçük açılar dar, büyük açılar geniş açıdır.', [{ id: 'dar', label: 'Dar açı', color: YESIL }, { id: 'dik', label: 'Dik açı', color: MAVI }, { id: 'genis', label: 'Geniş açı', color: KIRMIZI }], ACI_SORT)
const SEKIL_P: P[] = [
  ['Eşkenar üçgen', 'Üç kenarı da eşit'], ['İkizkenar üçgen', 'Yalnız iki kenarı eşit'], ['Çeşitkenar üçgen', 'Bütün kenarları farklı'], ['Kare', 'Dört kenarı eşit, açıları dik'],
  ['Dikdörtgen', 'Yalnız karşılıklı kenarları eşit'], ['Küp', '6 eş kare yüzü var'], ['Dik açı', 'Tam 90 derece'], ['Dar açı', '90 dereceden küçük'], ['Geniş açı', '90 dereceden büyük'],
]
const sekilEsle = mt('Şekli ya da açıyı özelliğiyle eşleştir.', 'Üçgenler kenarlarına, açılar dik açıya göre adlandırılır.', SEKIL_P, 4)
const uzunlukSirala: Gen = (rng) => {
  const mm = randInt(rng, 11, 95), c1 = randInt(rng, 10, 99), c2 = randInt(rng, 101, 950), m1 = randInt(rng, 10, 99), m2 = randInt(rng, 101, 999), km = randInt(rng, 1, 9)
  return siralaSoru(rng, [[`${mm} mm`, mm], [`${c1} cm`, c1 * 10], [`${c2} cm`, c2 * 10], [`${m1} m`, m1 * 1000], [`${m2} m`, m2 * 1000], [`${km} km`, km * 1000000]], 'Uzunlukları', '1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m; aynı birime çevirip karşılaştırırız.')
}
const uzunlukProblem: Gen = (rng) => {
  const t = randInt(rng, 0, 3)
  if (t === 0) { const m = randInt(rng, 2, 9), c = randInt(rng, 3, 39) * 5; return inp(`${m} m uzunluğundaki kurdeleden ${c} cm kesildi. Geriye kaç santimetre kurdele kaldı?`, m * 100 - c, `${m} m = ${m * 100} cm; ${m * 100} − ${c} = ${m * 100 - c} cm`, img('scissors'), 'cm') }
  if (t === 1) { const n = 2 * randInt(rng, 10, 80); return inp(`Bir adımı 50 cm olan Efe ${n} adımda kaç metre yol yürür?`, n / 2, `${n} × 50 = ${f(n * 50)} cm = ${n / 2} m`, img('walking'), 'm') }
  if (t === 2) { const a = randInt(rng, 3, 9) * 100 + pick(rng, [0, 50]), g = randInt(rng, 2, 5); return inp(`Ev ile okul arası ${a} m’dir. Her gün gidip dönen Su ${g} günde toplam kaç metre yürür?`, 2 * a * g, `Bir günde 2 × ${a} = ${f(2 * a)} m; ${g} günde ${g} × ${f(2 * a)} = ${f(2 * a * g)} m`, img('school'), 'm') }
  const k = randInt(rng, 2, 9), m = randInt(rng, 3, k * 20 - 2) * 50
  return inp(`${k} km’lik yolun ${f(m)} metresini yürüyen Bora’nın kaç metre yolu kaldı?`, k * 1000 - m, `${k} km = ${f(k * 1000)} m; ${f(k * 1000)} − ${f(m)} = ${f(k * 1000 - m)} m`, img('map'), 'm')
}
const SIM_SAY: { ad: string; s: 'kare' | 'dikdortgen' | 'ucgen' | 'daire'; c: string }[] = [{ ad: 'Kare', s: 'kare', c: '4' }, { ad: 'Dikdörtgen', s: 'dikdortgen', c: '2' }, { ad: 'Eşkenar üçgen', s: 'ucgen', c: '3' }, { ad: 'Daire', s: 'daire', c: 'Sonsuz' }]
const simetriSay: Gen = (rng) => {
  if (rng() < 0.5) {
    const it = pick(rng, SIM_SAY)
    return choice(rng, { prompt: `${it.ad} şeklinin kaç simetri doğrusu vardır?`, visual: { kind: 'shape', shape: it.s, color: '#ff7aa8' }, correct: it.c, wrong: ['1', '2', '3', '4', 'Sonsuz'], explain: 'Karenin 4, dikdörtgenin 2, eşkenar üçgenin 3 simetri doğrusu vardır; dairenin simetri doğrusu sonsuzdur.', max: 3, layout: 'tiles' })
  }
  const n = randInt(rng, 2, 12)
  return rng() < 0.5
    ? inp(`Bir nokta simetri doğrusuna ${n} birim uzaklıkta. Bu nokta ile simetriği arasındaki uzaklık kaç birimdir?`, 2 * n, `Simetriği de doğruya ${n} birim uzaklıktadır: ${n} + ${n} = ${2 * n}`, img('butterfly'))
    : inp(`Bir nokta ile simetriği arasındaki uzaklık ${2 * n} birim. Nokta simetri doğrusuna kaç birim uzaklıktadır?`, n, `Simetri doğrusu tam ortadadır: ${2 * n} ÷ 2 = ${n}`, img('butterfly'))
}
const kupSay: Gen = (rng, _g, l) => {
  const n = randInt(rng, 2, 3 + l * 4)
  const t = randInt(rng, 0, 2)
  if (t === 0) return inp(`${n} tane küpün açınımını çizmek için toplam kaç kare gerekir?`, 6 * n, `Bir küpün açınımında 6 kare vardır: ${n} × 6 = ${6 * n}`, { kind: 'solid', solid: 'kup' })
  if (t === 1) return inp(`${n} tane küpün toplam kaç köşesi vardır?`, 8 * n, `Bir küpün 8 köşesi vardır: ${n} × 8 = ${8 * n}`, { kind: 'solid', solid: 'kup' })
  return inp(`Bir küp açınımındaki karelerin her birinin çevresi ${4 * n} cm’dir. Karenin bir kenarı kaç cm’dir?`, n, `Karenin 4 kenarı eşittir: ${4 * n} ÷ 4 = ${n} cm`, { kind: 'solid', solid: 'kup' }, 'cm')
}
const GEO_TF2: TF[] = [
  ['Eşkenar üçgenin üç kenarı da eşit uzunluktadır.', true, 'Adı da buradan gelir: eş kenarlı.'],
  ['İkizkenar üçgenin bütün kenarları farklı uzunluktadır.', false, 'İkizkenar üçgenin iki kenarı eşittir.'],
  ['Geniş açı, dik açıdan büyüktür.', true, 'Geniş açılar 90°’den büyüktür.'],
  ['Dar açı, dik açıdan büyüktür.', false, 'Dar açılar 90°’den küçüktür.'],
  ['Karenin bütün açıları dik açıdır.', true, 'Karenin dört köşesi de 90°’dir.'],
  ['Dikdörtgenin dört kenarı da her zaman eşittir.', false, 'Yalnız karşılıklı kenarları eşittir.'],
  ['Küpün 8 köşesi ve 12 ayrıtı vardır.', true, 'Küp: 6 yüz, 8 köşe, 12 ayrıt.'],
  ['Küpün açınımında 4 kare bulunur.', false, 'Küpün 6 yüzü olduğu için açınımında 6 kare vardır.'],
  ['Bir üçgende üç açı vardır.', true, 'Üçgenin 3 kenarı, 3 köşesi ve 3 açısı vardır.'],
]
const geoTf2 = tf(GEO_TF2, 'puzzle')

/* ---------- 7. ada ---------- */
const cevreProblem: Gen = (rng, _g, l) => {
  const a = randInt(rng, 4, 8 + l * 6)
  const t = randInt(rng, 0, 3)
  if (t === 0) { const b = a + randInt(rng, 3, 20), k = randInt(rng, 2, 4); return inp(`Kenarları ${b} m ve ${a} m olan dikdörtgen bahçenin etrafına ${k} sıra tel çekilecek. Kaç metre tel gerekir?`, 2 * (a + b) * k, `Çevre 2 × (${b} + ${a}) = ${2 * (a + b)} m; ${k} × ${2 * (a + b)} = ${2 * (a + b) * k} m`, img('housegarden'), 'm') }
  if (t === 1) { const tur = randInt(rng, 2, 5), k = a * 5; return inp(`Bir kenarı ${k} m olan kare parkın çevresinde ${tur} tur koşan Mert kaç metre koşar?`, 4 * k * tur, `Çevre 4 × ${k} = ${4 * k} m; ${tur} × ${4 * k} = ${f(4 * k * tur)} m`, img('running'), 'm') }
  if (t === 2) return inp(`Çevresi ${3 * a} cm olan eşkenar üçgenin bir kenarı kaç santimetredir?`, a, `Üç kenar eşittir: ${3 * a} ÷ 3 = ${a} cm`, { kind: 'shape', shape: 'ucgen', color: '#ffb020' }, 'cm')
  return inp(`Bir kenarı ${3 * a} cm olan karenin çevresi kadar telle eşkenar üçgen yapılıyor. Üçgenin bir kenarı kaç cm’dir?`, 4 * a, `Karenin çevresi 4 × ${3 * a} = ${12 * a} cm; ${12 * a} ÷ 3 = ${4 * a} cm`, { kind: 'shape', shape: 'kare', color: '#5aa8ff' }, 'cm')
}
const alanSekil: Gen = (rng, _g, l) => {
  const a = randInt(rng, 3, 5 + l * 2), b = randInt(rng, 2, 4 + l * 2), c = randInt(rng, 2, 6), d = randInt(rng, 2, 7)
  const t = randInt(rng, 0, 2)
  if (t === 0) { const s = randInt(rng, 1, a * b - 1); return inp(`${a} sıra, her sırada ${b} birim kare olan dikdörtgenden ${s} birim kare çıkarıldı. Kalan şeklin alanı kaç birim karedir?`, a * b - s, `${a} × ${b} = ${a * b}; ${a * b} − ${s} = ${a * b - s} birim kare`, img('checkered')) }
  if (t === 1) return inp(`Alanları ${a * b} ve ${c * d} birim kare olan iki dikdörtgen üst üste gelmeden birleştirildi. Yeni şeklin alanı kaç birim karedir?`, a * b + c * d, `${a * b} + ${c * d} = ${a * b + c * d} birim kare`, img('checkered'))
  const A = a * b, B = c * d
  return choice(rng, { prompt: `A dikdörtgeni ${a} sıra ${b} sütun, B dikdörtgeni ${c} sıra ${d} sütun birim kareden oluşuyor. Hangisinin alanı büyüktür?`, visual: img('checkered'), correct: A > B ? 'A dikdörtgeni' : B > A ? 'B dikdörtgeni' : 'Alanları eşit', wrong: ['A dikdörtgeni', 'B dikdörtgeni', 'Alanları eşit'], explain: `A: ${a} × ${b} = ${A}; B: ${c} × ${d} = ${B} birim kare`, max: 3 })
}
const BIRIM_P: P[] = [
  ['3 kg', '3.000 g'], ['Yarım kilogram', '500 g'], ['Çeyrek kilogram', '250 g'], ['5 ton', '5.000 kg'], ['1 kg 500 g', '1.500 g'],
  ['2 L', '2.000 mL'], ['Yarım litre', '500 mL'], ['Çeyrek litre', '250 mL'], ['1 L 200 mL', '1.200 mL'],
]
const birimEsle = mt('Eşit ölçüleri eşleştir.', '1 kg = 1000 g, 1 ton = 1000 kg, 1 L = 1000 mL.', BIRIM_P, 4)
const kutleSirala: Gen = (rng) => {
  const g1 = randInt(rng, 10, 90) * 10, k1 = randInt(rng, 1, 9), g2 = randInt(rng, 10, 95) * 1000, k2 = randInt(rng, 100, 900), t1 = randInt(rng, 1, 9), t2 = randInt(rng, 10, 90)
  return siralaSoru(rng, [[`${g1} g`, g1], [`${k1} kg`, k1 * 1000], [`${f(g2)} g`, g2], [`${k2} kg`, k2 * 1000], [`${t1} ton`, t1 * 1000000], [`${t2} ton`, t2 * 1000000]], 'Kütleleri', '1 kg = 1000 g, 1 ton = 1000 kg; aynı birime çevirip karşılaştırırız.')
}
const SIVI_SORT: Parameters<typeof srt>[3] = [
  { label: 'Bir kaşık şurup', bin: 'ml' }, { label: 'Göz damlası', img: 'droplet', bin: 'ml' }, { label: 'Bir çay bardağı çay', img: 'teapot', bin: 'ml' }, { label: 'Küçük kutu meyve suyu', img: 'can', bin: 'ml' }, { label: 'Parfüm şişesi', bin: 'ml' }, { label: 'Bir bardak süt', img: 'milk', bin: 'ml' },
  { label: 'Damacana su', bin: 'l' }, { label: 'Küvet', img: 'bathtub', bin: 'l' }, { label: 'Akvaryum', img: 'fish', bin: 'l' }, { label: 'Araba yakıt deposu', img: 'car', bin: 'l' }, { label: 'Kova', img: 'wastebasket', bin: 'l' }, { label: 'Yüzme havuzu', img: 'wave', bin: 'l' },
]
const siviSrt = srt('Hangi birimle ölçmek daha uygundur? Sepetlere ayır.', 'Az miktardaki sıvıları mililitre, çok miktardaki sıvıları litre ile ölçeriz.', [{ id: 'ml', label: 'Mililitre', img: 'droplet', color: MAVI }, { id: 'l', label: 'Litre', img: 'bottle', color: YESIL }], SIVI_SORT)
const kutleProblem: Gen = (rng) => {
  const t = randInt(rng, 0, 3)
  if (t === 0) { const k = randInt(rng, 2, 5), r = pick(rng, [200, 250, 300]), n = randInt(rng, 2, 6); return inp(`${k} kg undan, her biri için ${r} g un gereken ${n} kek yapıldı. Geriye kaç gram un kaldı?`, k * 1000 - r * n, `${k} kg = ${f(k * 1000)} g; ${n} × ${r} = ${f(r * n)}; ${f(k * 1000)} − ${f(r * n)} = ${f(k * 1000 - r * n)} g`, img('cake'), 'g') }
  if (t === 1) { const ton = randInt(rng, 2, 6), n = randInt(rng, 10, ton * 20 - 4); return inp(`${ton} ton yük taşıyabilen kamyona her biri 50 kg olan ${n} çuval yüklendi. Kamyon kaç kg daha yük alabilir?`, ton * 1000 - 50 * n, `${ton} t = ${f(ton * 1000)} kg; ${n} × 50 = ${f(50 * n)}; ${f(ton * 1000)} − ${f(50 * n)} = ${f(ton * 1000 - 50 * n)} kg`, img('truck'), 'kg') }
  if (t === 2) { const a = randInt(rng, 5, 15) * 50, b = randInt(rng, 5, 15) * 50, c = randInt(rng, 10, 30) * 50; return inp(`Ece ${a} g peynir, ${b} g zeytin ve ${f(c)} g domates aldı. Aldıkları toplam kaç gramdır?`, a + b + c, `${a} + ${b} + ${f(c)} = ${f(a + b + c)} g`, img('basket'), 'g') }
  const p = pick(rng, [250, 500]), n = (1000 / p) * randInt(rng, 2, 9)
  return inp(`Bir paket makarna ${p} g’dır. ${n} paket makarna kaç kilogram eder?`, (n * p) / 1000, `${n} × ${p} = ${f(n * p)} g = ${(n * p) / 1000} kg`, img('package'), 'kg')
}
const OLCU_TF2: TF[] = [
  ['Bir kenarı 5 cm olan karenin çevresi 20 cm’dir.', true, '4 × 5 = 20 cm.'],
  ['Kenarları 6 cm ve 4 cm olan dikdörtgenin çevresi 10 cm’dir.', false, '2 × (6 + 4) = 20 cm.'],
  ['3 sıra, her sırada 4 birim kare olan şeklin alanı 12 birim karedir.', true, '3 × 4 = 12.'],
  ['Çevreleri eşit olan iki şeklin alanları her zaman eşittir.', false, 'Çevresi aynı olan şekillerin alanları farklı olabilir.'],
  ['Eşkenar üçgenin çevresi, bir kenarının 3 katıdır.', true, 'Üç kenarı da eşittir.'],
  ['2.500 g, 2 kg 500 g’a eşittir.', true, '2.000 g = 2 kg; kalan 500 g.'],
  ['4 tane 250 mL’lik bardak 1 litre eder.', true, '4 × 250 = 1.000 mL = 1 L.'],
  ['3 ton 300 kilogramdır.', false, '3 ton 3.000 kilogramdır.'],
  ['Alan ölçerken birim kareler üst üste gelmemeli, arada boşluk kalmamalıdır.', true, 'Yüzey tam kaplanınca sayılan birim kareler alanı verir.'],
]
const olcuTf2 = tf(OLCU_TF2, 'ruler')

/* ================================================================ ADALAR */
const T = 6
const OYUN = 8
const kesirSrt = srt('Kesirleri türlerine göre sepetlere ayır.', 'Payı paydasından küçükse basit, eşit ya da büyükse bileşik; “tam” içerenler tam sayılı kesirdir.', [{ id: 'basit', label: 'Basit', color: '#22c55e' }, { id: 'bilesik', label: 'Bileşik', color: '#f59e0b' }, { id: 'tam', label: 'Tam sayılı', color: '#3b82f6' }], KESIR_SORT)
const kutleSrt = srt('Hangi birimle tartılır? Sepetlere ayır.', 'Hafif nesneler gram, orta ağırlıktakiler kilogram, çok ağır yükler ton ile tartılır.', [{ id: 'g', label: 'Gram', img: 'strawberry', color: '#22c55e' }, { id: 'kg', label: 'Kilogram', img: 'watermelon', color: '#f59e0b' }, { id: 't', label: 'Ton', img: 'truck', color: '#ef4444' }], KUTLE_SORT)

export const MAT4_ADALAR: Alan[] = [
  {
    id: 't1', no: 1, title: 'Doğal Sayılar', color: '#ff9a2e', dark: '#d8670b', icon: 'numbers',
    acts: [
      { kind: 'sayi-oku', title: 'Büyük Sayıları Oku, Yaz', icon: 'numbers', total: T, meb: 'MAT.4.1.1', gen: sayiOku4, ders: 'Altı basamağa kadar sayıları bölük bölük okuruz: 47.059 “kırk yedi bin elli dokuz” diye okunur.', visual: { kind: 'equation', text: '47.059' } },
      { kind: 'basamak-boluk', title: 'Basamak ve Bölük', icon: 'abacus', total: T, meb: 'MAT.4.1.2', gen: basamak4, ders: 'Sağdaki üç basamak birler bölüğü, solundaki üç basamak binler bölüğüdür. 352.418 sayısında 5’in basamak değeri 50.000’dir.', points: ['Birler bölüğü: birler, onlar, yüzler', 'Binler bölüğü: binler, on binler, yüz binler'], visual: { kind: 'equation', text: '352 | 418' } },
      { kind: 'sirala', title: 'Karşılaştır ve Sırala', icon: 'balance', total: T, meb: 'MAT.4.1.3', gen: rot(karsilastir4, sirala4), ders: 'Basamak sayısı çok olan sayı büyüktür. Basamak sayıları eşitse en büyük basamaktan başlayarak karşılaştırırız: 36.180 < 36.810.', visual: { kind: 'equation', text: '36.180 < 36.810' } },
      { kind: 'yuvarla', title: 'Yuvarlama', icon: 'target', total: T, meb: 'MAT.4.1.3', gen: yuvarla4, ders: 'Yuvarlanacak basamağın sağındaki rakam 5’ten küçükse aşağı, 5 ya da büyükse yukarı yuvarlarız: 7.395 ≈ 7.400 (yüzlüğe).', visual: { kind: 'sequence', items: ['7.300', '…', '7.395', '…', '7.400'] } },
      { kind: 'oruntu', title: 'Örüntü ve Sayı Bilgisi', icon: 'sparkles', total: T, meb: 'MAT.4.1.4', gen: rot(oruntu4, tf(DOGAL_TF, 'numbers')), ders: 'Yüzer ve biner ileri-geri sayarak örüntünün kuralını buluruz: 1.530, 2.530, 3.530… her adımda 1.000 artar.', visual: { kind: 'sequence', items: ['1.530', '2.530', '3.530', '?'] } },
      { kind: 'cozumle', title: 'Sayıyı Çözümle', icon: 'puzzle', total: T, meb: 'MAT.4.1.2', gen: cozumle4, ders: 'Sayıyı basamak değerlerinin toplamı olarak yazarız: 64.020 = 60.000 + 4.000 + 20.', visual: { kind: 'equation', text: '64.020 = 60.000 + 4.000 + 20' } },
      { kind: 'deger-esle', title: 'Rakam ve Basamak Değeri', icon: 'link', total: T, meb: 'MAT.4.1.2', gen: degerEsle, ders: 'Aynı rakam farklı basamaklarda farklı değer alır: 7, binler basamağında 7.000, onlar basamağında 70 eder.', visual: img('link') },
      { kind: 'rakamlardan-sayi', title: 'En Büyük, En Küçük Sayı', icon: 'detective', total: T, meb: 'MAT.4.1.2', gen: rakamlardanSayi, ders: 'En büyük sayı için büyük rakamları, en küçük sayı için küçük rakamları sola yazarız. Sayı 0 ile başlamaz: 0, 3, 5, 8 → 3.058.', visual: img('detective') },
      { kind: 'once-sonra', title: 'Fazlası, Eksiği', icon: 'sparkle', total: T, meb: 'MAT.4.1.3', gen: oncekiSonraki, ders: 'Bir sayının 1, 10, 100 ya da 1.000 fazlasını ve eksiğini ilgili basamağı değiştirerek buluruz: 7.999 + 1 = 8.000.', visual: { kind: 'sequence', items: ['7.998', '7.999', '8.000'] } },
      { kind: 'yuvarla-sepet', title: 'Yuvarlama Sepetleri', icon: 'basket', total: T, meb: 'MAT.4.1.3', gen: yuvarlaSepet, ders: 'Bir yüzlüğe yuvarlanan sayılar o yüzlüğün 50 eksiği ile 49 fazlası arasındadır: 2.350 ile 2.449 arası 2.400 olur.', visual: img('basket') },
      { kind: 'okunus-sirala', title: 'Okunuşa Göre Sırala', icon: 'openbook', total: T, meb: 'MAT.4.1.3', gen: okunusSirala, ders: 'Okunuşu verilen sayıları önce rakamla düşünür, basamak sayılarına bakarak sıralarız.', visual: img('openbook') },
      { kind: 'sayi-dy', title: 'Sayılar Doğru mu?', icon: 'thumbsup', total: T, meb: 'MAT.4.1.1', gen: sayiTf2, ders: 'Okuma, yazma, çözümleme ve yuvarlama ile ilgili ifadeleri sınarız.', visual: img('thumbsup') },
      { kind: 'oyun-sayi-kulesi', title: 'Sayı Kulesi', icon: 'trophy', total: OYUN, meb: 'MAT.4.1.2', oyun: true, gen: karma(sayiOku4, basamak4, karsilastir4, yuvarla4, oruntu4, cozumle4, rakamlardanSayi, oncekiSonraki, sayiTf2), ders: 'Kulenin her katında bir sayı görevi: oku, çözümle, karşılaştır, yuvarla!', visual: img('trophy') },
      { kind: 'oyun-sayi-treni', title: 'Sayı Treni', icon: 'train', total: T, meb: 'MAT.4.1.3', oyun: true, gen: karma(sirala4, oruntu4, yuvarla4, basamak4, okunusSirala, yuvarlaSepet, degerEsle, cozumle4), ders: 'Vagonları sıraya diz, örüntüyü tamamla!', visual: img('train') },
    ],
  },
  {
    id: 't2', no: 2, title: 'Toplama ve Çıkarma', color: '#ffb020', dark: '#c98400', icon: 'abacus',
    acts: [
      { kind: 'toplama', title: 'Eldeli Toplama', icon: 'abacus', total: T, meb: 'MAT.4.2.2', gen: toplama4, ders: 'Dört basamaklı sayıları alt alta yazar, birlerden başlayarak toplarız: 3.456 + 2.058 = 5.514.', visual: { kind: 'column', a: 3456, b: 2058, op: '+' } },
      { kind: 'cikarma', title: 'Bozarak Çıkarma', icon: 'abacus', total: T, meb: 'MAT.4.2.2', gen: cikarma4, ders: 'Çıkmayan basamakta bir soldaki basamaktan onluk bozarız: 5.218 − 2.981 = 2.237.', visual: { kind: 'column', a: 5218, b: 2981, op: '−' } },
      { kind: 'zihinden', title: 'Zihinden İşlem', icon: 'thinking', total: T, meb: 'MAT.4.2.1', gen: zihinden4, ders: 'Yüzer ya da biner sayarak zihinden işlem yaparız: 2.345 + 400 → 2.445, 2.545, 2.645, 2.745.', visual: { kind: 'equation', text: '2.345 + 400 = 2.745' } },
      { kind: 'kayip-sayi', title: 'Kayıp Sayı', icon: 'detective', total: T, meb: 'MAT.4.2.2', gen: eksikOge4, ders: 'Toplamdan bir toplanan çıkarılınca diğer toplanan bulunur. Eksilen, fark ile çıkanın toplamıdır.', visual: { kind: 'equation', text: '2.356 + □ = 4.030' } },
      { kind: 'problem', title: 'Problem Çözelim', icon: 'memo', total: T, meb: 'MAT.4.2.7', gen: rot(problemTC, ch(ISLEM4_Q)), ders: 'Problemi anla, plan yap, çöz ve kontrol et. “Toplam” toplama, “kaç fazla, kaç kaldı” çıkarma ister.', points: ['Verilenler', 'İstenen', 'İşlem', 'Kontrol'], visual: img('memo') },
      { kind: 'uc-toplanan', title: 'Üç Sayıyı Topla', icon: 'package', total: T, meb: 'MAT.4.2.2', gen: ucToplanan4, ders: 'Üç sayıyı toplarken önce ikisini, sonra üçüncüyü ekleriz; sıra değişse de toplam değişmez.', visual: { kind: 'equation', text: '1.250 + 430 + 2.100 = 3.780' } },
      { kind: 'iki-islem', title: 'İki İşlemli Problemler', icon: 'thinking', total: T, meb: 'MAT.4.2.7', gen: ikiIslemTC, ders: 'Bazı problemler iki adımda çözülür: önce ara sonucu, sonra isteneni buluruz.', visual: img('thinking') },
      { kind: 'islem-esle', title: 'İşlem ve Sonuç', icon: 'link', total: T, meb: 'MAT.4.2.1', gen: islemEsle, ders: 'Yüzlük eklerken ya da çıkarırken yalnız yüzler (gerekirse binler) basamağı değişir: 3.450 + 300 = 3.750.', visual: img('link') },
      { kind: 'sonuc-sepet', title: 'Sonucu Tahmin Et', icon: 'basket', total: T, meb: 'MAT.4.2.1', gen: sonucSepet, ders: 'Sayıları yuvarlayarak sonucun yaklaşık kaç olacağını zihinden buluruz: 2.900 + 1.800 yaklaşık 4.700 eder.', visual: img('basket') },
      { kind: 'sonuc-sirala', title: 'Sonuçları Sırala', icon: 'train', total: T, meb: 'MAT.4.2.1', gen: sonucSirala, ders: 'İşlemleri zihinden yapar, sonuçlarını karşılaştırarak sıraya dizeriz.', visual: img('train') },
      { kind: 'islem-dy', title: 'İşlemler Doğru mu?', icon: 'thumbsup', total: T, meb: 'MAT.4.2.2', gen: tcTf2, ders: 'Toplama ve çıkarma işlemlerinin özellikleriyle ilgili ifadeleri sınarız.', visual: img('thumbsup') },
      { kind: 'oyun-hazine', title: 'Hazine Sandığı', icon: 'key2', total: OYUN, meb: 'MAT.4.2.2', oyun: true, gen: karma(toplama4, cikarma4, zihinden4, eksikOge4, problemTC, ucToplanan4, ikiIslemTC, tcTf2), ders: 'Her doğru işlem sandığın bir kilidini açar!', visual: img('key2') },
      { kind: 'oyun-market', title: 'Hesap Yarışı', icon: 'store', total: T, meb: 'MAT.4.2.1', oyun: true, gen: karma(zihinden4, problemTC, eksikOge4, toplama4, cikarma4, islemEsle, sonucSepet, sonucSirala, ikiIslemTC), ders: 'Zihinden hesapla, problemleri çöz, yarışı kazan!', visual: img('store') },
    ],
  },
  {
    id: 't3', no: 3, title: 'Çarpma ve Bölme', color: '#9b6ef3', dark: '#6b43c4', icon: 'star',
    acts: [
      { kind: 'kisa-yol', title: '10, 100, 1000 ile Kısa Yol', icon: 'zap', total: T, meb: 'MAT.4.2.4', gen: kisaYol4, ders: '10, 100 ve 1000 ile çarparken sayının sağına bir, iki ve üç sıfır yazarız; bölerken aynı sayıda sıfır sileriz.', points: ['45 × 100 = 4.500', '7.000 ÷ 1.000 = 7'], visual: { kind: 'equation', text: '45 × 100 = 4.500' } },
      { kind: 'carpma', title: 'Çarpma Yapalım', icon: 'abacus', total: T, meb: 'MAT.4.2.5', gen: carpma4, ders: 'Sayıyı basamaklarına ayırıp çarparız: 236 × 4 = 800 + 120 + 24 = 944.', visual: { kind: 'equation', text: '236 × 4 = 944' } },
      { kind: 'bolme', title: 'Bölme Yapalım', icon: 'cookie', total: T, meb: 'MAT.4.2.5', gen: bolme4, ders: 'Bölmede kalan her zaman bölenden küçüktür. Sağlama: bölen × bölüm + kalan = bölünen. 437 ÷ 6 = 72, kalan 5.', visual: { kind: 'equation', text: '6 × 72 + 5 = 437' } },
      { kind: 'tahmin', title: 'Sonucu Tahmin Et', icon: 'eye', total: T, meb: 'MAT.4.2.3', gen: tahminCB, ders: 'Sayıyı en yakın onluğa ya da yüzlüğe yuvarlayıp sonucu tahmin ederiz: 48 × 6 ≈ 50 × 6 = 300.', visual: { kind: 'equation', text: '48 × 6 ≈ 300' } },
      { kind: 'problem', title: 'Çarpma-Bölme Problemleri', icon: 'memo', total: T, meb: 'MAT.4.2.7', gen: rot(problemCB, ch(CB_Q)), ders: 'Eşit gruplar çarpma, eşit paylaştırma bölme ister. Kalanın ne anlama geldiğini problemde düşünürüz.', visual: img('memo') },
      { kind: 'kalan-yorum', title: 'Kalan Ne Anlatıyor?', icon: 'thinking', total: T, meb: 'MAT.4.2.7', gen: kalanYorum, ders: 'Kalanlı bölme problemlerinde kalanı yorumlarız: artanlar için bir tane daha gerekir mi, yoksa artan mı sorulur?', visual: { kind: 'equation', text: '38 ÷ 7 = 5, kalan 3' } },
      { kind: 'eksik-carpan', title: 'Kayıp Çarpan', icon: 'detective', total: T, meb: 'MAT.4.2.5', gen: eksikCarpan, ders: 'Çarpma ile bölme birbirinin tersidir: □ × 6 = 84 ise □ = 84 ÷ 6 = 14.', visual: { kind: 'equation', text: '□ × 6 = 84' } },
      { kind: 'esitlik', title: 'Eşitlik Terazisi', icon: 'balance', total: T, meb: 'MAT.4.2.9', gen: esitlik4, ders: '“=” işaretinin iki yanı aynı değerde olmalıdır: 6 × 5 = 12 + 18. Eşit değilse “≠” kullanırız.', visual: { kind: 'balance', left: { text: '6 × 5' }, right: { text: '12 + 18' }, tilt: 0 } },
      { kind: 'carpim-esle', title: 'Onluklarla Çarpma', icon: 'link', total: T, meb: 'MAT.4.2.4', gen: carpimEsle, ders: 'Onlukları çarparken rakamları çarpar, sonuna sıfırı ekleriz: 40 × 6 = 240.', visual: img('link') },
      { kind: 'kalan-sepet', title: 'Kalanlı mı, Kalansız mı?', icon: 'basket', total: T, meb: 'MAT.4.2.5', gen: kalanSepet, ders: 'Bölünen, bölenin tam katıysa kalan 0’dır; değilse bölenden küçük bir kalan olur.', visual: img('basket') },
      { kind: 'carpim-sirala', title: 'Çarpımları Sırala', icon: 'train', total: T, meb: 'MAT.4.2.4', gen: carpimSirala, ders: 'Kısa yoldan çarpar, sonuçları karşılaştırırız: 7 × 1.000 > 65 × 100 > 99 × 10.', visual: img('train') },
      { kind: 'carpma-dy', title: 'Çarpma-Bölme Doğru mu?', icon: 'thumbsup', total: T, meb: 'MAT.4.2.5', gen: cbTf, ders: 'Çarpma ve bölmenin özellikleriyle ilgili ifadeleri sınarız.', visual: img('thumbsup') },
      { kind: 'oyun-kale', title: 'Dört İşlem Kalesi', icon: 'castle', total: OYUN, meb: 'MAT.4.2.5', oyun: true, gen: karma(kisaYol4, carpma4, bolme4, tahminCB, problemCB, kalanYorum, eksikCarpan, esitlik4, cbTf), ders: 'Her doğru işlem kalenin bir kapısını açar!', visual: img('castle') },
      { kind: 'oyun-roket', title: 'Kısa Yol Roketi', icon: 'rocket', total: T, meb: 'MAT.4.2.4', oyun: true, gen: karma(kisaEsle, kisaYol4, bolme4, carpma4, carpimEsle, kalanSepet, carpimSirala, eksikCarpan), ders: 'Kısa yolları kullan, roketi hızlandır!', visual: img('rocket') },
    ],
  },
  {
    id: 't4', no: 4, title: 'Kesirler', color: '#2ec4c9', dark: '#149aa0', icon: 'pizza',
    acts: [
      { kind: 'kesir-turu', title: 'Basit, Bileşik, Tam Sayılı', icon: 'pizza', total: T, meb: 'MAT.4.1.6', gen: rot(kesirTur, kesirSrt, tf(KESIR_TF, 'pizza')), ders: 'Payı paydasından küçük kesir basit (3/4), eşit ya da büyük olan bileşik (5/4), doğal sayı ile basit kesirden oluşan tam sayılı kesirdir (1 tam 1/4).', visual: { kind: 'fraction', n: 3, d: 4, shape: 'pie' } },
      { kind: 'denk-kesir', title: 'Denk Kesirler', icon: 'balance', total: T, meb: 'MAT.4.1.7', gen: denkKesir, ders: 'Aynı büyüklüğü gösteren kesirler denktir. Pay ve payda aynı sayıyla çarpılır: 1/2 = 2/4 = 3/6.', visual: { kind: 'fraction', n: 2, d: 4, shape: 'bar' } },
      { kind: 'karsilastir', title: 'Kesirleri Karşılaştır', icon: 'thinking', total: T, meb: 'MAT.4.1.9', gen: kesirKarsilastir, ders: 'Paydaları eşit kesirlerden payı büyük olan büyüktür: 5/8 > 3/8. Birim kesirlerde paydası küçük olan büyüktür: 1/3 > 1/6.', visual: { kind: 'equation', text: '5/8 > 3/8' } },
      { kind: 'topla-cikar', title: 'Kesirlerle Toplama-Çıkarma', icon: 'cake', total: T, meb: 'MAT.4.1.11', gen: kesirIslem, ders: 'Paydaları eşit kesirlerde payda aynı kalır, paylar toplanır ya da çıkarılır: 2/7 + 3/7 = 5/7.', visual: { kind: 'equation', text: '2/7 + 3/7 = 5/7' } },
      { kind: 'cokluk', title: 'Bir Çokluğun Kesri', icon: 'cookie', total: T, meb: 'MAT.4.1.10', gen: coklukKesri, ders: 'Çokluğu paydaya böler, payla çarparız: 24’ün 3/4 kadarı → 24 ÷ 4 = 6, 3 × 6 = 18.', visual: { kind: 'share', img: 'cookie', total: 12, plates: 4 } },
      { kind: 'kesir-model', title: 'Modelden Kesre', icon: 'palette', total: T, meb: 'MAT.4.1.6', gen: kesirModel, ders: 'Bütünün eş parça sayısı payda, boyalı parça sayısı paydır. 3/8 “sekizde üç” diye okunur.', visual: { kind: 'fraction', n: 3, d: 8, shape: 'pie' } },
      { kind: 'kesir-oku', title: 'Kesir Okuma', icon: 'openbook', total: T, meb: 'MAT.4.1.6', gen: kesirOkuEsle, ders: 'Kesri okurken önce paydayı, sonra payı söyleriz. Tam sayılı kesirde önce tam kısım okunur: 2 tam 1/3 “iki tam üçte bir”.', visual: img('openbook') },
      { kind: 'denk-sepet', title: 'Yarıma Denk mi?', icon: 'basket', total: T, meb: 'MAT.4.1.7', gen: denkSrt, ders: 'Payı paydasının yarısı olan kesirler 1/2 kesrine denktir: 2/4, 3/6, 5/10.', visual: { kind: 'fraction', n: 2, d: 4, shape: 'bar' } },
      { kind: 'kesir-sirala', title: 'Kesirleri Sırala', icon: 'train', total: T, meb: 'MAT.4.1.9', gen: kesirSirala, ders: 'Paydaları eşit kesirleri paylarına göre sıralarız: 2/9 < 5/9 < 7/9. Birim kesirlerde paydası büyük olan küçüktür.', visual: { kind: 'equation', text: '2/9 < 5/9 < 7/9' } },
      { kind: 'kesir-problem', title: 'Kesir Problemleri', icon: 'memo', total: T, meb: 'MAT.4.1.12', gen: kesirProblem, ders: 'Eş dilimlerden yenenleri toplar, kalanı bütünden çıkarırız: 8 dilimin 3’ü ve 2’si yenirse 5/8 yenmiş, 3/8 kalmıştır.', visual: { kind: 'fraction', n: 5, d: 8, shape: 'pie' } },
      { kind: 'kesir-dy', title: 'Kesirler Doğru mu?', icon: 'thumbsup', total: T, meb: 'MAT.4.1.11', gen: kesirTf2, ders: 'Kesirlerle işlem, denklik ve karşılaştırma ile ilgili ifadeleri sınarız.', visual: img('thumbsup') },
      { kind: 'oyun-pizza', title: 'Pizza Ustası', icon: 'pizza', total: OYUN, meb: 'MAT.4.1.6', oyun: true, gen: karma(kesirTur, denkKesir, kesirKarsilastir, kesirIslem, coklukKesri, kesirModel, kesirProblem, kesirTf2), ders: 'Dilimleri doğru say, siparişleri yetiştir!', visual: img('pizza') },
      { kind: 'oyun-pasta', title: 'Pasta Paylaşımı', icon: 'cake', total: T, meb: 'MAT.4.1.11', oyun: true, gen: karma(kesirIslem, coklukKesri, kesirSrt, denkKesir, kesirKarsilastir, kesirOkuEsle, denkSrt, kesirSirala, kesirModel), ders: 'Pastayı eşit paylaştır, kesirleri topla!', visual: img('cake') },
    ],
  },
  {
    id: 't5', no: 5, title: 'Zaman ve Veri', color: '#4f9bff', dark: '#2f6fd1', icon: 'clock',
    acts: [
      { kind: 'zaman-donusum', title: 'Zaman Birimleri', icon: 'stopwatch', total: T, meb: 'TODO-dogrula', gen: zamanDonus4, ders: '1 saat 60 dakika, 1 dakika 60 saniyedir. 2 saat 15 dakika = 2 × 60 + 15 = 135 dakika.', points: ['1 gün = 24 saat', '1 hafta = 7 gün', '1 yıl = 12 ay'], visual: img('stopwatch') },
      { kind: 'sure-hesap', title: 'Ne Kadar Sürdü?', icon: 'clock', total: T, meb: 'TODO-dogrula', gen: sureHesap, ders: 'Başlangıç saatine süreyi ekleyince bitiş saatini buluruz: 14.20’de başlayan 45 dakikalık etkinlik 15.05’te biter.', visual: { kind: 'digital', h: 14, m: 20 } },
      { kind: 'cetele', title: 'Çetele Tablosu', icon: 'memo', total: T, meb: 'MAT.4.4.2', gen: cetele4, ders: 'Çetele tablosunda her veri bir çizgidir; beşinci çizgi demeti kapatır.', visual: { kind: 'tally', rows: [{ label: 'Satranç', count: 8 }, { label: 'Müzik', count: 6 }] } },
      { kind: 'sutun-grafigi', title: 'Sütun Grafiği', icon: 'chart', total: T, meb: 'MAT.4.4.2', gen: sutun4, ders: 'Sütun grafiğinde sütunun yüksekliği o seçeneğin sayısını gösterir. En uzun sütun en çok olanı gösterir.', visual: img('chart') },
      { kind: 'veri-bilgi', title: 'Veri ve Zaman Bilgisi', icon: 'thinking', total: T, meb: 'MAT.4.4.2', gen: rot(ch(VERI_Q), tf(ZAMAN_TF, 'calendar')), ders: 'Araştırma sorusu sorar, veri toplar, tablo ve grafikle gösterir, yorumlayıp karar veririz.', visual: img('thinking') },
      { kind: 'zaman-ters', title: 'Büyük Birime Çevir', icon: 'calendar', total: T, meb: 'TODO-dogrula', gen: zamanTers, ders: 'Küçük birimi büyüğe çevirirken gruplarız: 17 gün = 2 hafta 3 gün; 30 ay = 2 yıl 6 ay.', visual: img('calendar') },
      { kind: 'zaman-esle', title: 'Eşit Süreler', icon: 'link', total: T, meb: 'TODO-dogrula', gen: zamanEsle, ders: '1 saat 60 dakika, 1 dakika 60 saniye, 1 gün 24 saat, 1 hafta 7 gün, 1 yıl 12 aydır.', visual: img('link') },
      { kind: 'zaman-sirala', title: 'Süreleri Sırala', icon: 'train', total: T, meb: 'TODO-dogrula', gen: zamanOrd, ders: 'Süreleri karşılaştırmak için aynı birime çeviririz: 90 dakika, 2 saatten (120 dakika) kısadır.', visual: img('hourglass') },
      { kind: 'zaman-problem', title: 'Zaman Problemleri', icon: 'memo', total: T, meb: 'TODO-dogrula', gen: zamanProblem, ders: 'Zaman problemlerinde süreleri toplar, çıkarır ya da çarparız: günde 20 dakika, 7 günde 140 dakika eder.', visual: img('memo') },
      { kind: 'tablo-oku', title: 'Tablo Okuma', icon: 'numbers', total: T, meb: 'MAT.4.4.2', gen: tabloOku, ders: 'İki grubun verilerini aynı tabloda gösterir, toplamlarını ve farklarını bularak karşılaştırırız.', visual: img('chart') },
      { kind: 'veri-turu', title: 'Veri Çeşitleri', icon: 'basket', total: T, meb: 'MAT.4.4.2', gen: veriSrt, ders: 'Renk, takım gibi adlarla söylenen veriler kategorik; sayarak bulunan veriler sayısal (nicel) veridir.', visual: img('basket') },
      { kind: 'veri-dy', title: 'Veri ve Zaman Doğru mu?', icon: 'thumbsup', total: T, meb: 'MAT.4.4.2', gen: veriTf2, ders: 'Tablo, grafik ve zaman ölçme ile ilgili ifadeleri sınarız.', visual: img('thumbsup') },
      { kind: 'oyun-zaman', title: 'Zaman Makinesi', icon: 'hourglass', total: OYUN, meb: 'MAT.4.4.2', oyun: true, gen: karma(zamanDonus4, sureHesap, cetele4, sutun4, ch(VERI_Q), zamanTers, zamanProblem, tabloOku, veriTf2), ders: 'Zamanı hesapla, verileri oku, makineyi çalıştır!', visual: img('hourglass') },
      { kind: 'oyun-anket', title: 'Okul Anketi', icon: 'chart', total: T, meb: 'MAT.4.4.2', oyun: true, gen: karma(sutun4, cetele4, tf(ZAMAN_TF, 'calendar'), sureHesap, zamanEsle, zamanOrd, veriSrt, tabloOku), ders: 'Anket yap, sonuçları grafikten oku!', visual: img('chart') },
    ],
  },
  {
    id: 't6', no: 6, title: 'Geometri ve Uzunluk', color: '#ff7aa8', dark: '#d84c7e', icon: 'puzzle',
    acts: [
      { kind: 'aci', title: 'Dar, Dik, Geniş Açı', icon: 'compass', total: T, meb: 'MAT.4.3.7', gen: aci4, ders: 'Dik açı bir köşe gönyesi kadardır (90°). Dik açıdan küçük açılar dar, büyük açılar geniş açıdır.', visual: { kind: 'angle', deg: 90 } },
      { kind: 'ucgen', title: 'Üçgen Çeşitleri', icon: 'puzzle', total: T, meb: 'MAT.4.3.2', gen: ucgen4, ders: 'Üç kenarı eşit üçgen eşkenar, yalnız iki kenarı eşit üçgen ikizkenar, kenarları farklı üçgen çeşitkenardır.', visual: { kind: 'shape', shape: 'ucgen', color: '#5aa8ff' } },
      { kind: 'sekil-bilgi', title: 'Kare, Dikdörtgen, Küp', icon: 'package', total: T, meb: 'MAT.4.3.2', gen: ch(SEKIL_Q), ders: 'Karenin dört kenarı eşittir; dikdörtgenin karşılıklı kenarları eşittir. Küpün açınımında 6 eş kare vardır.', visual: { kind: 'solid', solid: 'kup' } },
      { kind: 'simetri', title: 'Simetri', icon: 'butterfly', total: T, meb: 'MAT.4.3.8', gen: tf(SIMETRI_TF, 'butterfly'), ders: 'Simetri doğrusu şekli iki eş parçaya ayırır; şekil ile görüntüsü doğruya eşit uzaklıktadır. Karenin 4, dikdörtgenin 2 simetri doğrusu vardır.', visual: img('butterfly') },
      { kind: 'uzunluk', title: 'mm, cm, m, km', icon: 'ruler', total: T, meb: 'MAT.4.1.13', gen: uzunluk4, ders: '1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm. Büyük birimi küçüğe çevirirken çarparız: 3 km = 3.000 m.', points: ['1 km = 1000 m', '1 m = 100 cm', '1 cm = 10 mm'], visual: img('ruler') },
      { kind: 'aci-sepet', title: 'Açı Sepetleri', icon: 'basket', total: T, meb: 'MAT.4.3.7', gen: aciSrt, ders: '90°’den küçük açılar dar, tam 90° olan açı dik, 90°’den büyük açılar geniş açıdır.', visual: { kind: 'angle', deg: 120 } },
      { kind: 'sekil-esle', title: 'Şekil ve Özellik', icon: 'link', total: T, meb: 'MAT.4.3.2', gen: sekilEsle, ders: 'Şekilleri kenar ve açı özellikleriyle tanırız: eşkenar üçgenin üç kenarı, karenin dört kenarı eşittir.', visual: { kind: 'shape', shape: 'kare', color: '#5bc236' } },
      { kind: 'simetri-say', title: 'Simetri Doğrusu', icon: 'sparkles', total: T, meb: 'MAT.4.3.9', gen: simetriSay, ders: 'Bir nokta ile simetriği, simetri doğrusuna eşit uzaklıktadır. Karenin 4, dikdörtgenin 2, eşkenar üçgenin 3 simetri doğrusu vardır.', visual: { kind: 'shape', shape: 'kare', color: '#ff7aa8' } },
      { kind: 'kup-acinim', title: 'Küp ve Açınımı', icon: 'package', total: T, meb: 'MAT.4.3.1', gen: kupSay, ders: 'Küpün 6 yüzü, 8 köşesi, 12 ayrıtı vardır; açınımı 6 eş kareden oluşur.', visual: { kind: 'solid', solid: 'kup' } },
      { kind: 'uzunluk-sirala', title: 'Uzunlukları Sırala', icon: 'train', total: T, meb: 'MAT.4.1.13', gen: uzunlukSirala, ders: 'Farklı birimlerle verilen uzunlukları aynı birime çevirip sıralarız: 45 mm < 12 cm < 3 m < 2 km.', visual: img('ruler') },
      { kind: 'uzunluk-problem', title: 'Uzunluk Problemleri', icon: 'map', total: T, meb: 'MAT.4.1.13', gen: uzunlukProblem, ders: 'Problemde birimler farklıysa önce aynı birime çeviririz: 3 m = 300 cm; 300 − 45 = 255 cm.', visual: img('map') },
      { kind: 'geometri-dy', title: 'Geometri Doğru mu?', icon: 'thumbsup', total: T, meb: 'MAT.4.3.2', gen: geoTf2, ders: 'Üçgen, kare, dikdörtgen, küp ve açılarla ilgili ifadeleri sınarız.', visual: img('thumbsup') },
      { kind: 'oyun-atolye', title: 'Geometri Atölyesi', icon: 'tools', total: OYUN, meb: 'MAT.4.3.2', oyun: true, gen: karma(aci4, ucgen4, uzunluk4, ch(SEKIL_Q), tf(SIMETRI_TF, 'butterfly'), simetriSay, kupSay, uzunlukProblem, geoTf2), ders: 'Atölyede açıları ölç, üçgenleri tanı, uzunlukları çevir!', visual: img('tools') },
      { kind: 'oyun-pusula', title: 'Kâşif Pusulası', icon: 'compass', total: T, meb: 'MAT.4.3.7', oyun: true, gen: karma(uzunluk4, aci4, tf(SIMETRI_TF, 'butterfly'), ucgen4, aciSrt, sekilEsle, uzunlukSirala, kupSay), ders: 'Pusulayı izle, açıları ve uzaklıkları bul!', visual: img('compass') },
    ],
  },
  {
    id: 't7', no: 7, title: 'Çevre, Alan ve Ölçme', color: '#5bc236', dark: '#3f9a1f', icon: 'ruler',
    acts: [
      { kind: 'cevre', title: 'Çevre Uzunluğu', icon: 'ruler', total: T, meb: 'MAT.4.3.3', gen: cevre4, ders: 'Çevre, bütün kenar uzunluklarının toplamıdır. Karenin çevresi 4 × kenar; dikdörtgenin çevresi 2 × (uzun + kısa kenar).', visual: { kind: 'shape', shape: 'dikdortgen', color: '#5bc236' } },
      { kind: 'alan', title: 'Birim Karelerle Alan', icon: 'checkered', total: T, meb: 'MAT.4.3.4', gen: alan4, ders: 'Alan, bir şeklin kapladığı yüzeydir; birim kareleri sayarak buluruz. 4 sıra, her sırada 5 birim kare: 20 birim kare.', visual: { kind: 'groups', img: 'checkered', groups: 4, per: 5 } },
      { kind: 'tartma', title: 'Gram, Kilogram, Ton', icon: 'scale', total: T, meb: 'MAT.4.1.13', gen: kutle4, ders: '1 kg = 1000 g, 1 ton = 1000 kg. 3 kg 250 g = 3.250 g.', points: ['1 kg = 1000 g', '1 t = 1000 kg'], visual: img('scale') },
      { kind: 'sivi', title: 'Litre ve Mililitre', icon: 'droplet', total: T, meb: 'TODO-dogrula', gen: sivi4, ders: '1 L = 1000 mL. Yarım litre 500 mL, çeyrek litre 250 mL’dir. 2 L 300 mL = 2.300 mL.', visual: img('bottle') },
      { kind: 'olcu-bilgi', title: 'Hangi Birim?', icon: 'truck', total: T, meb: 'MAT.4.1.13', gen: rot(kutleSrt, tf(OLCU_TF, 'scale')), ders: 'Hafif nesneleri gram, orta ağırlıktakileri kilogram, çok ağır yükleri ton ile tartarız.', visual: img('truck') },
      { kind: 'cevre-problem', title: 'Çevre Problemleri', icon: 'housegarden', total: T, meb: 'MAT.4.3.3', gen: cevreProblem, ders: 'Çit, tel ya da koşu yolu gibi problemlerde önce çevreyi buluruz, sonra tur ya da sıra sayısıyla çarparız.', visual: img('housegarden') },
      { kind: 'alan-sekil', title: 'Alanları Karşılaştır', icon: 'puzzle', total: T, meb: 'MAT.4.3.4', gen: alanSekil, ders: 'Şekilleri birim karelerle kaplayıp sayarak alanlarını karşılaştırırız; parçaların alanları toplanabilir ya da çıkarılabilir.', visual: { kind: 'groups', img: 'checkered', groups: 3, per: 4 } },
      { kind: 'birim-esle', title: 'Eşit Ölçüler', icon: 'link', total: T, meb: 'MAT.4.1.13', gen: birimEsle, ders: 'Yarım kilogram 500 g, çeyrek kilogram 250 g; yarım litre 500 mL, çeyrek litre 250 mL’dir.', visual: img('link') },
      { kind: 'kutle-sirala', title: 'Kütleleri Sırala', icon: 'train', total: T, meb: 'MAT.4.1.13', gen: kutleSirala, ders: 'Kütleleri aynı birime çevirip sıralarız: 800 g < 3 kg < 2 ton.', visual: img('scale') },
      { kind: 'kutle-problem', title: 'Tartma Problemleri', icon: 'memo', total: T, meb: 'MAT.4.1.13', gen: kutleProblem, ders: 'Birimler farklıysa önce çeviririz: 2 kg = 2.000 g; 2.000 − 750 = 1.250 g.', visual: img('memo') },
      { kind: 'sivi-birim', title: 'Litre mi, Mililitre mi?', icon: 'glass', total: T, meb: 'TODO-dogrula', gen: siviSrt, ders: 'Az miktardaki sıvıları mililitre (mL), çok miktardaki sıvıları litre (L) ile ölçeriz.', visual: img('glass') },
      { kind: 'olcme-dy', title: 'Ölçme Doğru mu?', icon: 'thumbsup', total: T, meb: 'MAT.4.3.3', gen: olcuTf2, ders: 'Çevre, alan, kütle ve sıvı ölçme ile ilgili ifadeleri sınarız.', visual: img('thumbsup') },
      { kind: 'oyun-ciftlik', title: 'Çiftlik Ölçümleri', icon: 'tractor', total: OYUN, meb: 'MAT.4.3.3', oyun: true, gen: karma(cevre4, alan4, kutle4, sivi4, tf(OLCU_TF, 'scale'), cevreProblem, alanSekil, kutleProblem, olcuTf2), ders: 'Tarlanın çevresini ölç, ürünleri tart, sütü şişele!', visual: img('tractor') },
      { kind: 'oyun-pazar', title: 'Pazar Tezgâhı', icon: 'basket', total: T, meb: 'MAT.4.1.13', oyun: true, gen: karma(kutle4, sivi4, kutleSrt, cevre4, alan4, birimEsle, kutleSirala, siviSrt, cevreProblem), ders: 'Tezgâhta tart, ölç, doğru birimi seç!', visual: img('basket') },
    ],
  },
]
