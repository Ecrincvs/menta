/** Şişe simgeleri (proje çizimi): cam şişe, zeytinyağı, mantar tıpa → public/assets/objects/*.png
 *  node scripts/art/siseler.mjs. Fluent'in "bottle" simgesi şampanya şişesiydi, çocuk uygulamasında kullanılmaz (2026-12-29). */
import { chromium } from 'playwright-core'
const govde = 'M104 62h48v26c0 14 30 26 30 58v76c0 14-10 22-22 22H96c-12 0-22-8-22-22v-76c0-32 30-44 30-58z'
const sise = (a, b, c, ek) => `<defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><linearGradient id="k" x1="0" x2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#b9c4d6"/></linearGradient></defs>${ek(`<path d="${govde}" fill="url(#g)"/><path d="M92 150c0-18 14-28 20-38" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="9" stroke-linecap="round"/><path d="M92 170v44" stroke="#fff" stroke-opacity=".6" stroke-width="9" stroke-linecap="round"/><path d="M166 160v58" stroke="#fff" stroke-opacity=".3" stroke-width="7" stroke-linecap="round"/>`)}`
const RESIM = {
  glassbottle: sise('#d9f3f4', '#b4e2e6', '#86c3cc', (g) => `${g}<rect x="98" y="50" width="60" height="16" rx="8" fill="#9fd3da"/><rect x="98" y="50" width="60" height="7" rx="3.5" fill="#e4f8f9"/>`),
  oil: sise('#e6dc5a', '#c9c02f', '#9a9a1c', (g) => `${g}<rect x="100" y="26" width="56" height="38" rx="9" fill="#4f8f3a"/><rect x="108" y="31" width="9" height="28" rx="4.500" fill="#8cc66d"/><rect x="82" y="158" width="92" height="56" rx="10" fill="#fffbe9"/><path d="M128 178c16-16 34-12 34-12s-4 18-28 18z" fill="#6fb24a"/><ellipse cx="117" cy="189" rx="18" ry="15" fill="#6d8b2b"/><ellipse cx="111" cy="184" rx="6" ry="4" fill="#b7cf72"/>`),
  cork: `<defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#e9bd84"/><stop offset=".5" stop-color="#d59d5c"/><stop offset="1" stop-color="#b07a40"/></linearGradient></defs><g transform="rotate(18 128 128)"><path d="M70 66l12 126c1 14 91 14 92 0l12-126z" fill="url(#g)"/><ellipse cx="128" cy="66" rx="58" ry="22" fill="#f3d3a4"/><ellipse cx="128" cy="66" rx="44" ry="14" fill="#e8be87"/>${[[98, 112, 6], [140, 104, 5], [118, 144, 7], [156, 138, 6], [104, 176, 5], [146, 178, 6], [124, 66, 5], [148, 62, 3]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.65}" fill="#93622f" opacity=".65"/>`).join('')}</g>`,
}
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const p = await b.newPage({ viewport: { width: 256, height: 256 } })
for (const [ad, ic] of Object.entries(RESIM)) {
  await p.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">${ic}</svg>`)
  await p.screenshot({ path: `public/assets/objects/${ad}.png`, omitBackground: true })
}
await b.close()
