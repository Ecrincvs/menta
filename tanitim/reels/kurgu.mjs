// "Neden MentaDers?" reels kurgusu (1080x1920, 30 kare/sn).
//   node tanitim/reels/kurgu.mjs          → açılış: 200'den fazla veli onayladı
//   ACILIS=b node tanitim/reels/kurgu.mjs → açılış: Veliler soruyor
//   KARE=0.1,2.5 KLASOR=... node …        → yalnızca bu anların görüntüsü (kontrol)
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright-core'
const B = process.env.ACILIS === 'b', FPS = 30, KOK = 'tanitim/cikti/reels'
const sure = JSON.parse(fs.readFileSync('tanitim/reels/ses/sureler.json', 'utf8'))
const uri = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`
const yazi = (ad, k, r) => ['latin', 'latin-ext'].map((a) => `@font-face{font-family:${k};font-weight:${r};src:url(${uri(`node_modules/@fontsource/${ad}/files/${ad}-${a}-${r}-normal.woff2`, 'font/woff2')});${a === 'latin-ext' ? 'unicode-range:U+0100-0130,U+0132-02BA,U+1E00-1E9F,U+20A0-20C0' : 'unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F'}}`).join('')

// satır: [ses, renk1, renk2, küçük yazı, büyük yazı, klipler [ad, başlangıç sn, hız, pay]]
const ilk = B ? '01b' : '01'
const SATIR = [
  [ilk, '#5b3fd9', '#8b5cf6', '', '', []],
  ['02', '#5b3fd9', '#8b5cf6', 'Hepsi sınıfına göre', '<b id="say">1.900+</b> etkinlik', [['ana', 0.2, 1.2, 1], ['turkce', 0.7, 1.4, 1], ['hayat', 0.7, 1.4, 1], ['tarih', 0.7, 1.4, 1]]],
  ['03', '#e2483f', '#ff8a65', 'Türkçe', 'İlk heceden atasözlerine', [['hece', 0.1, 1.5, 1.1], ['atasozu', 0.1, 1.2, 1]]],
  ['04', '#1f7fe0', '#4fc3f7', 'Matematik', 'Ezber değil, oyun!', [['elma', 0, 1.12, 1]]],
  ['05', '#0f9d6b', '#5fd38d', 'Fen Bilimleri', '20 sanal deney', [['fasulye', 1.2, 6, 1.2], ['devre', 3.55, 1.5, 1], ['dunya', 0.8, 4, 1.1]]],
  ['06', '#5b3fd9', '#8b5cf6', 'Ebeveyn paneli', 'Gelişimini adım adım görün', [['ebeveyn', 0.9, 1.5, 1]]],
  ['07', '#e0562a', '#ffb04d', 'Anlamadığı konular', 'Analiz edilir', [['zorlanan', 0.2, 1.4, 1]]],
  ['08', '#0f9d6b', '#5fd38d', '', '', [['yeniden', 0.2, 1.7, 1], ['yenisoru', 0.1, 1, 1.35]]],
  ['09', '#5b3fd9', '#8b5cf6', '', '', []],
]
const ARA = 0.14
let t = 0.05
const satirlar = SATIR.map(([no, r1, r2, kucuk, buyuk, kl], i) => {
  const ses = t, bas = i ? t - 0.08 : 0, son = i === SATIR.length - 1 ? t + sure[no] + 1.5 : t + sure[no] + ARA - 0.08
  t = t + sure[no] + ARA
  const top = kl.reduce((a, k) => a + k[3], 0); let u = bas
  const klipler = kl.map(([ad, d, hiz, pay]) => { const k = { ad, d, hiz, bas: u }; u += ((son - bas) * pay) / top; k.son = u; return k })
  return { no, r1, r2, kucuk, buyuk, bas, son, ses, klipler }
})
const TOPLAM = satirlar.at(-1).son
const kayitlar = {}
for (const s of satirlar) for (const k of s.klipler) { const j = JSON.parse(fs.readFileSync(`${KOK}/${k.ad}/kayit.json`, 'utf8')); kayitlar[k.ad] = j }
const V = { satirlar, kayitlar, TOPLAM, B, kesim: B ? 1.15 : 1.98 }

const html = `<!doctype html><meta charset="utf-8"><style>${yazi('baloo-2', 'B', 800)}${yazi('nunito', 'N', 800)}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;font:800 90px/1.02 B;color:#fff}
#bg{position:absolute;inset:0}#parla{position:absolute;inset:0;background:radial-gradient(circle at 50% 62%,rgba(255,255,255,.34),transparent 58%)}
#marka{position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center}
#marka div{display:flex;align-items:center;gap:14px;background:#fff;border-radius:99px;padding:8px 38px 8px 24px;font-size:52px;color:#1f1a4d;box-shadow:0 10px 30px #0003}#marka img{height:72px}i{font-style:normal;color:#7b5fe0}
#bas{position:absolute;top:276px;left:50px;right:50px;height:270px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;text-wrap:balance}
#kucuk{font:800 46px/1.1 N;background:#0003;border-radius:99px;padding:10px 34px;margin-bottom:12px}#buyuk{font-size:92px;text-shadow:0 5px 0 #0002}b{color:#ffe04a;font-weight:800}
#tel{position:absolute;left:180px;top:570px;width:720px;height:1284px;border-radius:62px;border:14px solid #171330;background:#171330;overflow:hidden;box-shadow:0 40px 90px #0006}
#tel img{position:absolute;inset:0;width:100%;height:100%}#dok{position:absolute;width:110px;height:110px;margin:-55px;border-radius:50%;background:#5b3fd955;border:6px solid #fff;box-shadow:0 0 0 4px #5b3fd9}
#duvar{position:absolute;inset:-60px;display:flex;gap:26px;justify-content:center;transform-origin:50% 50%}#duvar div{display:flex;flex-direction:column;gap:26px}#duvar img{width:380px;border-radius:36px}
#perde{position:absolute;inset:0;background:linear-gradient(160deg,#3a22b0e8,#6d3fe8dd)}
.orta{position:absolute;left:50px;right:50px;top:0;bottom:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
#dev{font-size:400px;line-height:.86;color:#ffe04a;text-shadow:0 12px 0 #0003}
#son img{height:330px}.ad{font-size:176px;color:#1f1a4d}.adres{font-size:104px;background:#5b3fd9;border-radius:99px;padding:26px 64px 14px;margin-top:56px;box-shadow:0 18px 44px #5b3fd966}
</style><div id="bg"></div><div id="parla"></div>
<div id="marka"><div><img src="${uri('public/assets/art/logo-tilki.webp', 'image/webp')}"><span>Menta<i>Ders</i></span></div></div>
<div id="bas"><div id="kucuk"></div><div id="buyuk"></div></div>
<div id="tel"><img id="kare"><div id="dok"></div></div>
<div id="acilis" style="position:absolute;inset:0;overflow:hidden"><div id="duvar"></div><div id="perde"></div>
 <div class="orta" id="a1">${B ? '<div style="font-size:210px;line-height:.95">Veliler<br><b>soruyor</b></div>' : '<div id="dev">200+</div><div style="font-size:190px;line-height:.95">VELİ</div><div style="font-size:150px;margin-top:10px">onayladı</div>'}</div>
 <div class="orta" id="a2"><div style="font-size:250px;line-height:.9">Neden</div><div style="background:#fff;border-radius:60px;padding:24px 50px 6px;margin-top:36px;display:flex;align-items:center;gap:18px;font-size:142px;color:#1f1a4d;white-space:nowrap"><img src="${uri('public/assets/art/logo-tilki.webp', 'image/webp')}" style="height:150px;margin-top:-18px">Menta<i style="margin-left:-18px">Ders</i></div><div style="font-size:300px;line-height:.9;color:#ffe04a;margin-top:26px">?</div></div></div>
<div id="son" style="position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,#fff,#e6dcff 75%)"><div class="orta"><img src="${uri('public/assets/art/logo-tilki.webp', 'image/webp')}"><div class="ad">Menta<i>Ders</i></div><div id="slogan" style="font-size:80px;color:#1f1a4d;margin-top:8px">Dersi sevdiren uygulama</div><div class="adres">mentaders.com</div><div id="sinif" style="font:800 50px N;color:#5a4f86;margin-top:40px">1, 2, 3 ve 4. sınıflar için</div></div></div>
<script>
const V=${JSON.stringify(V)},$=(x)=>document.getElementById(x),sik=(x)=>Math.max(0,Math.min(1,x))
const pat=(x)=>{x=sik(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}   // hafif taşan giriş
const yol=(ad,z)=>{const k=V.kayitlar[ad].kareler;let i=0;while(i+1<k.length&&k[i+1][0]<=z)i++;return ad+'/'+k[i][1]}
for(let s=0;s<4;s++){const d=document.createElement('div');for(let j=0;j<5;j++){const ad=['ana','fasulye','elma','ebeveyn','turkce','devre','atasozu','hayat','dunya','hece'][(s*3+j)%10],im=new Image();im.src=yol(ad,{fasulye:9,devre:4,dunya:5,ebeveyn:4.4}[ad]??.4);d.append(im)}$('duvar').append(d)}
window.ciz=async(t)=>{
 const i=Math.max(0,V.satirlar.findIndex((s)=>t<s.son)),s=V.satirlar[i],u=t-s.bas,son=i===V.satirlar.length-1
 $('acilis').style.display=i===0?'':'none';$('son').style.display=son?'':'none'
 if(i===0){[...$('duvar').children].forEach((d,k)=>d.style.transform='translateY('+(k%2?-900+t*170:-200-t*170)+'px)');$('duvar').style.transform='rotate(-7deg) scale('+(1.12+t*.03)+')'
  const g=t<V.kesim;$('a1').style.display=g?'':'none';$('a2').style.display=g?'none':''
  // ilk karede yazı tam okunur; küçük bir vuruşla oturur
  $('a1').style.transform='scale('+(1+.07*Math.exp(-t*9)+t*.02)+')';const q=t-V.kesim;$('a2').style.transform='scale('+(.6+.4*pat(q/.28)+Math.max(0,q)*.02)+')'
 }else if(son){const c=[...$('son').querySelectorAll('.orta>*')];c.forEach((e,k)=>{const b=[0,.05,.75,1.3,1.6][k];e.style.transform='scale('+(.5+.5*pat((u-b)/.3)+(k===3?.03*Math.max(0,Math.sin((u-1.8)*6)):0))+')';e.style.opacity=sik((u-b)/.12)})
 }else{
  let ku=s.kucuk,bu=s.buyuk,x=u;const kl=s.klipler.find((k)=>t<k.son)??s.klipler.at(-1)
  if(s.no==='08'){const y=kl.ad==='yenisoru';ku=y?'Seviyesine uygun':'Anlamadıysa';bu=y?'Yeni sorular oluşturulur':'Yeniden anlatılır';x=t-kl.bas}
  $('bg').style.background='linear-gradient(165deg,'+s.r1+','+s.r2+')'
  if($('kucuk').innerHTML!==ku)$('kucuk').innerHTML=ku;if($('buyuk').dataset.v!==bu){$('buyuk').innerHTML=bu;$('buyuk').dataset.v=bu}
  const sy=$('say');if(sy)sy.textContent=(Math.round(1900*(1-Math.pow(1-sik(u/1),3))/10)*10).toLocaleString('tr-TR')+'+'
  $('buyuk').style.transform='scale('+(.7+.3*pat(x/.26))+')';$('kucuk').style.transform='translateY('+(1-pat(x/.22))*-30+'px)'
  const z=kl.d+(t-kl.bas)*kl.hiz,yk=yol(kl.ad,z);if($('kare').dataset.v!==yk){$('kare').src=yk;$('kare').dataset.v=yk;await $('kare').decode()}
  const v=t-kl.bas,g=sik(v/.2),yon=s.klipler.indexOf(kl)%2?1:-1,e=1-Math.pow(1-g,3)
  $('tel').style.transform='translateX('+yon*(1-e)*260+'px) rotate('+yon*(1-e)*5+'deg) scale('+(.94+.06*e+v*.012)+')'
  const o=V.kayitlar[kl.ad].olaylar.find((o)=>z>=o[0]-.15&&z<o[0]+.35),d=$('dok');d.style.display=o?'':'none';if(o){d.style.left=o[1]*100+'%';d.style.top=o[2]*100+'%';d.style.transform='scale('+(1.3-.5*sik((z-o[0]+.15)/.2))+')'}
 }
}
</script>`
fs.writeFileSync(`${KOK}/kurgu-${B ? 'b' : 'a'}.html`, html)
const adres = 'file:///' + path.resolve(`${KOK}/kurgu-${B ? 'b' : 'a'}.html`).replaceAll('\\', '/')
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--allow-file-access-from-files'] })
const ac = async () => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.log('HATA', e.message)); await p.goto(adres); await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].filter((i) => i.src).map((i) => i.decode())])); return p }
if (process.env.KARE) {
  const p = await ac()
  for (const [i, x] of process.env.KARE.split(',').entries()) { await p.evaluate((x) => ciz(x), +x); await p.screenshot({ path: `${process.env.KLASOR}/k${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 85 }) }
  console.log('toplam', TOPLAM.toFixed(2), satirlar.map((s) => `${s.no}:${s.bas.toFixed(2)}`).join(' '))
  await b.close(); process.exit(0)
}
const N = Math.round(TOPLAM * FPS), klasor = `${KOK}/_kare${B ? 'b' : 'a'}`
fs.rmSync(klasor, { recursive: true, force: true }); fs.mkdirSync(klasor)
let sira = 0
await Promise.all([0, 1, 2, 3].map(async () => { const p = await ac(); for (let i; (i = sira++) < N; ) { await p.evaluate((x) => ciz(x), i / FPS); await p.screenshot({ path: `${klasor}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 94 }) } }))
await b.close()
// ses: anlatım + özgün müzik (enerjik kısmından) + kesmelerde yumuşak "pıt"
const kesmeler = [V.kesim, ...satirlar.slice(1).flatMap((s) => (s.klipler.length ? s.klipler.map((k) => k.bas) : [s.bas]))]
const gir = [], f = []
satirlar.forEach((s, i) => { gir.push('-i', `tanitim/reels/ses/${s.no}.wav`); f.push(`[${i}]adelay=${Math.round(s.ses * 1000)}:all=1[v${i}]`) })
const m = satirlar.length
gir.push('-ss', '4.8', '-t', String(TOPLAM), '-i', 'tanitim/cikti/muzik.wav')
f.push(`${satirlar.map((_, i) => `[v${i}]`).join('')}amix=inputs=${m}:normalize=0,apad,atrim=0:${TOPLAM},loudnorm=I=-15:TP=-2,aresample=44100,asplit=2[sesA][sesB]`)
f.push(`[${m}]volume=0.75,afade=t=out:st=${TOPLAM - 1}:d=1[mz];[mz][sesB]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=250[mzk]`)
kesmeler.forEach((k, i) => f.push(`aevalsrc='0.22*sin(2*PI*(420*t+1500*t*t))*exp(-t*26)':d=0.18:s=44100,adelay=${Math.round(k * 1000)}:all=1[p${i}]`))
f.push(`[sesA][mzk]${kesmeler.map((_, i) => `[p${i}]`).join('')}amix=inputs=${2 + kesmeler.length}:normalize=0:duration=first,alimiter=limit=0.89:level=false[cik]`)
const cikti = `tanitim/cikti/neden-mentaders-${B ? 'veliler-soruyor' : '200-veli'}.mp4`
execFileSync('ffmpeg', ['-y', '-v', 'error', ...gir, '-framerate', String(FPS), '-i', `${klasor}/%05d.jpg`, '-filter_complex', f.join(';'), '-map', `${m + 1}:v`, '-map', '[cik]', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-movflags', '+faststart', '-t', String(TOPLAM), cikti])
fs.rmSync(klasor, { recursive: true })
console.log(cikti, TOPLAM.toFixed(1), 'sn', N, 'kare')
