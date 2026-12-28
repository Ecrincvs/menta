/**
 * Ek soru bankalarını yükler ve oyun üreticilerine bağlar.
 * Her banka dosyası tek sınıf içindir; buradaki her şey sınıfa göre süzülür (sınıflar karışmaz).
 */
import { C, fromBank, type BankItem, type Gen } from '../generators/helpers'
import type { Banka, Ders, EkSoru } from './tip'
import type { Question } from '../../games/quiz/types'
import type { OyunTuru } from '../oyunTuru'

const moduller = import.meta.glob<{ default: Banka }>('./*[1-4].ts', { eager: true })
const BANKALAR: Banka[] = Object.values(moduller)
  .map((m) => m.default)
  .filter((b): b is Banka => !!b && Array.isArray(b.sorular))

/** ham sorular: ders + sınıf (+ konu) */
export function ekHam(ders: Ders, sinif: number, konu?: string): EkSoru[] {
  return BANKALAR.filter((b) => b.ders === ders && b.sinif === sinif).flatMap((b) => b.sorular.filter((s) => !konu || s.konu === konu))
}

const onbellek = new Map<string, BankItem[]>()
/** oyun bankası biçiminde (her soru yalnızca kendi sınıfında çıkar) */
export function ekBanka(ders: Ders, konu: string): BankItem[] {
  const k = `${ders}/${konu}`
  let v = onbellek.get(k)
  if (!v) {
    v = BANKALAR.filter((b) => b.ders === ders).flatMap((b) => b.sorular.filter((s) => s.konu === konu).map((s) => C([b.sinif], s.q, s.a, s.w, s.ex, s.img ? { kind: 'image', img: s.img } : undefined)))
    onbellek.set(k, v)
  }
  return v
}

/** Bir üreticiye ek bankayı kat: o sınıfta ek soru varsa `p` olasılıkla bankadan, yoksa eski üreticiden */
export function ekli(base: Gen, ders: Ders, konu: string, p = 0.75): Gen {
  return (rng, grade, level, history) => {
    const ek = ekBanka(ders, konu)
    if (ek.some((b) => b.g.includes(grade)) && rng() < p) return fromBank(ek, rng, grade, level, history)
    return base(rng, grade, level, history)
  }
}

/** oyun kimliği → [ders, konu, bankadan gelme olasılığı] */
export const EK_BAGLANTI: Record<string, [Ders, string, number]> = {
  'trafik-guvenlik': ['hayat', 'trafik', 0.8],
  'saglikli-yasam': ['hayat', 'saglik', 0.65],
  ulkem: ['hayat', 'ulkem', 0.8],
  'doga-cevre': ['hayat', 'doga', 0.8],
  'okul-aile': ['hayat', 'okul', 0.8],
  canlilar: ['fen', 'canlilar', 0.7],
  madde: ['fen', 'madde', 0.7],
  'kuvvet-miknatis': ['fen', 'kuvvet', 0.65],
  elektrik: ['fen', 'elektrik', 0.8],
  dunyamiz: ['fen', 'dunya', 0.8],
  'harita-yon': ['sosyal', 'harita', 0.8],
  ekonomi: ['sosyal', 'ekonomi', 0.6],
  'ortak-miras': ['sosyal', 'miras', 0.8],
  'dijital-vatandas': ['sosyal', 'dijital', 0.6],
  'kelime-hazinesi': ['turkce', 'kelime', 0.7],
  noktalama: ['turkce', 'noktalama', 0.75],
  'deyim-atasozu': ['turkce', 'deyim', 0.75],
  'anlam-dedektifi': ['turkce', 'anlam', 0.75],
}

/* ---------------------------------------------------------------- ada sonu oyunları */
/**
 * Ada (tema / öğrenme alanı / ünite) → o adanın konusuna uyan ek banka etiketleri.
 * Ada sonu oyunu, adadaki etkinliklerin sorularını birebir tekrarlamak yerine ağırlıklı olarak buradan,
 * yani çocuğun o adada henüz görmediği sorulardan beslenir.
 */
const ADA_KONU: Record<string, { ders: Ders; konu: (adaNo: number, sinif: number) => string[] } | undefined> = {
  hayat: { ders: 'hayat', konu: (no) => [['okul'], ['saglik', 'trafik'], ['okul'], ['ulkem'], ['doga'], ['okul']][no - 1] ?? ['okul'] },
  fen: {
    ders: 'fen',
    konu: (no, sinif) =>
      sinif === 4
        ? // 4. sınıf üniteleri: Yer Kabuğu ve Dünya · Besinler · Kuvvet · Madde · Aydınlatma ve Ses · İnsan ve Çevre · Elektrik Devreleri
          ([['dunya'], ['canlilar'], ['kuvvet'], ['madde'], ['elektrik'], ['canlilar', 'dunya'], ['elektrik']][no - 1] ?? ['dunya'])
        : ([['dunya'], ['canlilar'], ['dunya'], ['madde'], ['kuvvet'], ['elektrik'], ['dunya', 'canlilar'], ['canlilar']][no - 1] ?? ['canlilar']),
  },
  turkce: { ders: 'turkce', konu: () => ['kelime', 'noktalama', 'deyim', 'anlam'] },
}

