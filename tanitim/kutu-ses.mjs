// Soru Kutusu reels anlatımı (ElevenLabs, Türkçe kadın sesi). Dosya varsa yeniden üretilmez (kredi harcanmaz).
import fs from 'node:fs'
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((s) => s.includes('=')).map((s) => [s.slice(0, s.indexOf('=')).trim(), s.slice(s.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const SES = 'bGmbiluBMaeupKCFxoOk' // Gülsu Çağıran: enerjik, reklam
const METIN = `[curious] Çocuğunuz bir soruyu yanlış yaptı... Peki, sonra ne oluyor?
[excited] MentaDers'te o soru kaybolmuyor, doğruca Soru Kutusu'na düşüyor!
Testi başlatıyor ve... bu kez benzeri geliyor! Sayılar farklı, ezber yok!
Bir doğru! [excited] Bir doğru daha! Ve o soru, artık kutudan çıktı!
Hangi derste zorlandıysa, hepsi aynı kutuda!
[happy] Yanlışlar öğrenmeye dönüşsün. MentaDers nokta com!`
const cikti = 'tanitim/ses/kutu.mp3'
if (!fs.existsSync(cikti)) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${SES}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ text: METIN, model_id: 'eleven_v4', language_code: 'tr', voice_settings: { stability: 0.4, similarity_boost: 0.8 } }) })
  if (!r.ok) { console.log(r.status, (await r.text()).slice(0, 400)); process.exit(1) }
  const j = await r.json(); fs.writeFileSync(cikti, Buffer.from(j.audio_base64, 'base64')); fs.writeFileSync('tanitim/ses/kutu.json', JSON.stringify(j.alignment)); console.log('üretildi', METIN.length, 'karakter', r.headers.get('character-cost'))
}
const a = JSON.parse(fs.readFileSync('tanitim/ses/kutu.json')); let k = '', b = 0
a.characters.forEach((c, i) => { if (!k) b = a.character_start_times_seconds[i]; if (/\s/.test(c)) { if (k) console.log(b.toFixed(2), a.character_end_times_seconds[i - 1].toFixed(2), k); k = '' } else k += c }); console.log(b.toFixed(2), k)
