/**
 * HAFTALIK ÇALIŞMA PLANI (saf, yapay zekâ yok): çocuğun sınıfına ve zorlandığı konulara göre pazartesi–cuma,
 * her güne bir konu; eksik kapatma günü en çok 30 dakika. Süre, etkinliklerin soru sayısından ve çocuğun hızından hesaplanır. Plan hafta başında bir kez kurulur, hafta boyunca değişmez.
 * Konu başarısı = konuda yapılan etkinliklerin son doğruluklarının ortalaması.
 */
import { GAMES, gameById, themeFor } from '../content/games'
import { TUR_SORU, UZUN_TUR } from '../content/ek15/tur'
import { TUR_UZUNLUK } from '../content/ek15/turUzunluk'
import { LETTER_ORDER } from '../content/letters'
import { SUBJECTS } from '../content/subjects'
import type { GameMeta, Grade, SubjectId } from '../content/types'

/** bir günde en çok bu kadar etkinlik */
export const GUN_ETKINLIK = 6
/** plan kuralı değişince artar: eski kuralla kurulmuş plan yeniden kurulur */
export const PLAN_SURUM = 2
/** başarı sınırları: en az %80 iyi, %60–79 orta, altı geliştirilmeli */
export const IYI = 0.8
export const ORTA = 0.6
/** o günün planı bitince alınan çiçek */
export const PLAN_ODUL = 10

export type PlanTuru = 'eksik' | 'pekistir' | 'yeni'
export interface PlanGunu { ders: SubjectId; konu: string; tur: PlanTuru; etkinlikler: string[]; dk: number }
export interface HaftaPlani { surum: number; /** haftanın pazartesisi (YYYY-AA-GG) */ hafta: string; sinif: Grade; gunler: PlanGunu[]; /** bu hafta plandan yapılan etkinlikler */ biten: string[]; /** haftanın başarı hedefi (yüzde); hafta içinde değişmez */ hedef: number }
export interface Konu { ders: SubjectId; ad: string; /** 0–1; hiç etkinlik yapılmadıysa null */ basari: number | null; oyunlar: GameMeta[] }
export interface PlanGirdisi { sinif: Grade; gameResults: Record<string, { lastAccuracy: number }>; sessions: { gameId: string; seconds: number }[]; letterIdx: number; /** konu tarama testinde zayıf çıkan konuların etkinlikleri → doğru oranı */ zayif?: Record<string, number> }

/** "4. Tema · Kesirler" → "Kesirler" */
export const konuAdi = (tema: string) => tema.replace(/^\d+\. (Tema|Ünite|Öğrenme Alanı|Grup) · /, (_, t) => (t === 'Grup' ? 'Harfler: ' : ''))

export const DERS_ADI: Record<SubjectId, string> = { turkce: 'Türkçe', matematik: 'Matematik', hayat: 'Hayat Bilgisi', fen: 'Fen Bilimleri', tarih: 'Sosyal Bilgiler' }

const harfi = (id: string) => (id.startsWith('oy-') ? id.split('-')[1] : null)
/** sırası gelmiş mi: 1. sınıfta henüz öğrenilmeyen harfin etkinliği plana girmez */
const sirasiGeldi = (g: GameMeta, sinif: Grade, letterIdx: number) => {
  const h = harfi(g.id)
  if (h) return LETTER_ORDER.indexOf(h) <= letterIdx + 1
  // 5–8. temaların metinleri okuma yazma bitince gelir
  if (sinif === 1 && g.id.startsWith('ty1-')) return letterIdx >= LETTER_ORDER.length - 1
  return sinif !== 1 || !g.minLetter || LETTER_ORDER.indexOf(g.minLetter) <= letterIdx
}

export function konular({ sinif, gameResults, zayif = {} }: Pick<PlanGirdisi, 'sinif' | 'gameResults' | 'zayif'>): Konu[] {
  const m = new Map<string, Konu>()
  // önce yolların konuları (kitap sırası), sonra serbest oyunlar aynı adlı konuya eklenir
  for (const gizli of [true, false])
    for (const g of GAMES) {
      if (!!g.hidden !== gizli || !g.available || !g.grades.includes(sinif)) continue
      const ad = konuAdi(themeFor(g, sinif)), k = `${g.subject}|${ad}`
      if (!ad) continue
      if (!m.has(k)) m.set(k, { ders: g.subject, ad, basari: null, oyunlar: [] })
      m.get(k)!.oyunlar.push(g)
    }
  for (const k of m.values()) {
    const s = k.oyunlar.flatMap((g) => gameResults[g.id]?.lastAccuracy ?? [])
    if (s.length) k.basari = s.reduce((a, x) => a + x, 0) / s.length
    // testte zayıf çıkan konu, etkinlikleri iyi görünse de eksik sayılır
    const z = k.oyunlar.flatMap((g) => zayif[g.id] ?? [])
    if (z.length) k.basari = Math.min(k.basari ?? 1, z.reduce((a, x) => a + x, 0) / z.length)
  }
  return [...m.values()]
}