/**
 * Bankası olmayan ders+sınıf için oyun yedekleri (anahtar: `${ders}${sınıf}` ya da adaya özel `${ders}${sınıf}-${adaNo}`). Üreticiler kaydı kurulduktan sonra
 * src/content/generators/index.ts tarafından doldurulur (döngüsel içe aktarma olmasın diye burada boş durur).
 */
export const OYUN_YEDEK: Record<string, Gen[]> = {}

/**
 * Seçmeli soruyu OYUN düzenine çevirir (oyun, etkinlikten farklı oynansın):
 * şıkları karta sığan sorular "Kaşif Koşusu" (koşarak doğru kartı yakala) ya da "Kanat Çırp"
 * (kuşu doğru cevabın aralığından geçir) ya da "Zıpla Geç" (yanlış kutuların üstünden zıpla, doğruya gir) olur.
 * Tür, ada oyununa göre sabittir: bir oyun baştan sona tek türdür.
 */
const ALFABE = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'
/** harf tahmini (adam asmaca türü): cevap tek kelime, 3–10 harf; en az 2 yanlış şık (bkz. HarfTahminView) */
function harfUygun(q: Question): boolean {
  if (q.type !== 'choice' || q.options.length < 3) return false
  // “Hangisi…” sorusu şıklar görünmeden çözülemez
  if (/hangi(si|leri|sinde|sini)/i.test(q.prompt)) return false
  const a = q.options[q.answer]?.label?.trim().toLocaleUpperCase('tr-TR')
  return !!a && a.length >= 3 && a.length <= 10 && [...a].every((c) => ALFABE.includes(c))
}
function balonla(q: Question, tur: OyunTuru = 'kosu'): Question {
  if (q.type !== 'choice' || q.passage || q.layout === 'bubbles' || q.layout === 'kosu' || q.layout === 'kanat' || q.layout === 'zipla' || q.layout === 'harf' || q.layout === 'firlat' || q.layout === 'labirent' || q.layout === 'solucan') return q
  if (q.options.length < 2 || q.options.length > 4 || q.options.some((o) => o.visual)) return q
  if (q.options.some((o) => !o.label && !o.img)) return q
  // şık uzunluğu: koşu kartları dar (≤ 30 karakter); uçuş aralıkları ve zıplama tabelası daha geniştir (≤ 44)
  const enUzun = Math.max(...q.options.map((o) => o.label?.length ?? 0))
  if (enUzun > 44) return q
  if (enUzun > 30) return { ...q, layout: tur === 'kanat' || tur === 'firlat' || tur === 'labirent' || tur === 'solucan' ? tur : 'zipla' }
  // harf tahmini yalnızca tek kelimelik cevaplarda oynanır; uymayan soruda koşuya döner
  if (tur === 'harf') return { ...q, layout: harfUygun(q) ? 'harf' : 'kosu' }
  return { ...q, layout: tur }
}

/**
 * Ada sonu oyunu üreticisi: o sınıfın ek bankasında adanın konusuna uyan soru varsa çoğunlukla onlardan sorar
 * (yeni sorular), kalanında adanın kendi karışımını kullanır. Sınıflar karışmaz (banka sınıfa göre süzülür).
 */
export function oyunCesitle(base: Gen, ders: string, sinif: number, adaNo: number, tur: OyunTuru): Gen {
  const e = ADA_KONU[ders]
  let havuz: BankItem[] | null = null
  return (rng, grade, level, history) => {
    if (e) {
      havuz ??= e.konu(adaNo, sinif).flatMap((k) => ekBanka(e.ders, k)).filter((b) => b.g.includes(sinif as 1))
      if (havuz.length >= 12 && rng() < 0.9) {
        // harf tahmini oyunu tek kelimelik cevap ister: bankadan uygun bir soru çıkana kadar birkaç kez dene
        if (tur === 'harf') {
          for (let d = 0; d < 10; d++) {
            const q = fromBank(havuz, rng, grade, level, history)
            if (harfUygun(q)) return balonla(q, tur)
          }
        }
        return balonla(fromBank(havuz, rng, grade, level, history), tur)
      }
    }
    // bankası olmayan ders/sınıf (ör. 1. sınıf Türkçe): aynı sınıfın farklı türde oyunlarından sor
    const yedek = OYUN_YEDEK[`${ders}${sinif}-${adaNo}`] ?? OYUN_YEDEK[`${ders}${sinif}`]
    if (yedek?.length && rng() < 0.85) {
      const son = history[history.length - 1]
      for (let d = 0; d < 4; d++) {
        const q = yedek[Math.floor(rng() * yedek.length)](rng, grade, level, history)
        if (!son || q.prompt !== son.prompt) return balonla(q, tur)
      }
    }
    return balonla(base(rng, grade, level, history), tur)
  }
}
