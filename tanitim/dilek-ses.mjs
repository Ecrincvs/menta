// "4 dilek" reels anlatımı (ElevenLabs, enerjik Türkçe kadın sesi). Dosya varsa yeniden üretilmez (kredi harcanmaz).
import fs from 'node:fs'
const env = Object.fromEntries(fs.readFileSync('.env', 'utf8').split(/\r?\n/).filter((s) => s.includes('=')).map((s) => [s.slice(0, s.indexOf('=')).trim(), s.slice(s.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]))
const SES = 'bGmbiluBMaeupKCFxoOk' // Gülsu Çağıran: enerjik, reklam
const METIN = `[excited] Keşke ders çalışırken odaklansa!
Keşke matematiği sevse!
Keşke yanlışlarından öğrense!
Keşke "bir soru daha" dese!
[excited] İşte bu dilekler için MentaDers'i hazırladık!
Önce Çalışma Planım! Zorlandığı konuları öne alır, pazartesiden cumaya haftasını hazırlar.
[happy] Sonra dersler! Türkçe, matematik, hayat bilgisi... Her konu bir yol, her durakta yeni bir etkinlik!
Yanlış mı yaptı? Soru, Soru Kutusu'na düşer, benzeri yeniden karşısına çıkar.
[excited] Ada bitti mi? Oyun zamanı! Labirent, Zıpla Geç, Solucan... Oynarken tekrar eder!
Menta Lab'da da tam yirmi deney var!
[happy] MentaDers: Öğrenirken eğlen! Hemen mentaders nokta com'a gir!`
const cikti = 'tanitim/ses/dilek.mp3'
if (!fs.existsSync(cikti)) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${SES}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ text: METIN, model_id: 'eleven_v4', language_code: 'tr', voice_settings: { stability: 0.4, similarity_boost: 0.8 } }) })
  if (!r.ok) { console.log(r.status, (await r.text()).slice(0, 400)); process.exit(1) }
  const j = await r.json(); fs.writeFileSync(cikti, Buffer.from(j.audio_base64, 'base64')); fs.writeFileSync('tanitim/ses/dilek.json', JSON.stringify(j.alignment)); console.log('üretildi', METIN.length, 'karakter, maliyet', r.headers.get('character-cost'))
}
const a = JSON.parse(fs.readFileSync('tanitim/ses/dilek.json')); let k = '', b = 0
a.characters.forEach((c, i) => { if (!k) b = a.character_start_times_seconds[i]; if (/\s/.test(c)) { if (k) console.log(b.toFixed(2), a.character_end_times_seconds[i - 1].toFixed(2), k); k = '' } else k += c }); console.log(b.toFixed(2), a.character_end_times_seconds.at(-1), k)
