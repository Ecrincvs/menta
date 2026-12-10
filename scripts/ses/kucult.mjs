/**
 * Seslendirme kayıtlarını küçültür (128 kbps → 64 kbps tek kanal mp3; konuşma için yeterli).
 * Kullanım: node scripts/ses/kucult.mjs   — yalnızca 100 kbps üstündeki dosyalara dokunur, yeniden çalıştırmak güvenlidir.
 * Başarısız olan ya da küçülmeyen dosya olduğu gibi kalır.
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const KLASOR = 'public/assets/ses'
const gecici = fs.mkdtempSync(path.join(os.tmpdir(), 'ses-'))
const dosyalar = fs.readdirSync(KLASOR).filter((f) => f.endsWith('.mp3'))
let i = 0, tamam = 0, atlandi = 0, hata = 0, once = 0, sonra = 0
const calis = (cmd, args) => new Promise((coz) => { const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'ignore'] }); let o = ''; p.stdout.on('data', (d) => (o += d)); p.on('close', (k) => coz([k, o])); p.on('error', () => coz([1, ''])) })
async function isci() {
  while (i < dosyalar.length) {
    const f = dosyalar[i++]
    const yol = path.join(KLASOR, f)
    const boyut = fs.statSync(yol).size
    once += boyut
    const [, br] = await calis('ffprobe', ['-v', 'error', '-show_entries', 'format=bit_rate', '-of', 'csv=p=0', yol])
    if (!(Number(br) > 100000)) { atlandi++; sonra += boyut; continue }
    const cikti = path.join(gecici, f)
    const [k] = await calis('ffmpeg', ['-v', 'error', '-y', '-i', yol, '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', cikti])
    const yeni = k === 0 && fs.existsSync(cikti) ? fs.statSync(cikti).size : 0
    if (yeni > 800 && yeni < boyut) { fs.copyFileSync(cikti, yol); sonra += yeni; tamam++ } else { hata++; sonra += boyut }
    fs.rmSync(cikti, { force: true })
    if ((tamam + hata) % 500 === 0) console.log(`${tamam + hata + atlandi}/${dosyalar.length}`)
  }
}
await Promise.all(Array.from({ length: 8 }, isci))
fs.rmSync(gecici, { recursive: true, force: true })
console.log(`BİTTİ: ${tamam} küçültüldü, ${atlandi} zaten küçük, ${hata} olduğu gibi kaldı | ${(once / 1e6).toFixed(1)} MB → ${(sonra / 1e6).toFixed(1)} MB`)