export function konuDurumu(liste: Konu[]) {
  const olan = liste.filter((k): k is Konu & { basari: number } => k.basari !== null)
  return {
    genel: olan.length ? olan.reduce((a, k) => a + k.basari, 0) / olan.length : null,
    iyi: olan.filter((k) => k.basari >= IYI).length,
    orta: olan.filter((k) => k.basari >= ORTA && k.basari < IYI).length,
    gelistir: olan.filter((k) => k.basari < ORTA).length,
    /** en zorlanılandan başlayarak */
    eksikler: olan.filter((k) => k.basari < IYI).sort((a, b) => a.basari - b.basari),
  }
}

/** günün süresi (dakika): eksik kapatma en çok 30, tekrar 25, yeni konu 20 */
export const GUN_DK: Record<PlanTuru, number> = { eksik: 30, pekistir: 25, yeni: 20 }
/** soru başına saniye (okuma, düşünme ve sesli yönerge dâhil): kayıt azken sınıfa göre */
const SORU_SN: Record<Grade, number> = { 1: 35, 2: 30, 3: 35, 4: 40 }
/** etkinliğin açılışı ve sonuç ekranı */
const GIRIS_SN = 45
/** turdaki soru sayısı; az turlu olanlar (hafıza, bulmaca) soru değil oyundur, bir turu daha uzun sürer */
const soruSayisi = (g: GameMeta, sinif: Grade) => {
  const n = g.total ?? 6
  return n <= 3 ? n * 2 : Math.min(TUR_UZUNLUK[g.id] ?? TUR_SORU, UZUN_TUR.includes(sinif) && !/-oyun/.test(g.id) ? TUR_SORU : n)
}
/** çocuğun soru başına süresi: son 20 oturumdan (15–60 sn); 5 oturumdan azsa sınıf ortalaması */
export function soruHizi(sessions: PlanGirdisi['sessions'], sinif: Grade) {
  const s = sessions.slice(-20).flatMap((x) => { const g = gameById(x.gameId); return g && x.seconds > 20 ? [x.seconds / soruSayisi(g, sinif)] : [] })
  return s.length < 5 ? SORU_SN[sinif] : Math.min(60, Math.max(15, s.reduce((a, x) => a + x, 0) / s.length))
}
export const etkinlikDk = (g: GameMeta, sinif: Grade, hiz: number) => (soruSayisi(g, sinif) * hiz + GIRIS_SN) / 60

/** konudan etkinlik seçer: önce zorlanılanlar, sonra sıradaki yeni etkinlikler */
function sec(k: Konu, g: PlanGirdisi, kullanilan: Set<string>, hiz: number, enCokDk: number): { idler: string[]; dk: number } {
  const uygun = k.oyunlar.filter((x) => !kullanilan.has(x.id) && sirasiGeldi(x, g.sinif, g.letterIdx))
  const puan = (x: GameMeta) => g.zayif?.[x.id] ?? g.gameResults[x.id]?.lastAccuracy
  const zor = uygun.filter((x) => (puan(x) ?? 1) < IYI).sort((a, b) => puan(a)! - puan(b)!)
  const idler: string[] = []
  let dk = 0
  for (const x of [...zor, ...uygun.filter((x) => puan(x) === undefined)]) {
    const s = etkinlikDk(x, g.sinif, hiz)
    if (idler.length === GUN_ETKINLIK || (idler.length && dk + s > enCokDk)) break
    idler.push(x.id)
    dk += s
  }
  return { idler, dk: Math.min(enCokDk, Math.max(5, Math.round(dk / 5) * 5)) }
}

