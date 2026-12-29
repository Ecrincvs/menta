/**
 * ÖDEV — öğretmenin kendi sorularından (PDF) oluşturduğu soru-cevap ödevi.
 * Sunucu yoktur: ödev bu cihazda saklanır; başka cihazdaki öğrenciye ÖDEV DOSYASI ya da ÖDEV BAĞLANTISI ile ulaştırılır.
 * Bu dosya saf fonksiyonlardır (metinden soru ayrıştırma, paylaşım kodlama); arayüz src/screens/Odev*.tsx içinde.
 */
export interface OdevSoru {
  soru: string
  /** çoktan seçmeliyse şıklar (yoksa yazmalı soru) */
  secenekler?: string[]
  /** doğru şıkkın sırası (0'dan) */
  dogru?: number
  /** yazmalı sorunun beklenen cevabı (yoksa açık uçlu: öğrenci yazar, öğretmen okur) */
  cevap?: string
  /** soruya ait görsel (PDF'ten kesilen şekil/fotoğraf ya da öğretmenin eklediği resim): küçültülmüş data URL */
  gorsel?: string
}
export interface Odev {
  id: string
  baslik: string
  /** ödevi hazırlayan öğretmenin adı */
  ogretmen: string
  /** öğretmenin seçtiği öğrenciler (adlar); boşsa herkese */
  ogrenciler: string[]
  tarih: string
  /** son teslim günü (YYYY-AA-GG); yoksa süresiz */
  son?: string
  /** öğretmenin öğrenciye kısa notu */
  not?: string
  sorular: OdevSoru[]
  /** öğretmenin sınıfından kendiliğinden gelen ödev; ortak: gruptaki arkadaşlar ve bana düşen soruların ödevdeki sırası */
  sinif?: { ad: string; ortak?: { ad: string; uyeler: { ad: string; ben: boolean; bitti: boolean }[]; sorularim: number[] } }
}

const gunStr = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** son teslim gününe kalan gün sayısı (0 = bugün, eksi = geçti); tarih yoksa null */
export function kalanGun(son: string | undefined, simdi = new Date()): number | null {
  if (!son || !/^\d{4}-\d{2}-\d{2}$/.test(son)) return null
  const [y, a, g] = son.split('-').map(Number)
  const bugun = new Date(simdi.getFullYear(), simdi.getMonth(), simdi.getDate())
  return Math.round((new Date(y, a - 1, g).getTime() - bugun.getTime()) / 86400000)
}
/** teslim (ISO an) son günden sonra mı yapıldı */
export const gecTeslim = (son: string | undefined, teslim: string) => !!son && /^\d{4}-\d{2}-\d{2}$/.test(son) && gunStr(new Date(teslim)) > son
/** öğrenciye/öğretmene gösterilecek kısa süre yazısı */
export function sonYazi(son: string | undefined, simdi = new Date()): string {
  const k = kalanGun(son, simdi)
  if (k === null) return ''
  if (k < 0) return 'Süresi geçti'
  if (k === 0) return 'Son gün bugün'
  if (k === 1) return 'Son gün yarın'
  const [y, a, g] = son!.split('-').map(Number)
  return `Son gün ${new Date(y, a - 1, g).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}`
}
export interface OdevSonuc {
  tarih: string
  dogru: number
  /** otomatik puanlanan soru sayısı */
  puanlanan: number
  /** öğrencinin cevapları (şık sırası ya da yazdığı metin) */
  cevaplar: (number | string | null)[]
  /** öğretmenin kontrolünden sonra soru soru durum ('1' doğru, '0' yanlış, '-' bekliyor) */
  durum?: string
}

const temiz = (s: string) => s.replace(/\s+/g, ' ').trim()

/**
 * PDF'ten çıkan düz metinden soruları ayırır. Tanıdığı biçimler:
 *  - soru başı:  "1." "1)" "1-" "Soru 1:"                şıklar: "A) …" "a. …" "(B) …" (aynı satırda yan yana da olabilir)
 *  - cevap:      "Cevap: B" / "Yanıt: Ankara" (sorunun altında)   ya da sonda "Cevap Anahtarı 1-B 2-C 3.A …"
 */
