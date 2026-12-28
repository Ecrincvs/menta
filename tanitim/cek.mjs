// Tanıtım videosunu kare kare çeker ve anlatımla birleştirir.
//   node tanitim/cek.mjs onizle   → birkaç örnek kare (tanitim/cikti/onizleme-*.jpg)
//   node tanitim/cek.mjs          → tanitim/cikti/mentaders-tanitim.mp4
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
const FPS = 25
const onizle = process.argv[2] === 'onizle'
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] })
const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage()
p.on('pageerror', (e) => console.log('HATA', e.message))
await p.goto('file:///' + path.resolve('tanitim/video.html').split(path.sep).join('/'))
await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => console.log('görsel yok', i.src)))) })
const eksik = await p.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src.split('/').pop()))
if (eksik.length) console.log('yüklenmeyen görseller:', eksik.join(', '))
const { SURE, SES } = await p.evaluate(() => ({ SURE: window.SURE, SES: window.SES }))
if (onizle) {
  for (const t of process.argv.slice(3).map(Number)) { await p.evaluate((t) => window.git(t), t); await p.screenshot({ path: `tanitim/cikti/onizleme-${String(t).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 80 }) }
  await b.close(); process.exit(0)
}
const klasor = 'tanitim/cikti/kare'
fs.rmSync(klasor, { recursive: true, force: true }); fs.mkdirSync(klasor, { recursive: true })
const toplam = Math.round(SURE * FPS)
for (let i = 0; i < toplam; i++) {
  await p.evaluate((t) => window.git(t), i / FPS)
  await p.screenshot({ path: `${klasor}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 })
  if (i % 250 === 0) console.log('kare', i, '/', toplam)
}
await b.close()
// anlatım satırları zamanına yerleştirilir
const girdiler = SES.flatMap((_, i) => ['-i', `tanitim/ses/${String(i + 1).padStart(2, '0')}.mp3`])
const filtre = SES.map(([t], i) => `[${i + 1}:a]adelay=${Math.round(t * 1000)}:all=1[a${i}]`).join(';') + ';' + SES.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${SES.length}:normalize=0,apad=whole_dur=${SURE}[ses]`
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${klasor}/%05d.jpg`, ...girdiler, '-filter_complex', filtre, '-map', '0:v', '-map', '[ses]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-t', String(SURE), '-movflags', '+faststart', 'tanitim/cikti/mentaders-tanitim.mp4'], { stdio: 'inherit' })
fs.rmSync(klasor, { recursive: true, force: true })
console.log('tamam: tanitim/cikti/mentaders-tanitim.mp4')
