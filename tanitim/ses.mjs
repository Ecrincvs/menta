// Tanıtım videosu anlatımı: uygulamanın kendi sesiyle (ElevenLabs). Var olan dosya yeniden üretilmez (kredi harcanmaz).
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((s) => s.includes('=')).map((s) => [s.slice(0, s.indexOf('=')).trim(), s.slice(s.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const liste = JSON.parse(fs.readFileSync('public/assets/ses/liste.json', 'utf8'))
const SES = env.ELEVENLABS_SES_ID || liste.ses || 'fM0UmX0B08tG6kSsMe7F'
import { SATIRLAR as HAM } from './anlatim.mjs'
export const SATIRLAR = HAM.map(([no, , metin]) => [no, metin])
const { ElevenLabsClient } = await import('@elevenlabs/elevenlabs-js')
const client = new ElevenLabsClient({ apiKey: env.ELEVENLABS_API_KEY })
fs.mkdirSync('tanitim/ses2', { recursive: true })
let harcanan = 0
const sureler = {}
for (let i = 0; i < SATIRLAR.length; i++) {
  const [no, metin] = SATIRLAR[i]
  const dosya = `tanitim/ses2/${no}.mp3`
  if (!fs.existsSync(dosya)) {
    const audio = await client.textToSpeech.convert(SES, { text: metin, modelId: 'eleven_v4', languageCode: 'tr', previousText: SATIRLAR[i - 1]?.[1], nextText: SATIRLAR[i + 1]?.[1], voiceSettings: { stability: 0.5, similarityBoost: 0.8 } })
    const p = []
    for await (const c of audio) p.push(Buffer.from(c))
    fs.writeFileSync(dosya, Buffer.concat(p))
    harcanan += metin.length
  }
  sureler[no] = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dosya]).toString().trim())
}
fs.writeFileSync('tanitim/ses2/sureler.json', JSON.stringify(sureler, null, 1))
console.log('harcanan karakter:', harcanan, '| süreler:', JSON.stringify(sureler), '| toplam sn:', Object.values(sureler).reduce((a, b) => a + b, 0).toFixed(1))