export function sorulariAyir(metin: string): OdevSoru[] {
  return sorulariAyirSatirli(metin.split(/\r?\n/).map(temiz).filter(Boolean)).map(({ satir: _s, ...q }) => q)
}
/** `satirlar` temizlenmiş, boş olmayan satırlardır; her soru başladığı satırın sırasını (`satir`) taşır (PDF'te sorunun yerini bulmak için) */
export function sorulariAyirSatirli(satirlar: string[]): (OdevSoru & { satir: number })[] {
  // sondaki cevap anahtarı
  const anahtar = new Map<number, string>()
  const ai = satirlar.findIndex((s) => /cevap\s*anahtar[ıi]|yan[ıi]t\s*anahtar[ıi]|^cevaplar\s*:?$/i.test(s))
  let govde = satirlar
  if (ai >= 0) {
    const kuyruk = satirlar.slice(ai).join(' ')
    for (const m of kuyruk.matchAll(/(\d{1,3})\s*[-–.):]?\s*([A-Ea-e])(?![A-Za-zçğıöşüÇĞİÖŞÜ])/g)) anahtar.set(Number(m[1]), m[2].toUpperCase())
    if (anahtar.size) govde = satirlar.slice(0, ai)
  }

  interface Ham { no: number; satir: number; soru: string[]; sec: { harf: string; metin: string }[]; cevap?: string }
  const ham: Ham[] = []
  let su: Ham | null = null
  const SORU = /^(?:soru\s*)?(\d{1,3})\s*[.):\-–]\s*(.*)$/i
  const CEVAP = /^(?:cevap|yan[ıi]t|do[ğg]ru\s*cevap)\s*[:：\-–]\s*(.+)$/i
  const SIK = /\(?\b([A-Ea-e])\s*[).]\s+/g

  for (let sn = 0; sn < govde.length; sn++) {
    const satir = govde[sn]
    const c = satir.match(CEVAP)
    if (c && su) { su.cevap = temiz(c[1]); continue }
    const s = satir.match(SORU)
    // yeni soru: numara bir öncekinden büyük olmalı (metnin içindeki "3. sınıf" gibi ifadeler soru sayılmasın)
    // başlıktaki "4. Sınıf …" gibi yanlış başlangıç: şıksız ve cevapsız kalmışken "1." gelirse baştan başlanır
    const yenidenBasla = !!s && !!su && Number(s[1]) === 1 && !su.sec.length && !su.cevap && ham.length === 1
    if (yenidenBasla) ham.pop()
    if (s && (!su || Number(s[1]) === su.no + 1 || yenidenBasla)) {
      su = { no: Number(s[1]), satir: sn, soru: s[2] ? [s[2]] : [], sec: [] }
      ham.push(su)
      // soru satırının devamında şıklar olabilir
      const ilk = s[2].search(/\(?\b[Aa]\s*[).]\s+/)
      if (ilk > 0) { su.soru = [s[2].slice(0, ilk)]; sikEkle(su, s[2].slice(ilk)) }
      continue
    }
    if (!su) continue
    if (/^\(?[A-Ea-e]\s*[).]\s+/.test(satir)) sikEkle(su, satir)
    else if (su.sec.length) su.sec[su.sec.length - 1].metin += ' ' + satir // şıkkın alt satırı
    else su.soru.push(satir)
  }
  function sikEkle(h: Ham, satir: string) {
    const yer = [...satir.matchAll(SIK)]
    yer.forEach((m, i) => {
      const bas = (m.index ?? 0) + m[0].length
      const son = i + 1 < yer.length ? yer[i + 1].index : satir.length
      const metin = temiz(satir.slice(bas, son))
      if (metin) h.sec.push({ harf: m[1].toUpperCase(), metin })
    })
  }

  return ham
    .map((h): (OdevSoru & { satir: number }) | null => {
      const soru = temiz(h.soru.join(' '))
      if (soru.length < 3) return null
      const kaynak = h.cevap ?? anahtar.get(h.no)
      if (h.sec.length >= 2) {
        const secenekler = h.sec.map((x) => x.metin)
        let dogru: number | undefined
        if (kaynak) {
          const harf = kaynak.match(/^\(?([A-Ea-e])\)?\b/)?.[1]?.toUpperCase()
          const i = harf ? h.sec.findIndex((x) => x.harf === harf) : secenekler.findIndex((x) => x.toLocaleLowerCase('tr') === kaynak.toLocaleLowerCase('tr'))
          if (i >= 0) dogru = i
        }
        return { soru, secenekler, dogru, satir: h.satir }
      }
      return { soru, cevap: kaynak, satir: h.satir }
    })
    .filter((x): x is OdevSoru & { satir: number } => !!x)
}

