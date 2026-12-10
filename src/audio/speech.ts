/**
 * Sesli yönergeler — uygulamanın TEK sesi ElevenLabs "Sevimino" (Türkçe kadın sesi).
 * Tarayıcının kendi (robotik) sesi hiçbir yerde kullanılmaz.
 *
 * - Hazır dosya: public/assets/ses/<anahtar>.mp3 varsa o çalınır (ücretsiz, derlenmiş sitede de çalışır).
 * - Dosya yoksa ve geliştirme sunucusunda üretim açıksa (scripts/ses/eklenti.mjs, .env → ELEVENLABS_SES_BUTCE)
 *   cümle bir kez üretilip kaydedilir; anahtar hiçbir zaman tarayıcıya gelmez.
 * - Dosya yoksa ve üretilemiyorsa (bütçe doldu, derlenmiş site) sessiz kalınır.
 * - Metinler cümle cümle kaydedilir: aynı cümle hangi metinde geçerse geçsin yalnızca bir kez üretilir.
 *
 * Nerede konuşur: YALNIZCA 1. sınıfın Türkçe bölümünde (Türkçe ders ekranı, Okuma Yazma Yolu, harf adaları,
 * Türkçe temaları yolu ve Türkçe oyunları). Diğer derslerde ve 2–4. sınıflarda ses yoktur.
 */
import { useGame, type Screen } from '../state/store'
import { gameById } from '../content/games'
import { yolBul } from '../content/yollar'

/** Bu ekran Türkçe bölümünde mi? (ses yalnızca burada vardır; hoparlör düğmeleri de yalnızca burada görünür) */
export function sesBolumu(s: Screen): boolean {
  if (s.name === 'okuma-yazma' || s.name === 'harf') return true
  if (s.name === 'subject') return s.subject === 'turkce'
  if (s.name === 'game') return gameById(s.gameId)?.subject === 'turkce'
  if (s.name === 'yol' || s.name === 'ada') return yolBul(s.yol)?.ders === 'turkce'
  return false
}

/** Bu ekranda ses var mı? (1. sınıfın Türkçe bölümü) — hoparlör düğmeleri ve dinleme etkinlikleri buna bakar */
export const useSesli = () => useGame((st) => st.grade === 1 && sesBolumu(st.screen))

/** Harflerin okunuşu: tek harf yanlış okunabildiği için ses değerine yakın okunuş verilir */
export const LETTER_SOUNDS: Record<string, string> = {
  a: 'a', b: 'be', c: 'ce', ç: 'çe', d: 'de', e: 'e', f: 'fe', g: 'ge', ğ: 'yumuşak ge', h: 'he',
  ı: 'ı', i: 'i', j: 'je', k: 'ke', l: 'le', m: 'me', n: 'ne', o: 'o', ö: 'ö', p: 'pe', r: 're',
  s: 'se', ş: 'şe', t: 'te', u: 'u', ü: 'ü', v: 've', y: 'ye', z: 'ze',
}

/** scripts/ses/eklenti.mjs içindeki `sesAnahtari` ile BİREBİR aynı olmalı */
export function sesAnahtari(metin: string) {
  const s = metin.trim().replace(/\s+/g, ' ')
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i)
    h1 = Math.imul(h1 ^ c, 2654435761)
    h2 = Math.imul(h2 ^ c, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')
}

const hazir = new Set<string>() // dosyası bulunan cümle anahtarları
const taze = new Set<string>() // bu oturumda üretilenler: sunucudan doğrudan okunur (statik klasör hemen görmüyor)
let uretimAcik = false // geliştirme sunucusu yeni cümle üretebiliyor mu (bütçe verilmişse)
let calan: HTMLAudioElement | null = null
let sira = 0 // en son istenen konuşma (eski istekler geç gelirse çalınmaz)

