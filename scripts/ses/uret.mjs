/**
 * TOPLU SESLENDİRME — scripts/ses/eksik.json içindeki cümleleri (öncelik sırasıyla) geliştirme sunucusuna ürettirir.
 * Önce:  npx vite-node scripts/ses/envanter.ts --ders=turkce --yaz      (eksikleri sayar, kredi harcamaz)
 * Sonra: geliştirme sunucusu açıkken   node scripts/ses/uret.mjs [en çok karakter]
 * Harcama sınırı iki yerde durur: buradaki "en çok karakter" ve sunucunun .env → ELEVENLABS_SES_BUTCE bütçesi.
 */
import fs from 'node:fs'
const URL_ = process.env.URL ?? 'http://localhost:5173'
const sinir = Number(process.argv[2] ?? 0)
if (!sinir) { console.log('kullanım: node scripts/ses/uret.mjs <en çok karakter>'); process.exit(1) }
const liste = JSON.parse(fs.readFileSync('scripts/ses/eksik.json', 'utf8'))
let harcanan = 0, uretilen = 0, hata = 0
for (const { m } of liste) {
  if (harcanan + m.length > sinir) break
  const r = await fetch(`${URL_}/api/ses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ metin: m }) }).catch(() => null)
  const j = r ? await r.json().catch(() => ({})) : {}
  if (r?.ok) { if (!j.hazir || j.harcanan) { harcanan += m.length; uretilen++ } }
  else if (r?.status === 402 || r?.status === 403) { console.log('durdu:', j.hata); break }
  else { hata++; console.log('hata', r?.status, m.slice(0, 40)); if (hata > 8) break }
  if (uretilen && uretilen % 100 === 0) console.log(`${uretilen} cümle, ${harcanan} karakter`)
}
console.log(`BİTTİ: ${uretilen} cümle üretildi, ${harcanan} karakter harcandı, hata ${hata}`)
