// Giriş filmi: öğretmen ekranları. Canlıya istek gitmez: Supabase istekleri yakalanır, docs/bulut SQL'i bellekteki Postgres'te çalışır (scripts/uyelik-test.mjs ile aynı sahte sunucu).
// PGLITE=<node_modules'i olan klasör> node tanitim/giris-ogretmen.mjs
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { OUT, bekle, kamera, tarayici } from './giris-ortak.mjs'
const { PGlite } = await import(pathToFileURL(path.join(process.env.PGLITE, 'node_modules/@electric-sql/pglite/dist/index.js')).href)
const db = new PGlite()
await db.exec(`create role anon; create role authenticated; create schema auth; create table auth.users(id uuid primary key default gen_random_uuid(), email text unique, sifre text, meta jsonb default '{}', onayli boolean default false);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true),'')::uuid $$; grant usage on schema auth, public to anon, authenticated; alter default privileges in schema public grant all on tables to authenticated;`)
for (const f of ['kurulum.sql', 'uyelik.sql']) await db.exec(fs.readFileSync(`docs/bulut/${f}`, 'utf8'))
const olarak = (kim, sql, par) => db.transaction(async (t) => { await t.query(`select set_config('request.uid',$1,true)`, [kim ?? '']); await t.exec(`set local role ${kim ? 'authenticated' : 'anon'}`); return (await t.query(sql, par)).rows })
const kisi = async (al, deger) => (await db.query(`select * from auth.users where ${al}=$1`, [deger])).rows[0]
const b64 = (x) => Buffer.from(JSON.stringify(x)).toString('base64url')
const kullanici = (u) => ({ id: u.id, aud: 'authenticated', role: 'authenticated', email: u.email, email_confirmed_at: u.onayli ? '2026-01-01T00:00:00Z' : null, user_metadata: u.meta, app_metadata: {}, identities: [{ id: u.id }], created_at: '2026-01-01T00:00:00Z' })
const oturum = (u) => { const son = Math.floor(Date.now() / 1000) + 36000; return { access_token: `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: u.id, exp: son, role: 'authenticated' })}.x`, refresh_token: 'r', token_type: 'bearer', expires_in: 36000, expires_at: son, user: kullanici(u) } }
const TABLO = ['siniflarim', 'katildigim_siniflar', 'sinif_odev_listesi', 'sinif_odevlerim']
async function sunucu(yol, istek) {
  const g = istek.postData() ? JSON.parse(istek.postData()) : {}
  let kim = null; try { kim = JSON.parse(Buffer.from(istek.headers().authorization.split('.')[1], 'base64url')).sub } catch { /* anon */ }
  if (yol.pathname.endsWith('/signup')) { if (await kisi('email', g.email)) return [422, { error_code: 'user_already_exists', message: 'x' }]; await db.query('insert into auth.users(email,sifre,meta) values($1,$2,$3)', [g.email, g.password, g.data ?? {}]); return [200, kullanici(await kisi('email', g.email))] }
  if (yol.pathname.endsWith('/verify')) { if (g.token !== '123456') return [403, { error_code: 'otp_expired', message: 'x' }]; await db.query('update auth.users set onayli=true where email=$1', [g.email]); return [200, oturum(await kisi('email', g.email))] }
  if (yol.pathname.endsWith('/token')) { const u = await kisi('email', g.email); return u && u.sifre === g.password ? [200, oturum(u)] : [400, { error_code: 'invalid_credentials', message: 'Invalid login credentials' }] }
  if (yol.pathname.endsWith('/user')) { if (istek.method() === 'PUT') await db.query('update auth.users set sifre=coalesce($2,sifre), meta=meta||$3 where id=$1', [kim, g.password ?? null, g.data ?? {}]); return [200, kullanici(await kisi('id', kim))] }
  if (yol.pathname.endsWith('/logout')) return [204, null]
  const rpc = yol.pathname.match(/\/rpc\/(\w+)$/)?.[1]
  if (rpc) { const k = Object.keys(g); const r = await olarak(kim, `select * from public.${rpc}(${k.map((x, i) => `${x} => $${i + 1}`).join(',')})`, k.map((x) => g[x])); return [200, TABLO.includes(rpc) ? r : (r[0]?.[rpc] ?? null)] }
  if (yol.pathname.endsWith('/ilerleme')) {
    if (istek.method() === 'GET') { const r = await olarak(kim, 'select veri,guncel from public.ilerleme', []); return [200, r] }
    if (istek.method() === 'POST') { const v = Array.isArray(g) ? g[0] : g; await olarak(kim, 'insert into public.ilerleme values($1,$2,$3) on conflict (user_id) do update set veri=excluded.veri, guncel=excluded.guncel', [v.user_id, v.veri, v.guncel]); return [201, null] }
    const eski = yol.searchParams.get('guncel')?.slice(3); return [200, await olarak(kim, 'update public.ilerleme set veri=$1, guncel=$2 where user_id=auth.uid() and guncel=$3 returning user_id', [g.veri, g.guncel, eski])]
  }
  return [404, { message: `beklenmeyen: ${yol.pathname}` }]
}
const b = await tarayici(), SIFRE = 'Kelebek42mavi'
// soru kâğıdı PDF'i (örnek, özgün sorular)
const pdf = `${OUT}/Kesirler ve Problemler.pdf`
{ const { chromium } = await import('playwright-core'); const c = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' }), s = await c.newPage(); const S = [['Bir otobüste 48 yolcu vardı. İlk durakta 17 yolcu indi, 9 yolcu bindi. Otobüste kaç yolcu oldu?', ['31', '40', '39', '57']], ['Ayşe 96 sayfalık kitabının 1/4’ünü okudu. Geriye kaç sayfa kaldı?', ['24', '48', '72', '84']], ['Bir kenarı 15 cm olan karenin çevresi kaç santimetredir?', ['30', '60', '45', '75']], ['Tanesi 12 TL olan defterden 6 tane alan Can 100 TL verdi. Kaç TL para üstü alır?', ['18', '22', '28', '38']]]; await s.setContent(`<body style="font:17px Arial;padding:30px"><h2>Problemler</h2>${S.map(([q, o], i) => `<p style="margin:34px 0 10px">${i + 1}. ${q}</p>${o.map((x, j) => `<div style="margin:5px 0 5px 22px">${'ABCD'[j]}) ${x}</div>`).join('')}`).join('')}<p style="margin-top:44px">Cevap Anahtarı: 1. B 2. C 3. B 4. C</p></body>`); await s.pdf({ path: pdf, format: 'A4' }); await c.close() }
const ekle = async (e, ad, meta, sinif) => { await db.query('insert into auth.users(email,sifre,onayli,meta) values($1,$2,true,$3)', [e, SIFRE, meta]); const u = await kisi('email', e); if (sinif) await db.query('insert into public.ilerleme values($1,$2,now())', [u.id, { nickname: ad, grade: 4, stars: sinif }]); return u.id }
const ogretmen = await ekle('ogretmen@ornek.com', 'Zeynep', { rol: 'ogretmen', takma: 'Zeynep' })
const COCUK = ['Ada', 'Can', 'Ece', 'Efe', 'Mira', 'Kerem', 'Defne', 'Ali']; const kimlik = []; for (const [i, a] of COCUK.entries()) kimlik.push(await ekle(`cocuk${i}@ornek.com`, a, { rol: 'ogrenci' }, 40 + i * 13))
const p = await (await b.newContext({ viewport: null })).newPage(); p.on('pageerror', (e) => console.log('HATA', e.message)); p.setDefaultTimeout(9000)
await p.route(/elevenlabs\.io/, (r) => r.abort())
await p.route(/supabase\.co\//, async (r) => { const i = r.request(), ust = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }; if (i.method() === 'OPTIONS') return r.fulfill({ status: 200, headers: ust }); let c; try { c = await sunucu(new URL(i.url()), i) } catch (e) { console.log('sunucu', e.message); c = [400, { message: e.message }] } await r.fulfill({ status: c[0], headers: { ...ust, 'content-type': 'application/json' }, body: c[1] === null && c[0] !== 200 ? '' : JSON.stringify(c[1]) }) })
await p.goto('http://localhost:5173', { waitUntil: 'commit', timeout: 40000 }); await p.locator('video[aria-label="MentaDers tanıtım"]').waitFor({ timeout: 40000 })
const { basla, bitir, tikla, kaydir } = await kamera(p)
const dug = (name, exact = false) => p.getByRole('button', { name, exact }).filter({ visible: true })
const yaz = async (yer, x) => { await tikla(yer); await yer.pressSequentially(x, { delay: 55 }) }
const adim = async (ad, f) => { try { await f() } catch (e) { console.log('!', ad, e.message.split('\n').slice(0, 3).join(' ')); await p.screenshot({ path: `${OUT}/HATA-${ad}.png` }) } bitir() }
const tazele = () => p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
await dug('Giriş Yap').first().click(); await p.getByLabel('E-posta adresi', { exact: true }).fill('ogretmen@ornek.com'); await p.getByLabel('Şifre', { exact: true }).fill(SIFRE); await dug(/^Giriş Yap/).last().click()
await p.waitForFunction(() => window.__mkStore.getState().oturum); await bekle(1500); await p.evaluate(() => window.__mkStore.setState((s) => ({ nickname: 'Zeynep', settings: { ...s.settings, voice: false, sfx: false } })))
if (await p.evaluate(() => window.__mkStore.getState().screen.name === 'grade')) await dug(/^4\. Sınıf/).click(); await bekle(1500)
let kod
await adim('sinif-ac', async () => {
  const ad = p.getByLabel('Yeni sınıfın adı', { exact: true }); await ad.scrollIntoViewIfNeeded(); await bekle(600); await basla('sinif-ac'); await bekle(400); await yaz(ad, '4-A'); await bekle(200)
  await tikla(p.getByRole('radiogroup', { name: 'Kaçıncı sınıf?' }).getByRole('radio', { name: '4. sınıf' })); await bekle(250); await tikla(dug('Sınıf aç', true), 'ac'); const k = p.getByRole('button', { name: /Sınıf kodunu kopyala/ }); await k.waitFor(); kod = (await k.textContent()).trim(); await bekle(900); await tikla(k, 'kod'); await bekle(1200)
})
const katilRpc = (await db.query("select proname, pg_get_function_arguments(oid) a from pg_proc where pronamespace='public'::regnamespace")).rows; console.log(katilRpc.map((x) => `${x.proname}(${x.a})`).join(' ; '))
const kat = katilRpc.find((x) => /katil/.test(x.proname) && !/katildigim/.test(x.proname)), par = kat.a.split(' ')[0]
for (const u of kimlik) await olarak(u, `select public.${kat.proname}(${par} => $1)`, [kod.toUpperCase()])
await tazele(); await p.getByText('8 öğrenci').first().waitFor().catch(() => {}); await bekle(800)
await adim('katildi', async () => { await p.getByRole('tab', { name: 'Katılım' }).click(); await bekle(900); await basla('katildi'); await bekle(500); await kaydir(260, 1200); await bekle(900) })
await adim('pdf', async () => {
  await p.getByRole('tab', { name: /^Ödevler/ }).click(); await dug('4-A sınıfına ödev ver').click(); const d = p.getByRole('dialog', { name: 'Yeni ödev hazırla' }); await d.getByLabel('1. Ödevin adı').fill('Problemler'); await bekle(500); await d.getByText('PDF yükle').first().scrollIntoViewIfNeeded(); await bekle(700)
  await basla('pdf'); await bekle(500); const k = await d.getByText('PDF yükle').first().boundingBox(); void k; await d.locator('input[accept*="pdf"]').setInputFiles(pdf); await d.getByLabel(/1\. soru/).first().waitFor(); await bekle(1200); await kaydir(520, 1800); await bekle(900); bitir()
  await d.getByLabel('1. Ödevin adı').scrollIntoViewIfNeeded(); await bekle(700); await basla('kime'); await bekle(700); for (const x of [/seç/i, 'Ortak çalışma', /^Bütün sınıf/]) { await tikla(d.getByRole('radio', { name: x })); await bekle(1300) } bitir()
  await dug('Sınıfa ver').scrollIntoViewIfNeeded(); await bekle(500); await basla('ver'); await bekle(300); await tikla(dug('Sınıfa ver'), 'ver'); await p.getByText('sınıfına yüklendi').waitFor(); await bekle(1600)
})
const teslim = katilRpc.find((x) => /teslim/.test(x.proname)); console.log(teslim?.proname, teslim?.a)
fs.writeFileSync(`${OUT}/rpc.json`, JSON.stringify(katilRpc))
await adim('sonuc', async () => {
  const od = (await db.query('select id from public.sinif_odevleri')).rows[0].id
  const N = [[1, 2, 1, 2], [1, 2, 0, 2], [1, 2, 1, 3], [1, 0, 1, 2], [1, 2, 1, 2], [1, 2, 3, 2]]
  for (const [i, c] of N.entries()) { const dogru = [1, 2, 1, 2], dr = c.map((x, j) => (x === dogru[j] ? '1' : '0')).join(''); const g = Object.fromEntries(teslim.a.split(', ').map((s) => s.split(' ')[0]).map((ad) => [ad, /cevap/.test(ad) ? JSON.stringify(c) : /durum/.test(ad) ? dr : /puanlanan/.test(ad) ? 4 : /dogru/.test(ad) ? [...dr].filter((x) => x === '1').length : od])); const k = Object.keys(g); await olarak(kimlik[i], `select public.${teslim.proname}(${k.map((x, j) => `${x} => $${j + 1}`).join(',')})`, k.map((x) => g[x])) }
  await tazele(); await bekle(1500); await p.getByRole('button', { name: /Problemler: 6 \/ 8/ }).waitFor(); await p.getByRole('button', { name: /Problemler: 6 \/ 8/ }).scrollIntoViewIfNeeded(); await bekle(500); await basla('sonuc'); await bekle(500); await tikla(p.getByRole('button', { name: /Problemler: 6 \/ 8/ }), 'ac'); await bekle(1200); await kaydir(330, 1500); await bekle(1200)
})
// öğrencinin ana sayfası: ödev kendiliğinden düştü
await adim('dustu', async () => {
  await p.evaluate(() => localStorage.clear()); await p.context().clearCookies(); await p.goto('http://localhost:5173', { waitUntil: 'commit', timeout: 40000 }); await p.locator('video[aria-label="MentaDers tanıtım"]').waitFor({ timeout: 40000 }); await dug('Giriş Yap').first().click(); await p.getByLabel('E-posta adresi', { exact: true }).fill('cocuk6@ornek.com'); await p.getByLabel('Şifre', { exact: true }).fill(SIFRE); await dug(/^Giriş Yap/).last().click()
  await p.waitForFunction(() => window.__mkStore.getState().oturum); await bekle(1200); await p.evaluate(() => window.__mkStore.getState().go({ name: 'panel' })); await bekle(2500); await p.evaluate(() => window.dispatchEvent(new Event('focus'))); const o = dug(/Problemler/).first(); await o.waitFor(); await bekle(800); await basla('dustu'); await bekle(300); const y = await o.boundingBox(); await kaydir(Math.max(0, y.y - 330), 1000); await bekle(1500)
})
await b.close(); await db.close?.(); process.exit(0)