if (typeof window !== 'undefined' && typeof fetch !== 'undefined') {
  fetch('/assets/ses/liste.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((j: { dosyalar?: Record<string, unknown> } | null) => Object.keys(j?.dosyalar ?? {}).forEach((k) => hazir.add(k)))
    .catch(() => {})
  // yalnızca geliştirme/önizleme sunucusunda vardır; derlenmiş sitede bu uç yoktur → üretim kapalı
  fetch('/api/ses')
    .then((r) => (r.ok && (r.headers.get('content-type') ?? '').includes('json') ? r.json() : null))
    .then((j: { uretim?: boolean } | null) => (uretimAcik = !!j?.uretim))
    .catch(() => {})
}

/** Seslendirme kullanılabilir mi (hazır dosya var ya da üretim açık) — ayarlar ekranındaki uyarı için */
export const hasTurkishVoice = () => hazir.size > 0 || uretimAcik

/** Bir dosyayı çalar; bitince true, çalınamazsa false döner. Sıra değiştiyse (yeni konuşma başladıysa) çalmaz. */
function dosyaCal(anahtar: string, no: number): Promise<boolean> {
  return new Promise((bitti) => {
    if (no !== sira) return bitti(false)
    const a = new Audio(taze.has(anahtar) ? `/api/ses/dosya/${anahtar}.mp3` : `/assets/ses/${anahtar}.mp3`)
    calan = a
    a.addEventListener('ended', () => bitti(true), { once: true })
    a.addEventListener('error', () => bitti(false), { once: true })
    // Chrome, dosya bitince 'ended'den önce 'pause' da gönderir: yalnızca yarıda kesildiyse (stopSpeaking) false
    a.addEventListener('pause', () => { if (!a.ended && a.currentTime < (a.duration || Infinity) - 0.050) bitti(false) })
    a.play().catch(() => bitti(false))
  })
}

/** Dosyası yoksa (üretim açıksa) ürettirir; hazırsa true. Aynı cümle için tek istek gider. */
const bekleyen = new Map<string, Promise<boolean>>()
function hazirla(metin: string): Promise<boolean> {
  const k = sesAnahtari(metin)
  if (hazir.has(k)) return Promise.resolve(true)
  if (!uretimAcik) return Promise.resolve(false)
  let p = bekleyen.get(k)
  if (!p) {
    p = fetch('/api/ses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ metin }) })
      .then((r) => {
        if (r.status === 402 || r.status === 403) uretimAcik = false // bütçe doldu / kapatıldı: bir daha sorma
        if (r.ok) {
          hazir.add(k)
          taze.add(k)
        }
        return r.ok
      })
      .catch(() => false)
      .finally(() => bekleyen.delete(k))
    bekleyen.set(k, p)
  }
  return p
}

/**
 * Metni cümlelere böler: her cümle AYRI kaydedilir, böylece farklı metinlerde geçen aynı cümle
 * (ör. "Resimlerin adını içinden söyle.") yalnızca bir kez üretilir ve her yerde yeniden kullanılır.
 */
export function cumlelereBol(metin: string): string[] {
  const temiz = metin.trim().replace(/\s+/g, ' ')
  const p = temiz.match(/[^.!?…]+[.!?…]+["”’)]*|[^.!?…]+$/g)?.map((x) => x.trim()).filter(Boolean) ?? []
  return p.length ? p : temiz ? [temiz] : []
}

/**
 * ÇOCUĞA UYGUN SESLENDİRME — metin sese gitmeden önce iki düzeltme yapılır:
 *  1) Tek başına yazılmış ünsüz harfler Türkçe adıyla okunur ("l harfi" → "le harfi"); yoksa ses "el" gibi İngilizce okur.
 *  2) Çok kısa parçalar (tek harf, hece, 3 harfe kadar sözcük: "e.", "ı.", "oh.", "ba.") ASLA tek başına seslendirilmez:
 *     ifadeli ses bunları iç çekme / inleme gibi okuyabiliyor. Kısa parça ya atılır (sonraki cümle zaten söylüyorsa),
 *     ya sonraki cümleyle birleştirilir, ya da yalnızsa kısa bir taşıyıcı cümleye konur ("e sesi.", "Dinle: ba.").
 */
const HARF_ADI = new Set(Object.values(LETTER_SOUNDS))
const harfSayisi = (x: string) => x.replace(/[^\p{L}]/gu, '').length
const yalin = (x: string) => x.replace(/[.!?…"“”’)\s]+$/u, '').trim()
const kacis = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
export function guvenliMetin(metin: string): string[] {
  // 1) tek başına ünsüz harf → Türkçe adı (b → be, l → le, ğ → yumuşak ge)
  const okunur = metin.replace(/(?<![\p{L}\p{N}])([bcçdfgğhjklmnprsştvyzBCÇDFGĞHJKLMNPRSŞTVYZ])(?![\p{L}\p{N}])/gu,(_, h: string) => LETTER_SOUNDS[h.toLocaleLowerCase('tr')] ?? h)
  const parcalar = cumlelereBol(okunur)
  const out: string[] = []
  for (let i = 0; i < parcalar.length; i++) {
    const p = parcalar[i]
    if (harfSayisi(p) > 3) { out.push(p); continue }
    const kisa = yalin(p)
    if (!kisa) continue
    const sonraki = parcalar[i + 1]
    if (sonraki && harfSayisi(sonraki) > 3) {
      // sonraki cümle bu sesi/sözcüğü zaten içeriyorsa kısa parça atılır; içermiyorsa virgülle başına eklenir
      const icerir = new RegExp(`(?<![\\p{L}])${kacis(kisa)}(?![\\p{L}])`, 'iu').test(sonraki)
      parcalar[i + 1] = icerir ? sonraki : `${kisa}, ${sonraki}`
      continue
    }
    out.push(HARF_ADI.has(kisa.toLocaleLowerCase('tr')) ? `${kisa} sesi.` : `Dinle: ${kisa}.`)
  }
  return out
}

async function seslendir(metin: string, no: number) {
  const parcalar = guvenliMetin(metin)
  // metnin tamamı daha önce tek dosya olarak üretildiyse onu çal (yeniden harcama yok) — yalnızca kısa parça içermiyorsa
  if (parcalar.join(' ') === cumlelereBol(metin).join(' ') && hazir.has(sesAnahtari(metin))) return void (await dosyaCal(sesAnahtari(metin), no))
  const hazirlik = parcalar.map((c) => hazirla(c)) // hepsi birden istenir, sırayla çalınır
  for (let i = 0; i < parcalar.length; i++) {
    if (no !== sira) return
    if (!(await hazirlik[i])) continue // üretilemeyen cümle atlanır (sessiz)
    if (!(await dosyaCal(sesAnahtari(parcalar[i]), no))) return
  }
}

/** `rate` ve `pitch` eski tarayıcı sesinden kalma seçeneklerdir; ElevenLabs sesinde kullanılmaz */
export function speak(text: string, opts: { rate?: number; pitch?: number; force?: boolean } = {}) {
  const st = useGame.getState()
  if (st.grade !== 1 || !sesBolumu(st.screen)) return // ses yalnızca 1. sınıfın Türkçe bölümünde
  if (!opts.force && !st.settings.voice) return
  if (!text.trim()) return
  stopSpeaking()
  void seslendir(text, sira)
}

export const speakLetter = (l: string) => speak(LETTER_SOUNDS[l] ?? l, { force: true })

export function stopSpeaking() {
  sira++
  if (calan) {
    calan.pause()
    calan = null
  }
}