export function planKur(hafta: string, g: PlanGirdisi): HaftaPlani {
  const liste = konular(g)
  const durum = konuDurumu(liste)
  const dersler = SUBJECTS.filter((s) => s.grades.includes(g.sinif)).map((s) => s.id)
  const kullanilan = new Set<string>()
  const hiz = soruHizi(g.sessions, g.sinif)
  const gunler: PlanGunu[] = []
  const sayi = (d: SubjectId) => gunler.filter((x) => x.ders === d).length
  const ekle = (k: Konu, tur: PlanTuru) => {
    const { idler: e, dk } = sec(k, g, kullanilan, hiz, GUN_DK[tur])
    if (!e.length) return false
    e.forEach((x) => kullanilan.add(x))
    gunler.push({ ders: k.ders, konu: k.ad, tur, etkinlikler: e, dk })
    return true
  }
  // en çok 3 gün eksik konulara; bir ders haftada en çok 2 gün
  for (const k of durum.eksikler) {
    if (gunler.length >= 3) break
    if (sayi(k.ders) < 2) ekle(k, k.basari! < ORTA ? 'eksik' : 'pekistir')
  }
  // kalan günler: en az çalışılacak dersten başlayarak sıradaki yeni konu
  const kalan = new Set(dersler)
  while (gunler.length < 5 && kalan.size) {
    const d = [...kalan].sort((a, b) => sayi(a) - sayi(b))[0]
    const aday = liste.filter((k) => k.ders === d && k.oyunlar.some((x) => !g.gameResults[x.id]))
    // 1. sınıfta önce okuma yazma: sıradaki harf
    const harf = LETTER_ORDER[g.letterIdx + 1]
    const sirali = d === 'turkce' && g.sinif === 1 && harf ? [...aday].sort((a, b) => Number(b.oyunlar.some((x) => harfi(x.id) === harf)) - Number(a.oyunlar.some((x) => harfi(x.id) === harf))) : aday
    if (!sirali.some((k) => ekle(k, k.basari !== null && k.basari < IYI ? 'pekistir' : 'yeni'))) kalan.delete(d)
  }
  return { surum: PLAN_SURUM, hafta, sinif: g.sinif, gunler: arala(gunler), biten: [], hedef: (durum.genel ?? 0) >= 0.8 ? 90 : 80 }
}

/** aynı ders art arda iki gün gelmesin (olabildiğince); en zorlanılan konu haftanın başında kalır */
function arala(l: PlanGunu[]): PlanGunu[] {
  const kalan = [...l], sonuc: PlanGunu[] = []
  while (kalan.length) {
    const son = sonuc.at(-1)?.ders
    const say = (d: SubjectId) => kalan.filter((x) => x.ders === d).length
    let i = kalan.findIndex((x) => x.ders !== son && say(x.ders) > kalan.length / 2)
    if (i < 0) i = kalan.findIndex((x) => x.ders !== son)
    sonuc.push(...kalan.splice(Math.max(0, i), 1))
  }
  return sonuc
}

/** etkinlik bitince: o haftanın planında varsa işaretlenir */
export function planIsle(planlar: HaftaPlani[], gameId: string, hafta: string): HaftaPlani[] {
  if (!planlar.some((p) => p.hafta === hafta && !p.biten.includes(gameId) && p.gunler.some((g) => g.etkinlikler.includes(gameId)))) return planlar
  return planlar.map((p) => (p.hafta === hafta ? { ...p, biten: [...p.biten, gameId] } : p))
}

export const planBul = (planlar: HaftaPlani[], hafta: string, sinif: Grade | null) => planlar.find((p) => p.surum === PLAN_SURUM && p.hafta === hafta && p.sinif === sinif)
/** en çok son 6 hafta saklanır */
export const planEkle = (planlar: HaftaPlani[], p: HaftaPlani) => [...planlar.filter((x) => x.hafta !== p.hafta), p].sort((a, b) => a.hafta.localeCompare(b.hafta)).slice(-6)
export const gunBitti = (p: HaftaPlani, i: number) => p.gunler[i].etkinlikler.every((e) => p.biten.includes(e))
export const siradakiEtkinlik = (p: HaftaPlani, i: number) => p.gunler[i].etkinlikler.find((e) => !p.biten.includes(e) && gameById(e)) ?? p.gunler[i].etkinlikler[0]

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
/** "21 – 27 Aralık", "28 Aralık – 3 Ocak" */
export function haftaYazi(hafta: string) {
  const a = new Date(`${hafta}T00:00:00Z`), b = new Date(a.getTime() + 6 * 86400_000)
  const ay = (d: Date) => AYLAR[d.getUTCMonth()]
  return `${a.getUTCDate()}${ay(a) === ay(b) ? '' : ` ${ay(a)}`} – ${b.getUTCDate()} ${ay(b)}`
}

/** haftanın pazartesi günü (UTC, oturum tarihleriyle aynı biçim) */
export function haftaBasi(d = new Date()) {
  const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
  x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7))
  return x.toISOString().slice(0, 10)
}