/** yazmalı cevap karşılaştırması: büyük-küçük harf, noktalama ve boşluk farkı sayılmaz */
export const cevapEsit = (a: string, b: string) => {
  const n = (s: string) => s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  return n(a) === n(b)
}

/** soru soru durum: '1' doğru, '0' yanlış, '-' otomatik puanlanmayan soru */
export function soruDurum(o: Odev, cevaplar: (number | string | null)[]): string {
  return o.sorular
    .map((s, i) => {
      const c = cevaplar[i]
      if (s.secenekler && s.dogru !== undefined) return c === s.dogru ? '1' : '0'
      if (!s.secenekler && s.cevap) return typeof c === 'string' && cevapEsit(c, s.cevap) ? '1' : '0'
      return '-'
    })
    .join('')
}
/** yanlış yapılan soruların sıra numaraları (0'dan) */
export const yanlislar = (o: Odev, cevaplar: (number | string | null)[]) => [...soruDurum(o, cevaplar)].flatMap((c, i) => (c === '0' ? [i] : []))

export function puanla(o: Odev, cevaplar: (number | string | null)[]): OdevSonuc {
  let dogru = 0, puanlanan = 0
  o.sorular.forEach((s, i) => {
    const c = cevaplar[i]
    if (s.secenekler && s.dogru !== undefined) { puanlanan++; if (c === s.dogru) dogru++ }
    else if (!s.secenekler && s.cevap) { puanlanan++; if (typeof c === 'string' && cevapEsit(c, s.cevap)) dogru++ }
  })
  return { tarih: new Date().toISOString(), dogru, puanlanan, cevaplar }
}

/* ---------------------------------------------------------------- paylaşım: dosya ve bağlantı */
const b64 = {
  kodla: (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
  coz: (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))),
}
export const odevKodla = (o: Odev) => b64.kodla(JSON.stringify(o))
/** dışarıdan gelen ödev verisini doğrular (yalnızca beklenen alanlar alınır; metinler kısaltılır) */
export function odevCoz(veri: string): Odev | null {
  try {
    const j = JSON.parse(veri.trim().startsWith('{') ? veri : b64.coz(veri.trim())) as Partial<Odev>
    if (!j || typeof j.id !== 'string' || !Array.isArray(j.sorular) || !j.sorular.length) return null
    const kes = (s: unknown, n: number) => (typeof s === 'string' ? s.slice(0, n) : '')
    const sorular = j.sorular.slice(0, 60).map((s): OdevSoru => {
      const sec = Array.isArray(s.secenekler) ? s.secenekler.slice(0, 5).map((x) => kes(x, 200)).filter(Boolean) : undefined
      return { soru: kes(s.soru, 600), secenekler: sec && sec.length >= 2 ? sec : undefined, dogru: typeof s.dogru === 'number' && sec && s.dogru >= 0 && s.dogru < sec.length ? s.dogru : undefined, cevap: s.cevap ? kes(s.cevap, 200) : undefined, gorsel: gorselGecerli(s.gorsel) ? s.gorsel : undefined }
    }).map((s, i) => (s.gorsel && !s.soru ? { ...s, soru: `${i + 1}. soru (resimde)` } : s)).filter((s) => s.soru)
    if (!sorular.length) return null
    return { id: kes(j.id, 40), baslik: kes(j.baslik, 80) || 'Ödev', ogretmen: kes(j.ogretmen, 40), ogrenciler: Array.isArray(j.ogrenciler) ? j.ogrenciler.slice(0, 60).map((x) => kes(x, 40)).filter(Boolean) : [], tarih: kes(j.tarih, 30) || new Date().toISOString(), son: typeof j.son === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(j.son) ? j.son : undefined, not: kes(j.not, 200).trim() || undefined, sorular }
  } catch {
    return null
  }
}

/** yalnızca küçük, gömülü resim kabul edilir (dış adres, betik vb. olamaz) */
export const gorselGecerli = (g: unknown): g is string => typeof g === 'string' && g.length <= 400_000 && g.startsWith('data:image/') && ['jpeg', 'png', 'webp'].some((t) => g.startsWith(`data:image/${t};base64,`))
