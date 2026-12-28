/** Bağlantı paylaşılınca (WhatsApp, sosyal medya) görünen resim: public/paylas/mentaders.jpg (1200×630). Dev sunucusu açıkken çalışır; parçalar sitenin kendi görselleridir. */
import { chromium } from 'playwright-core'
const U = process.env.URL ?? 'http://localhost:5173'
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
await p.goto(U, { timeout: 60000 }); await p.waitForFunction(() => window.__mkStore); await p.evaluate(() => document.fonts.ready)
await p.evaluate(async () => {
  document.body.innerHTML = `<div style="position:fixed;inset:0;overflow:hidden;font-family:'Baloo 2'">
    <img src="/assets/art/tanitim/manzara.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,#fff9f3f5 0%,#fff9f3e0 38%,#fff9f300 62%)"></div>
    <div style="position:absolute;left:56px;top:74px;width:520px;color:#14104a">
      <div style="display:flex;align-items:center;gap:14px;font-weight:700;font-size:62px;line-height:1"><img src="/assets/art/logo-tilki.webp" style="height:104px"><span><span style="color:#1f1a4d">Menta</span><span style="color:#7b5fe0">Ders</span></span></div>
      <div style="margin-top:40px;font-weight:600;font-size:56px;line-height:1.12">Dersleri oyunlarla keşfet</div>
      <div style="margin-top:22px;font-weight:500;font-size:32px;line-height:1.3">1–4. sınıflar için MEB programına uygun dersler, oyunlar ve testler</div>
    </div>
    <img src="/assets/video/tanitim.webp" style="position:absolute;right:48px;top:150px;width:540px;height:330px;object-fit:cover;border-radius:36px;border:9px solid #fff;box-shadow:0 18px 40px #3a2a7a44"></div>`
  await Promise.all([...document.images].map((i) => i.decode()))
})
await p.waitForTimeout(500); await p.screenshot({ path: 'public/paylas/mentaders.jpg', type: 'jpeg', quality: 86 }); await b.close()
