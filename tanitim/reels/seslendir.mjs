// Reels seslendirmesi (ElevenLabs, Meloxia Turkish Pro). Var olan dosya yeniden üretilmez.  node tanitim/reels/seslendir.mjs
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
const K = 'tanitim/reels/ses', SES = 'axtmxCPnqPghs9C5SjJ8'
const key = fs.readFileSync('.env', 'utf8').match(/^ELEVENLABS_API_KEY=(.*)$/m)[1].trim().replace(/^["']|["']$/g, '')
export const SATIR = [
  ['01', 'İki yüzden fazla veli onayladı. Neden Menta Ders?'],
  ['01b', 'Veliler soruyor: Neden Menta Ders?'],
  ['02', 'Bin dokuz yüzden fazla etkinlik. Hepsi sınıfına göre.'],
  ['03', 'Türkçe: ilk heceden atasözlerine.'],
  ['04', 'Matematik: ezber değil, oyun!'],
  ['05', 'Fen: yirmi sanal deney, parmaklarının ucunda.'],
  ['06', 'Ebeveyn panelinde gelişimini adım adım görün.'],
  ['07', 'Anlamadığı konular analiz edilir,'],
  ['08', 'yeniden anlatılır, seviyesine uygun sorular oluşturulur.'],
  ['09', 'Menta Ders. Dersi sevdiren uygulama.'],
]
const { ElevenLabsClient } = await import('@elevenlabs/elevenlabs-js')
const c = new ElevenLabsClient({ apiKey: key })
const sure = {}; let n = 0
for (const [no, text] of SATIR) {
  const f = `${K}/${no}.mp3`
  if (!fs.existsSync(f)) {
    const p = []
    for await (const x of await c.textToSpeech.convert(SES, { text, modelId: 'eleven_v4', languageCode: 'tr', voiceSettings: { stability: 0.45, similarityBoost: 0.8 } })) p.push(Buffer.from(x))
    fs.writeFileSync(f, Buffer.concat(p)); n += text.length
  }
  // baş/son sessizliği at, tempoyu biraz artır
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', f, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.08', '-ar', '44100', '-ac', '1', `${K}/${no}.wav`])
  sure[no] = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${K}/${no}.wav`]).toString()
}
fs.writeFileSync(`${K}/sureler.json`, JSON.stringify(sure, null, 1))
console.log('karakter', n, sure)
