/**
 * ELEVENLABS SESLENDİRME — Vite sunucu eklentisi (yalnızca sunucu tarafı; anahtar tarayıcıya hiç gitmez).
 *
 * Nasıl çalışır:
 *  - Uygulama bir cümleyi seslendirmek isteyince önce hazır dosyaya bakar: public/assets/ses/<anahtar>.mp3
 *  - Dosya yoksa ve ÜRETİM AÇIKSA buradaki /api/ses ucu ElevenLabs'ten o cümleyi BİR KEZ üretir, dosyaya yazar.
 *    Aynı cümle bir daha asla ücretlendirilmez; dosyalar derlemeye (dist) de girer.
 *  - Üretim varsayılan olarak KAPALIDIR: .env içinde ELEVENLABS_SES_BUTCE (karakter sayısı) verilmedikçe
 *    hiçbir istek ElevenLabs'e gitmez, kredi harcanmaz. Bütçe dolunca üretim kendiliğinden durur.
 *
 * .env (git'e girmez):
 *   ELEVENLABS_API_KEY=...            (onboard init yazdı)
 *   ELEVENLABS_SES_BUTCE=0            harcanabilecek en çok karakter (0/boş: üretim kapalı)
 *   ELEVENLABS_SES_ID=fM0UmX0B08tG6kSsMe7F   (isteğe bağlı; varsayılan aşağıda)
 *   ELEVENLABS_MODEL=eleven_v4        (isteğe bağlı)
 */
import fs from 'node:fs'
import path from 'node:path'
import { Readable } from 'node:stream'
import { loadEnv } from 'vite'

/** Uygulamanın sesi: "Sevimino – Best Turkish Female" (kullanıcının seçtiği ses) */
export const VARSAYILAN_SES = 'fM0UmX0B08tG6kSsMe7F'
const EN_UZUN = 320 // tek istekte en çok karakter

/** src/audio/speech.ts içindeki `sesAnahtari` ile BİREBİR aynı olmalı */
export function sesAnahtari(metin) {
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

export function elevenlabsSes() {
  let env = {}
  const KLASOR = path.resolve('public/assets/ses')
  const LISTE = path.join(KLASOR, 'liste.json')
  const oku = () => {
    try {
      return JSON.parse(fs.readFileSync(LISTE, 'utf8'))
    } catch {
      return { ses: null, harcanan: 0, dosyalar: {} }
    }
  }
  const ayar = () => ({
    anahtar: env.ELEVENLABS_API_KEY || '',
    ses: env.ELEVENLABS_SES_ID || VARSAYILAN_SES,
    model: env.ELEVENLABS_MODEL || 'eleven_v4',
    butce: Math.max(0, Number(env.ELEVENLABS_SES_BUTCE || 0) || 0),
  })
  let sira = Promise.resolve() // üretimler tek tek (bütçe sayımı yarışmasın)

  async function uret(metin) {
    const a = ayar()
    const temiz = metin.trim().replace(/\s+/g, ' ')
    const k = sesAnahtari(temiz)
    const dosya = path.join(KLASOR, `${k}.mp3`)
    const liste = oku()
    if (fs.existsSync(dosya) && liste.dosyalar[k]) return { durum: 200, govde: { anahtar: k, hazir: true } }
    if (!a.anahtar || !a.butce) return { durum: 403, govde: { hata: 'uretim-kapali' } }
    if (!temiz || temiz.length > EN_UZUN) return { durum: 400, govde: { hata: 'metin-uzunlugu' } }
    if (liste.harcanan + temiz.length > a.butce) return { durum: 402, govde: { hata: 'butce-doldu', harcanan: liste.harcanan, butce: a.butce } }
    const { ElevenLabsClient } = await import('@elevenlabs/elevenlabs-js')
    const client = new ElevenLabsClient({ apiKey: a.anahtar })
    // çocuklara yönelik: en kararlı (en az ifadeli) okuma; duygu/üslup katılmaz
    const istek = { text: temiz, modelId: a.model, languageCode: 'tr' }
    let audio
    try {
      audio = await client.textToSpeech.convert(a.ses, { ...istek, voiceSettings: { stability: 1, style: 0, similarityBoost: 0.8 } })
    } catch {
      audio = await client.textToSpeech.convert(a.ses, istek)
    }
    fs.mkdirSync(KLASOR, { recursive: true })
    const parcalar = []
    for await (const p of Readable.fromWeb(audio)) parcalar.push(p)
    fs.writeFileSync(dosya, Buffer.concat(parcalar))
    const yeni = oku()
    yeni.ses = a.ses
    yeni.harcanan = (yeni.harcanan || 0) + temiz.length
    yeni.dosyalar[k] = { m: temiz, k: temiz.length }
    fs.writeFileSync(LISTE, JSON.stringify(yeni, null, 1))
    return { durum: 200, govde: { anahtar: k, hazir: true, harcanan: yeni.harcanan } }
  }

  const bagla = (server) => {
    server.middlewares.use('/api/ses', async (req, res) => {
      const yaz = (durum, govde) => {
        res.statusCode = durum
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(JSON.stringify(govde))
      }
      try {
        // yeni üretilen dosyayı doğrudan diskten sun (Vite, public klasörüne sonradan eklenen dosyayı hemen sunmuyor)
        const dosyaAdi = (req.url ?? '').match(/^\/dosya\/([0-9a-f]{16})\.mp3/)
        if (req.method === 'GET' && dosyaAdi) {
          const yol = path.join(KLASOR, dosyaAdi[1] + '.mp3')
          if (!fs.existsSync(yol)) return yaz(404, { hata: 'yok' })
          const veri = fs.readFileSync(yol)
          res.statusCode = 200
          res.setHeader('Content-Type', 'audio/mpeg')
          res.setHeader('Content-Length', veri.length)
          res.setHeader('Cache-Control', 'no-cache')
          return res.end(veri)
        }
        if (req.method === 'GET') {
          const a = ayar()
          const l = oku()
          return yaz(200, { uretim: !!(a.anahtar && a.butce && l.harcanan < a.butce), butce: a.butce, harcanan: l.harcanan || 0, ses: a.ses, model: a.model })
        }
        if (req.method !== 'POST') return yaz(405, { hata: 'yontem' })
        let ham = ''
        for await (const p of req) {
          ham += p
          if (ham.length > 4000) return yaz(413, { hata: 'cok-buyuk' })
        }
        const metin = String(JSON.parse(ham || '{}').metin ?? '')
        const sonuc = await (sira = sira.then(() => uret(metin), () => uret(metin)))
        yaz(sonuc.durum, sonuc.govde)
      } catch (e) {
        yaz(502, { hata: 'elevenlabs', ayrinti: String(e?.message ?? e).slice(0, 200) })
      }
    })
  }

  return {
    name: 'minik-kasifler-elevenlabs-ses',
    config(_c, { mode }) {
      env = loadEnv(mode, process.cwd(), '') // ön eksiz: yalnızca sunucu tarafında kalır (VITE_ değil)
    },
    configureServer: bagla,
    configurePreviewServer: bagla,
  }
}
