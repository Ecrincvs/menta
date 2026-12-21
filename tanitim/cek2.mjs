// Uygulama tanıtım videosu (dikey 9:16): kayıtları tablet çerçevesinde kurgular, anlatım ve müzikle birleştirir.
//   node tanitim/cek2.mjs onizle 3 20 70   → örnek kareler (tanitim/cikti/onizleme-*.jpg)
//   node tanitim/cek2.mjs                  → tanitim/cikti/mentaders-uygulama-9x16.mp4
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { SATIRLAR } from './anlatim.mjs'
const FPS = 30
const dosyaUrl = (p) => 'file:///' + path.resolve(p).split(path.sep).join('/')
const sureler = JSON.parse(fs.readFileSync('tanitim/ses2/sureler.json', 'utf8'))
// sahne sırası: [kayıt adı, üst başlık, kayıtta başlangıç sn, hız]
const SIRA = [
  ['giris', 'Tamamen ücretsiz', 0, 1], ['sinif', '1–4. sınıf', 0, 1], ['anasayfa', 'Ana Sayfa', 0, 1], ['turkce', 'Ders dünyaları', 0, 1],
  ['oyun', 'Etkinlikler', 5.2, 1.6], ['matematik', 'Matematik', 0, 1], ['gorevler', 'Görevlerim', 0, 1], ['oyunlar', 'Mola oyunları', 0.45, 1],
  ['yarisma', 'Yarışma Modu', 0, 1], ['basarilar', 'Başarılar', 0, 1], ['avatar', 'Kendi kaşifin', 0, 1], ['ebeveyn', 'Ebeveyn Paneli', 0, 1],
]
const sahneler = [], satirlar = []
let t = 0
for (const [ad, baslik, bas, hiz] of SIRA) {
  const k = JSON.parse(fs.readFileSync(`tanitim/cikti/kayit/${ad}/kayit.json`, 'utf8'))
  const benim = SATIRLAR.filter((s) => s[1] === ad)
  let len = (k.sure - bas) / hiz
  len = Math.max(len, benim.reduce((a, s) => a + sureler[s[0]] + 0.5, 0.9))
  benim.forEach(([no, , metin], n) => satirlar.push({ no, metin, sure: sureler[no], t: n === 0 ? t + (ad === 'giris' ? 1.1 : 0.5) : t + len - sureler[no] - 0.25 }))
  sahneler.push({ ad, baslik, bas, hiz, t0: +t.toFixed(3), len, klasor: dosyaUrl(`tanitim/cikti/kayit/${ad}`), kareler: k.kareler, olaylar: k.olaylar })
  t += len
}
const kapanis = +t.toFixed(3)
const son = SATIRLAR.at(-1)
satirlar.push({ no: son[0], metin: son[2], sure: sureler[son[0]], t: kapanis + 0.7 })
const SURE = Math.ceil(kapanis + 9.6)
const sonKare = (ad, geri = 1) => { const s = sahneler.find((x) => x.ad === ad); return s.klasor + '/' + s.kareler.at(-geri)[1] }
const V = { sahneler, satirlar, kapanis, SURE, yakin: sahneler.find((s) => s.ad === 'oyunlar').t0 - 0.9, karolar: [sonKare('turkce'), sonKare('oyun', 40), sonKare('gorevler', 45), sonKare('avatar')] }
console.log('toplam', SURE, 'sn | yakınlaşma', V.yakin.toFixed(1), '| kapanış', kapanis.toFixed(1), '|', sahneler.map((s) => `${s.ad}@${s.t0.toFixed(1)}`).join(' '))

const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] })
const p = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage()
p.on('pageerror', (e) => console.log('HATA', e.message))
await p.goto(dosyaUrl('tanitim/video2.html'))
await p.evaluate(async (V) => { window.V = V; await document.fonts.ready }, V)
const onizle = process.argv[2] === 'onizle'
if (onizle) {
  for (const z of process.argv.slice(3).map(Number)) { await p.evaluate((z) => window.ciz(z), z); await p.screenshot({ path: `tanitim/cikti/onizleme-${String(z).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 70 }) }
  await b.close(); process.exit(0)
}
const klasor = 'tanitim/cikti/kare'
fs.rmSync(klasor, { recursive: true, force: true }); fs.mkdirSync(klasor, { recursive: true })
const toplam = SURE * FPS
for (let i = 0; i < toplam; i++) {
  await p.evaluate((z) => window.ciz(z), i / FPS)
  await p.screenshot({ path: `${klasor}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 })
  if (i % 600 === 0) console.log('kare', i, '/', toplam)
}
await b.close()
execFileSync('node', ['tanitim/muzik.mjs', String(SURE)], { stdio: 'inherit' })
const girdiler = satirlar.flatMap((s) => ['-i', `tanitim/ses2/${s.no}.mp3`])
const n = satirlar.length
const filtre = satirlar.map((s, i) => `[${i + 2}:a]adelay=${Math.round(s.t * 1000)}:all=1[a${i}]`).join(';') + ';' + satirlar.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${n}:normalize=0[anlatim];[1:a]volume=0.55[muzik];[anlatim][muzik]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.95[ses]`
const cikti = 'tanitim/cikti/mentaders-uygulama-9x16.mp4'
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${klasor}/%05d.jpg`, '-i', 'tanitim/cikti/muzik.wav', ...girdiler, '-filter_complex', filtre, '-map', '0:v', '-map', '[ses]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', String(SURE), '-movflags', '+faststart', cikti], { stdio: 'inherit' })
fs.rmSync(klasor, { recursive: true, force: true })
console.log('tamam:', cikti)
