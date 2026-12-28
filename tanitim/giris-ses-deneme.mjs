// Ses denemeleri: aynı cümle, farklı ses/model. Var olan dosya yeniden üretilmez. node tanitim/giris-ses-deneme.mjs
import fs from 'node:fs'
const anahtar = fs.readFileSync('.env', 'utf8').match(/^ELEVENLABS_API_KEY=(.*)$/m)[1].trim().replace(/^["']|["']$/g, ''), h = { 'xi-api-key': anahtar }
const m = await (await fetch('https://api.elevenlabs.io/v1/models', { headers: h })).json()
m.filter((x) => x.can_do_text_to_speech).forEach((x) => console.log(x.model_id, '|', x.name, '| çarpan', JSON.stringify(x.model_rates ?? x.token_cost_factor), '| tr', x.languages?.some((l) => l.language_id === 'tr')))
const G = 'bGmbiluBMaeupKCFxoOk', g = 'Aslında çocuklar öğrenmeyi sever. Yeter ki öğrenmek, onlara göre olsun! MentaDers, ilkokul çocuklarının derse severek başlaması için tasarlandı.'
const t = "Merhaba, ben Menta! Çocuğunuz ders çalışırken sıkılıyor mu? Size MentaDers'i anlatalım!"
const L = [['gulsu-v4hq', G, 'eleven_v4_hq', g], ['gulsu-v2', G, 'eleven_multilingual_v2', g], ...[['ezgi', 'BMRQG4PIovkwKTk46STk'], ['gamze', 'Hr3W7yWIljG9YBJn39oK'], ['caglayan', 'sJ0xHHPzz1LOio4QNlB0'], ['gozde', 'rtnDjO8siSxeTEeTVczO']].map(([a, i]) => ['tilki-' + a, i, 'eleven_v4_hq', t])]
const K = 'tanitim/ses/deneme'; fs.mkdirSync(K, { recursive: true })
await Promise.all(L.map(async ([ad, ses, model, text]) => {
  if (fs.existsSync(`${K}/${ad}.mp3`)) return
  for (const md of [model, 'eleven_multilingual_v2']) {
    for (const bicim of ['mp3_44100_192', 'mp3_44100_128']) {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ses}?output_format=${bicim}`, { method: 'POST', headers: { ...h, 'content-type': 'application/json' }, body: JSON.stringify({ text, model_id: md, voice_settings: { stability: 0.45, similarity_boost: 0.85, use_speaker_boost: true } }) })
      if (r.ok) { fs.writeFileSync(`${K}/${ad}.mp3`, Buffer.from(await r.arrayBuffer())); console.log(ad, md, bicim, 'kredi', r.headers.get('character-cost')); return }
      console.log(ad, md, bicim, r.status, (await r.text()).slice(0, 220))
    }
  }
}))
