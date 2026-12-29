/**
 * Üyelik uçtan uca testi (dev sunucusu açıkken): tek aile hesabı (çocuk + veli aynı e-posta ve şifre; takma ad herkeste farklı) ve öğretmen; giriş/çıkış.
 * Canlı sunucuya HİÇBİR istek gitmez: Supabase istekleri yakalanır, gerçek SQL dosyaları (docs/bulut) bellekteki Postgres'te çalışır.
 * Gerekli: @electric-sql/pglite (projeye ekli değil) → PGLITE=<node_modules'i olan klasör> node scripts/uyelik-test.mjs
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const { PGlite } = await import(pathToFileURL(path.join(process.env.PGLITE, 'node_modules/@electric-sql/pglite/dist/index.js')).href)
const OUT = 'screenshots/uyelik'; fs.mkdirSync(OUT, { recursive: true })
const db = new PGlite()
await db.exec(`create role anon; create role authenticated; create schema auth; create table auth.users(id uuid primary key default gen_random_uuid(), email text unique, sifre text, meta jsonb default '{}', raw_user_meta_data jsonb, created_at timestamptz default now(), onayli boolean default false);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true),'')::uuid $$; grant usage on schema auth, public to anon, authenticated; alter default privileges in schema public grant all on tables to authenticated;`)
for (const f of ['kurulum.sql', 'uyelik.sql']) await db.exec(fs.readFileSync(`docs/bulut/${f}`, 'utf8'))
await db.exec(`create schema cron; create schema net; create schema vault; create function cron.schedule(a text, b text, c text) returns bigint language sql as $$ select 1::bigint $$;`)
await db.exec(fs.readFileSync('docs/bulut/haftalik-ozet.sql', 'utf8').replace(/create extension.*\r?\n/g, ''))
const olarak = (kim, sql, par) => db.transaction(async (t) => { await t.query(`select set_config('request.uid',$1,true)`, [kim ?? '']); await t.exec(`set local role ${kim ? 'authenticated' : 'anon'}`); return (await t.query(sql, par)).rows })
const kisi = async (al, deger) => (await db.query(`select * from auth.users where ${al}=$1`, [deger])).rows[0]
const b64 = (x) => Buffer.from(JSON.stringify(x)).toString('base64url')
const kullanici = (u) => ({ id: u.id, aud: 'authenticated', role: 'authenticated', email: u.email, email_confirmed_at: u.onayli ? '2026-01-01T00:00:00Z' : null, user_metadata: u.meta, app_metadata: {}, identities: [{ id: u.id }], created_at: '2026-01-01T00:00:00Z' })
const oturum = (u) => { const son = Math.floor(Date.now() / 1000) + 36000; return { access_token: `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: u.id, exp: son, role: 'authenticated' })}.x`, refresh_token: 'r', token_type: 'bearer', expires_in: 36000, expires_at: son, user: kullanici(u) } }
const TABLO = ['siniflarim', 'katildigim_siniflar', 'sinif_odev_listesi', 'sinif_odevlerim', 'odev_sonuclarim']
async function sunucu(yol, istek) {
  const g = istek.postData() ? JSON.parse(istek.postData()) : {}
  let kim = null; try { kim = JSON.parse(Buffer.from(istek.headers().authorization.split('.')[1], 'base64url')).sub } catch { /* anon */ }
  if (yol.pathname.endsWith('/signup')) { if (await kisi('email', g.email)) return [422, { error_code: 'user_already_exists', message: 'x' }]; await db.query('insert into auth.users(email,sifre,meta) values($1,$2,$3)', [g.email, g.password, g.data ?? {}]); return [200, kullanici(await kisi('email', g.email))] }
  if (yol.pathname.endsWith('/verify')) { if (g.token !== '123456') return [403, { error_code: 'otp_expired', message: 'x' }]; await db.query('update auth.users set onayli=true where email=$1', [g.email]); return [200, oturum(await kisi('email', g.email))] }
  if (yol.pathname.endsWith('/token')) { const u = await kisi('email', g.email); return u && u.sifre === g.password ? [200, oturum(u)] : [400, { error_code: 'invalid_credentials', message: 'Invalid login credentials' }] }
  if (yol.pathname.endsWith('/user')) { if (istek.method() === 'PUT') await db.query('update auth.users set sifre=coalesce($2,sifre), meta=meta||$3 where id=$1', [kim, g.password ?? null, g.data ?? {}]); return [200, kullanici(await kisi('id', kim))] }
  if (yol.pathname.endsWith('/recover')) return [200, {}]
  if (yol.pathname.endsWith('/logout')) return [204, null]
  const rpc = yol.pathname.match(/\/rpc\/(\w+)$/)?.[1]
  if (rpc) { const k = Object.keys(g); const r = await olarak(kim, `select * from public.${rpc}(${k.map((x, i) => `${x} => $${i + 1}`).join(',')})`, k.map((x) => g[x])); return [200, TABLO.includes(rpc) ? r : (r[0]?.[rpc] ?? null)] }
  if (yol.pathname.endsWith('/kardesler')) {
    const id = yol.searchParams.get('id')?.slice(3)
    if (istek.method() === 'PATCH') return [200, await olarak(kim, 'update public.kardesler set veri=$1, guncel=$2 where id=$3 and guncel=$4 returning id', [g.veri, g.guncel, id, yol.searchParams.get('guncel').slice(3)])]
    return [200, id ? await olarak(kim, 'select veri,guncel from public.kardesler where id=$1', [id]) : await olarak(kim, `select id, veri->>'nickname' ad, veri->'grade' sinif, veri->'avatar' avatar from public.kardesler order by tarih`, [])]
  }
  if (yol.pathname.endsWith('/ilerleme')) {
    const satir = yol.searchParams.get('user_id')?.slice(3); if (satir && satir !== kim) return [200, []] // gerçek sunucu gibi: başka hesabın satırı görünmez
    if (istek.method() === 'GET') { if (yol.searchParams.get('select').startsWith('ad:')) return [200, await olarak(kim, `select veri->>'nickname' ad, veri->'grade' sinif, veri->'avatar' avatar from public.ilerleme`, [])]; const r = await olarak(kim, 'select veri,guncel from public.ilerleme', []); return [200, r] }
    if (istek.method() === 'POST') { const v = Array.isArray(g) ? g[0] : g; await olarak(kim, 'insert into public.ilerleme values($1,$2,$3) on conflict (user_id) do update set veri=excluded.veri, guncel=excluded.guncel', [v.user_id, v.veri, v.guncel]); return [201, null] }
    const eski = yol.searchParams.get('guncel')?.slice(3); return [200, await olarak(kim, 'update public.ilerleme set veri=$1, guncel=$2 where user_id=auth.uid() and guncel=$3 returning user_id', [g.veri, g.guncel, eski])]
  }
  return [404, { message: `beklenmeyen: ${yol.pathname}` }]
}
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const cihaz = async (ad, w = 1440, h = 860, ayni = null) => {
  const p = await (ayni ?? (await b.newContext({ viewport: { width: w, height: h } }))).newPage()
  p.on('pageerror', (e) => sorun.push(`${ad}: ${e.message}`)); p.setDefaultTimeout(9000)
  await p.route(/supabase\.co\//, async (r) => {
    const i = r.request(), ust = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
    if (i.method() === 'OPTIONS') return r.fulfill({ status: 200, headers: ust })
    let c; try { c = await sunucu(new URL(i.url()), i) } catch (e) { sorun.push(`${ad} sunucu ${new URL(i.url()).pathname}: ${e.message}`); c = [400, { message: e.message }] }
    if (c[0] === 404) sorun.push(c[1].message)
    await r.fulfill({ status: c[0], headers: { ...ust, 'content-type': 'application/json' }, body: c[1] === null && c[0] !== 200 ? '' : JSON.stringify(c[1]) })
  })
  await p.goto(process.env.URL ?? 'http://localhost:5173'); if (ayni) return p
  await p.getByRole('button', { name: 'Giriş Yap' }).first().waitFor({ timeout: 30000 })
  if (await p.evaluate(() => localStorage.getItem('mk-yerel-mod') === '1')) throw new Error('yerel mod açık')
  return p
}
const ONAY = 'Gizlilik ve KVKK onayı'
// üyelik formunda “Kod Gönder”den önce onay kutusu işaretlenir (işaretsiz kabul edilmediği ayrıca denenir)
const bas = async (p, ad) => { if (ad === 'Kod Gönder' && (await p.getByLabel(ONAY).count())) await p.getByLabel(ONAY).check(); await p.getByRole('button', { name: ad }).first().click() }
const yaz = (p, ad, d) => p.getByLabel(ad, { exact: true }).fill(d)
const SIFRE = 'Kelebek42mavi'
const uyeOl = async (p, tur, doldur, eposta) => {
  await bas(p, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(p, `${tur}: Üye Ol`); await doldur(); await yaz(p, 'E-posta adresi', eposta); await bas(p, 'Kod Gönder')
  await yaz(p, 'E-postana gelen 6 haneli kod', '123456'); await yaz(p, 'Yeni şifren', SIFRE); await bas(p, 'Şifreyi Oluştur')
}
const st = (p, f) => p.evaluate(f)
const adim = async (ad, f) => { try { await f(); console.log('•', ad) } catch (e) { sorun.push(`${ad}: ${e.message.split('\n').slice(0, 4).join(' ')}`); console.log('✗', ad); if (process.env.DUR) { console.log(sorun.join('\n')); await goster(o, 'hata-o'); await goster(c, 'hata-c'); await goster(v, 'hata-v'); process.exit(1) } } }
const goster = (p, ad) => p.waitForTimeout(700).then(() => p.screenshot({ path: `${OUT}/${ad}.png` }))
const esit = (a, x) => { if (JSON.stringify(a) !== JSON.stringify(x)) throw new Error(`${JSON.stringify(a)} ≠ ${JSON.stringify(x)}`) }

const [o, c, v] = [await cihaz('öğretmen'), await cihaz('çocuk', 390, 844), await cihaz('veli')]
let sinifKodu
const aile = (p, ad, sinif) => async () => { await yaz(p, 'Çocuğun takma adı', ad); await p.getByRole('radio', { name: `${sinif}. sınıf` }).click() }
const ekran = (p, ad) => p.waitForFunction((a) => window.__mkStore.getState().oturum && window.__mkStore.getState().screen.name === a, ad)
const giris = async (p, eposta, sifre = SIFRE) => { await p.getByRole('button', { name: 'Giriş Yap' }).first().waitFor(); if (!(await p.getByLabel('E-posta adresi').count())) await p.getByRole('button', { name: 'Giriş Yap' }).click(); await yaz(p, 'E-posta adresi', eposta); await yaz(p, 'Şifre', sifre); await bas(p, /^Giriş Yap/) }
const cik = async (p) => { await st(p, () => window.__mkStore.setState({ screen: { name: 'kim' }, history: [] })); await bas(p, 'Hesaptan çık'); await p.waitForTimeout(600) }
const bulutta = async (kosul) => { for (let i = 0; i < 60; i++) { if ((await db.query(`select 1 from public.ilerleme where ${kosul}`)).rows.length) return; await new Promise((r) => setTimeout(r, 400)) } throw new Error('buluta yazılmadı: ' + kosul) }
await adim('öğretmen üye olur, panelinde sınıf açar ve kodu görür; dört üyelik kartı var', async () => {
  await bas(o, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await o.getByRole('button', { name: 'Veli: Üye Ol' }).waitFor(); await o.getByRole('button', { name: 'Sınıf Üyeliği: Üye Ol' }).waitFor(); await goster(o, 'uyelik-turleri')
  await uyeOl(o, 'Öğretmen', async () => { await yaz(o, 'Görünecek ad', 'Zeynep') }, 'ogretmen@ornek.com')
  await o.waitForFunction(() => window.__mkStore.getState().oturum); await o.waitForTimeout(900); await goster(o, 'ogretmen-ilk'); console.log('  öğretmenin ilk ekranı:', await st(o, () => window.__mkStore.getState().screen.name))
  if (await st(o, () => window.__mkStore.getState().screen.name === 'grade')) await bas(o, /^2\. Sınıf/)
  await yaz(o, 'Yeni sınıfın adı', '2-A'); await o.getByRole('radio', { name: '2. sınıf', checked: true }).waitFor(); await goster(o, 'sinif-ac'); await bas(o, 'Sınıfı aç')
  sinifKodu = (await o.getByRole('button', { name: /Sınıf kodunu kopyala/ }).textContent()).replace('Sınıf kodu', '').trim(); await goster(o, 'sinif-kod'); if (!/^\w{6}$/.test(sinifKodu)) throw new Error(sinifKodu)
  esit(await st(o, () => window.__mkStore.getState().rol), 'ogretmen')
  // sınıfı açan hesap kendi koduyla katılamaz: “yanlış kod” değil, gerçek nedeni söylenir
  const kendi = await o.evaluate(async (k) => (await import('/src/bulut/uyelik.ts')).sinifaKatil(k), sinifKodu); if (!/sen açtın/.test(kendi.hata)) throw new Error(kendi.hata)
})
await adim('aile üyeliği (Öğrenci kartı): eksik bilgi kabul edilmez, tek e-posta, “Kim giriyor?” açılır', async () => {
  await bas(c, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(c, 'Öğrenci: Üye Ol'); await yaz(c, 'E-posta adresi', 'aile@ornek.com'); await c.getByLabel(ONAY).waitFor(); esit(await c.getByLabel(ONAY).isChecked(), false); await bas(c, 'Kod Gönder'); await c.getByText('Çocuğun takma adını yazın.').waitFor()
  await yaz(c, 'Çocuğun takma adı', 'Ada'); await bas(c, 'Kod Gönder'); await c.getByText('Çocuğun sınıfını seçin.').waitFor()
  await c.getByRole('radio', { name: '3. sınıf' }).click(); esit(await c.getByLabel(/Veli şifresi/).count(), 0)
  await c.getByLabel(ONAY).uncheck(); await c.getByRole('button', { name: 'Kod Gönder' }).click(); await c.getByText('kutuyu işaretleyin').waitFor(); esit(!!(await kisi('email', 'aile@ornek.com')), false); await goster(c, 'aile-form'); await bas(c, 'Kod Gönder')
  await c.getByLabel('E-postana gelen 6 haneli kod').waitFor()
  await c.reload() // kod ekranında sayfa yenilenirse sınıf ve takma ad kaybolmaz
  await yaz(c, 'E-postana gelen 6 haneli kod', '000000'); await c.getByText(/Kod yanlış/).waitFor(); await yaz(c, 'E-postana gelen 6 haneli kod', '123456'); await yaz(c, 'Yeni şifren', SIFRE); await bas(c, 'Şifreyi Oluştur')
  await ekran(c, 'kim'); await goster(c, 'kim-telefon'); esit((await kisi('email', 'aile@ornek.com')).meta.rol, 'ogrenci'); if (!(await kisi('email', 'aile@ornek.com')).meta.kvkk_onay?.an) throw new Error('KVKK onayı kaydedilmedi')
  await bas(c, 'Çocuk: Ada'); await ekran(c, 'panel'); esit(await st(c, () => { const s = window.__mkStore.getState(); return [s.rol, s.grade, s.nickname] }), ['ogrenci', 3, 'Ada'])
  await st(c, () => window.__mkStore.setState({ stars: 42, sessions: [{ gameId: 'x', date: new Date().toISOString(), stars: 3, accuracy: 0.9, seconds: 600 }] })); await bulutta("veri->>'stars'='42'")
})
await adim('veli başka cihazda aynı e-postayla girer: panel şifresiz açılır, Ayarlar öğrenci hesabının şifresiyle açılır', async () => {
  await giris(v, 'aile@ornek.com', 'Yanlis42xx'); await v.getByText('E-posta ya da şifre yanlış.').waitFor(); await giris(v, 'aile@ornek.com'); await ekran(v, 'kim'); await goster(v, 'kim')
  await bas(v, /^Veli/); await ekran(v, 'parent'); await v.waitForTimeout(400); if (!/Toplam Çalışma Süresi\s*10 dk/.test(await v.locator('main').innerText())) throw new Error('çocuğun süresi görünmüyor'); await goster(v, 'veli-ana'); await bas(v, 'Ayarlar'); await yaz(v, 'Hesap şifresi', 'Yanlis42xx'); await goster(v, 'veli-sifre'); await bas(v, 'Devam'); await v.getByText('Hesap şifresi yanlış.').waitFor(); esit(await v.getByRole('radio', { name: '30 dk' }).count(), 0)
  await yaz(v, 'Hesap şifresi', SIFRE); await bas(v, 'Devam'); await v.getByRole('radio', { name: '30 dk' }).first().waitFor()
})
await adim('velinin süre sınırı çocuğun cihazına ulaşır, ilerleme kaybolmaz', async () => {
  await bas(v, 'Ayarlar'); await v.getByRole('radio', { name: '30 dk' }).first().click(); await goster(v, 'veli-ayar'); await bulutta("veri#>>'{limits,dailyMin}'='30'")
  await c.evaluate(() => window.dispatchEvent(new Event('focus'))); await c.waitForFunction(() => window.__mkStore.getState().limits.dailyMin === 30); esit(await st(c, () => window.__mkStore.getState().stars), 42)
})
await adim('aynı tarayıcının iki sekmesinde iki hesap: çocuk sekmesinde gerçek neden söylenir, kayıtlar karışmaz', async () => {
  await st(c, () => window.__mkStore.getState().go({ name: 'panel' })); const p2 = await cihaz('ikinci sekme', 390, 844, c.context()); await p2.waitForFunction(() => window.__mkStore?.getState().oturum); await p2.waitForTimeout(800); await cik(p2); await giris(p2, 'ogretmen@ornek.com'); await p2.waitForFunction(() => window.__mkStore.getState().oturum && window.__mkStore.getState().rol === 'ogretmen'); await p2.waitForTimeout(1200)
  await bas(c, 'Sınıfa katıl'); await yaz(c, 'Sınıf kodu', sinifKodu); await bas(c, /^Katıl$/); await c.waitForTimeout(2500); await goster(c, 'iki-sekme'); const y = await c.getByRole('dialog').innerText(); if (!/başka bir sekme/i.test(y)) throw new Error(y.replace(/\n/g, ' | '))
  esit((await db.query("select veri->>'nickname' n from public.ilerleme where user_id=$1", [(await kisi('email', 'ogretmen@ornek.com')).id])).rows[0]?.n, 'Zeynep')
  await p2.close(); await c.reload(); await c.waitForFunction(() => window.__mkStore?.getState().oturum); await cik(c); await giris(c, 'aile@ornek.com'); await ekran(c, 'kim'); await bas(c, 'Çocuk: Ada'); await ekran(c, 'panel'); esit(await st(c, () => window.__mkStore.getState().stars), 42)
})
await adim('öğrenci sınıfa kendi ana sayfasından, şifresiz katılır; ebeveyn panelinde sınıf bölümü yok', async () => {
  await st(c, () => window.__mkStore.getState().go({ name: 'panel' })); await bas(c, 'Sınıfa katıl'); await yaz(c, 'Sınıf kodu', 'ZZZZZZ'); await bas(c, /^Katıl$/); await c.getByText('Bu sınıf kodu bulunamadı').waitFor(); await yaz(c, 'Sınıf kodu', sinifKodu.toLowerCase()); await bas(c, /^Katıl$/); await c.getByText('2. sınıf · Ödevlerin kendiliğinden gelir').waitFor(); await goster(c, 'ogrenci-sinif')
  await c.getByRole('dialog').getByRole('button', { name: 'Kapat' }).click(); await c.getByRole('button', { name: 'Sınıfım: 2-A' }).waitFor(); await goster(c, 'ogrenci-ana')
  await st(c, () => window.__mkStore.getState().go({ name: 'parent' })); await bas(c, 'Ayarlar'); await yaz(c, 'Hesap şifresi', SIFRE); await bas(c, 'Devam'); await c.getByText('Şifre').first().waitFor({ timeout: 2000 }).catch(() => {}); esit(await c.getByLabel('Sınıf kodu').count(), 0); await goster(c, 'aile-ayar')
})
await adim('Veli kartı da aynı aile hesabını açar; aynı e-postayla ikinci üyelik ve alınmış takma ad kabul edilmez', async () => {
  await cik(v); await bas(v, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(v, 'Veli: Üye Ol'); await aile(v, 'ADA', 1)(); await yaz(v, 'E-posta adresi', 'aile2@ornek.com'); await bas(v, 'Kod Gönder'); await v.getByText('Bu takma ad alınmış.').waitFor(); await goster(v, 'ad-alinmis'); esit(!!(await kisi('email', 'aile2@ornek.com')), false)
  esit(await v.getByRole('group', { name: 'Boştaki takma adlar' }).getByRole('button').count(), 3); await bas(v, 'ADA Yıldız'); esit(await v.getByLabel('Çocuğun takma adı').inputValue(), 'ADA Yıldız'); await bas(v, 'Ana Sayfa')
  await uyeOl(v, 'Veli', async () => { await aile(v, 'Can', 1)(); await goster(v, 'veli-form') }, 'aile2@ornek.com'); await ekran(v, 'kim')
  esit(await st(v, () => { const s = window.__mkStore.getState(); return [s.nickname, s.grade, s.stars] }), ['Can', 1, 0]) // önceki ailenin kaydı karışmaz
  await cik(v); await bas(v, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(v, 'Veli: Üye Ol'); await aile(v, 'Ece', 2)(); await yaz(v, 'E-posta adresi', 'aile@ornek.com'); await bas(v, 'Kod Gönder'); await v.getByText('zaten bir hesap var').waitFor(); await bas(v, 'Ana Sayfa')
})
await adim('adı başka hesapta olan eski öğrenci: ilerleme durur, önceki ailenin bilgisi taşınmaz, yeni ad seçer', async () => {
  await db.query(`insert into auth.users(email,sifre,onayli,meta) values('ogrenci@ornek.com',$1,true,'{"rol":"ogrenci"}')`, [SIFRE]); const u = await kisi('email', 'ogrenci@ornek.com')
  await db.query(`insert into public.ilerleme values($1,$2,now())`, [u.id, { nickname: 'Ada', grade: 4, stars: 77 }])
  await giris(v, 'ogrenci@ornek.com'); await ekran(v, 'kim'); esit(await st(v, () => { const s = window.__mkStore.getState(); return [s.nickname, s.grade, s.stars, s.limits.dailyMin] }), ['Ada', 4, 77, 0])
  await v.getByRole('dialog', { name: 'Yeni takma ad seç' }).waitFor(); await goster(v, 'ad-sec'); await yaz(v, 'Yeni takma ad', 'can'); await bas(v, 'Kaydet'); await v.getByText('Bu takma ad alınmış.').waitFor(); await yaz(v, 'Yeni takma ad', 'Efe'); await bas(v, 'Kaydet'); await v.waitForFunction(() => window.__mkStore.getState().nickname === 'Efe'); await bulutta("veri->>'nickname'='Efe'")
  await bas(v, /^Veli/); await ekran(v, 'parent'); await bas(v, 'Ayarlar'); await yaz(v, 'Hesap şifresi', SIFRE); await bas(v, 'Devam'); await v.getByRole('radio', { name: '30 dk' }).first().waitFor()
})
await adim('abonelik düğmesi hesap şifresi ister', async () => {
  await st(v, () => window.__mkStore.getState().go({ name: 'panel', sekme: 'abonelik' })); await bas(v, 'Menta Plus’a Geç'); await v.getByLabel('Hesap şifresi', { exact: true }).waitFor(); await goster(v, 'abonelik-onay'); await bas(v, 'Vazgeç')
})
await adim('kardeş eklenir, “Kim giriyor?”da seçilir, ilerlemeler karışmaz', async () => {
  const c = await cihaz('kardes', 1280, 800); await bas(c, 'Giriş Yap'); await yaz(c, 'E-posta adresi', 'aile@ornek.com'); await yaz(c, 'Şifre', SIFRE); await c.getByLabel('Şifre', { exact: true }).press('Enter')
  await bas(c, 'Veli: Ebeveyn Paneli'); await bas(c, 'Ayarlar'); await yaz(c, 'Hesap şifresi', SIFRE); await bas(c, 'Devam'); await bas(c, 'Kardeş ekle')
  await yaz(c, 'Kardeşin takma adı', 'Ada'); await c.getByRole('radio', { name: '1. sınıf' }).click(); await bas(c, 'Ekle'); await c.getByText('Bu takma ad alınmış').waitFor()
  await yaz(c, 'Kardeşin takma adı', 'Defne'); await bas(c, 'Ekle'); await c.getByText('Eklendi.').waitFor(); await goster(c, 'kardes-panel')
  await c.getByRole('switch', { name: 'Özeti aç' }).click(); await c.getByText('Açıldı.').waitFor(); esit((await db.query('select count(*)::int n from public.ozet_izni')).rows[0].n, 1)
  const once = await st(c, () => window.__mkStore.getState().stars)
  await c.reload(); await c.getByRole('heading', { name: 'Kim giriyor?' }).waitFor(); await c.getByRole('button', { name: 'Çocuk: Defne' }).waitFor(); await goster(c, 'kardes-kim'); await c.setViewportSize({ width: 390, height: 844 }); await goster(c, 'kardes-kim-telefon'); await c.setViewportSize({ width: 844, height: 390 }); await goster(c, 'kardes-kim-yatay')
  await bas(c, 'Çocuk: Defne'); await c.waitForFunction(() => window.__mkStore.getState().nickname === 'Defne' && window.__mkStore.getState().screen.name === 'panel'); esit(await st(c, () => [window.__mkStore.getState().stars, window.__mkStore.getState().grade]), [0, 1])
  await st(c, () => { window.__mkStore.setState({ stars: 7, screen: { name: 'kim' }, history: [] }) }); await bas(c, 'Çocuk: Ada'); await c.waitForFunction(() => window.__mkStore.getState().nickname === 'Ada'); esit(await st(c, () => window.__mkStore.getState().stars), once)
  esit((await db.query(`select (veri->>'stars')::int s from public.kardesler`)).rows, [{ s: 7 }])
  await c.setViewportSize({ width: 390, height: 844 }); await st(c, () => window.__mkStore.getState().go({ name: 'parent' })); await c.getByRole('radio', { name: 'Defne' }).click(); await c.waitForFunction(() => window.__mkStore.getState().nickname === 'Defne'); await goster(c, 'kardes-secim'); esit(await st(c, () => document.documentElement.scrollWidth <= innerWidth), true)
  await bas(c, 'Ayarlar'); await yaz(c, 'Hesap şifresi', SIFRE); await bas(c, 'Devam'); await bas(c, 'Defne adlı çocuğu sil'); await bas(c, 'Evet, sil'); await c.getByText('Defne silindi.').waitFor(); esit(await st(c, () => window.__mkStore.getState().nickname), 'Ada')
  const kod = (await db.query('select iptal from public.ozet_izni')).rows[0].iptal; await c.goto(`${process.env.URL ?? 'http://localhost:5173'}/?ozet-iptal=${kod}`); await c.getByText('e-postası kapatıldı').waitFor(); esit((await db.query('select count(*)::int n from public.ozet_izni')).rows[0].n, 0)
  await c.context().close()
})
await adim('öğretmen öğrencinin durumunu görür', async () => {
  await st(o, () => window.__mkStore.setState({ ogrenciListesi: ['Eski'] })); await o.waitForTimeout(300); esit(await o.getByText('Sınıf kodu olmayan öğrenciler').count(), 0); await st(o, () => window.__mkStore.setState({ ogrenciListesi: [] }))
  await o.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await o.getByRole('tab', { name: 'Öğrenciler' }).click(); await o.getByText('42 yıldız').first().waitFor(); await goster(o, 'ogretmen')
})
const cek = (p) => p.evaluate(() => window.dispatchEvent(new Event('focus')))
const odevHazirla = async (ad, kime, sorular) => {
  await bas(o, '2-A sınıfına ödev ver'); const d = o.getByRole('dialog', { name: 'Yeni ödev hazırla' }); await d.getByRole('heading', { name: '2-A sınıfına ödev ver' }).waitFor(); esit(await o.getByText('+ Yeni ödev hazırla').count(), 0)
  await d.getByLabel('1. Ödevin adı').fill(ad); await kime(d)
  if (ad === 'Toplama') { await goster(o, 'odev-bos'); await o.setViewportSize({ width: 390, height: 844 }); await goster(o, 'odev-bos-telefon'); await o.setViewportSize({ width: 1440, height: 860 }) }
  for (const [i, [soru, cevap]] of sorular.entries()) { await d.getByRole('button', { name: i ? '+ Soru ekle' : 'Soru yaz' }).click(); if (!i) await d.getByRole('radio', { name: 'Yazmalı' }).click(); await d.getByLabel(`${i + 1}. sorunun metni`).fill(soru); await d.getByLabel(/^Doğru cevap/).nth(i).fill(cevap) }
  if (ad === 'Toplama') { const [f] = await Promise.all([o.waitForEvent('filechooser'), d.getByRole('button', { name: 'Görsel ekle' }).first().click()]); await f.setFiles('public/paylas/mentaders.jpg'); await d.getByAltText('1. sorunun görseli').waitFor() }
  await goster(o, `odev-hazirla-${ad.slice(0, 5)}`); await d.getByRole('button', { name: 'Sınıfa ver' }).click()
}
const coz = async (p, ad, cevaplar) => {
  await st(p, () => window.__mkStore.getState().go({ name: 'panel' })); await cek(p); await p.getByRole('button', { name: new RegExp(ad) }).first().click()
  for (const [i, c] of cevaplar.entries()) { await p.getByLabel('Cevabını yaz').fill(c); await bas(p, i === cevaplar.length - 1 ? 'Bitir ✓' : 'Sonraki →'); await p.waitForTimeout(150) }
  await p.getByText('Öğretmenine ulaştı ✓').waitFor()
}
const k2 = await cihaz('sınıf üyesi', 820, 1180)
await adim('Sınıf Üyeliği kartı: kodla yeni aile hesabı açılır ve sınıfa katılınır', async () => {
  await bas(k2, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await goster(k2, 'uyelik-turleri-tablet'); await bas(k2, 'Sınıf Üyeliği: Üye Ol'); await yaz(k2, 'Çocuğun takma adı', 'Cem'); await yaz(k2, 'E-posta adresi', 'cem@ornek.com')
  await bas(k2, 'Kod Gönder'); await k2.getByRole('status').getByText('6 haneli sınıf kodunu').waitFor(); await yaz(k2, 'Sınıf kodu', sinifKodu.toLowerCase()); await goster(k2, 'sinif-form'); await bas(k2, 'Kod Gönder')
  await yaz(k2, 'E-postana gelen 6 haneli kod', '123456'); await yaz(k2, 'Yeni şifren', SIFRE); await bas(k2, 'Şifreyi Oluştur'); await k2.getByText('“2-A” sınıfına katıldın.').waitFor(); await goster(k2, 'sinif-katildi')
  esit(await st(k2, () => window.__mkStore.getState().grade), 2); await bas(k2, 'Çocuk: Cem'); await ekran(k2, 'panel'); await bulutta("veri->>'nickname'='Cem'")
})
await adim('hesabı olan aile Sınıf Üyeliği’nden kodla girer; yanlış kodda hesap yine açılır', async () => {
  const e = await cihaz('hesaplı'); await bas(e, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(e, 'Hesabım var, katıl'); await yaz(e, 'Sınıf kodu', 'ZZZZZZ'); await goster(e, 'sinif-giris'); await giris(e, 'aile2@ornek.com'); await e.getByText('sınıfa katılamadın').waitFor()
  await cik(e); await bas(e, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(e, 'Sınıf Üyeliği: Üye Ol'); await bas(e, 'Hesabınla katıl'); await yaz(e, 'Sınıf kodu', sinifKodu); await giris(e, 'aile2@ornek.com'); await e.getByText('“2-A” sınıfına katıldın.').waitFor(); await e.close()
})
await adim('öğretmen sınıfa ödev yükler: herkese kendiliğinden düşer, sonuç ve cevaplar öğretmende görünür', async () => {
  await o.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await o.getByText('3 öğrenci').waitFor()
  await o.getByRole('tab', { name: /^Ödevler/ }).click(); await odevHazirla('Toplama', async () => {}, [['2 + 2 kaç eder?', '4'], ['5 + 1 kaç eder?', '6'], ['Neden?', '']]); await o.getByText('“Toplama” 2-A sınıfına yüklendi.').waitFor()
  await coz(c, 'Toplama', ['4', '7', 'çünkü']); await c.getByText('Öğretmenin bakacak', { exact: true }).waitFor(); await goster(c, 'odev-bitti'); await o.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await bas(o, 'Toplama: 1 / 3 öğrenci yaptı'); await o.getByText('1/2 doğru').waitFor(); esit(await o.getByText('Yapmadı', { exact: true }).count(), 2); await goster(o, 'sinif-odev')
  await bas(o, 'Ada: ödevini gör'); const ic = o.getByRole('dialog', { name: 'Ada: Toplama' }); await ic.getByText('5 + 1 kaç eder?').waitFor(); await ic.getByText('Ada yazdı: 7').waitFor(); await ic.getByText('Doğru cevap: 6').waitFor(); await ic.getByAltText('1. sorunun görseli').waitFor(); await ic.getByRole('radio', { name: '3. soru: Doğru' }).click(); await o.getByText('2/3 doğru').waitFor({ state: 'attached' }); await goster(o, 'icerik-ogretmen'); await o.setViewportSize({ width: 390, height: 844 }); await goster(o, 'icerik-telefon'); await o.setViewportSize({ width: 1440, height: 860 }); await ic.getByRole('button', { name: 'Kapat' }).click(); await ic.waitFor({ state: 'detached' })
  await bas(o, 'Ödevin içeriği: Toplama'); await o.getByRole('dialog', { name: 'Toplama' }).getByText('Doğru cevap: 4').waitFor(); await o.getByRole('dialog', { name: 'Toplama' }).getByRole('button', { name: 'Kapat' }).click()
  await st(c, () => window.__mkStore.getState().go({ name: 'panel' })); await cek(c); await c.waitForFunction(() => Object.values(window.__mkStore.getState().odevSonuc).some((x) => x.durum === '101')); await c.getByText('Cevaplarını gör').first().waitFor(); await goster(c, 'odev-biten-liste'); await c.getByRole('button', { name: /Toplama/ }).first().click(); await c.getByText('Senin cevabın: 7').waitFor(); await c.getByText('Doğru cevap: 6').waitFor(); await goster(c, 'icerik-ogrenci')
})
await adim('ortak çalışma: sorular paylaşılır, herkes kendi bölümünü yapar, öğretmen gruba göre görür', async () => {
  await odevHazirla('Ortak proje', async (d) => {
    await d.getByRole('radio', { name: 'Ortak çalışma' }).click(); await d.getByRole('button', { name: '3 kişilik' }).click(); await d.getByText('1. grup').waitFor()
    await d.getByRole('button', { name: 'Soru yaz' }).click(); await d.getByLabel('1. sorunun metni').fill('x'); await d.getByRole('button', { name: 'Sınıfa ver' }).click(); await d.getByText('soru sayısından fazla').waitFor(); await d.getByLabel('1. soruyu sil').click()
  }, [['bir', '1'], ['iki', '2'], ['üç', '3'], ['dört', '4'], ['beş', '5'], ['altı', '6']])
  await o.getByText('“Ortak proje” 2-A sınıfına yüklendi.').waitFor(); await st(c, () => window.__mkStore.getState().go({ name: 'panel' })); await cek(c); await c.getByRole('button', { name: /Ortak proje/ }).first().click(); await c.getByText('Senin bölümün').waitFor(); await goster(c, 'ortak-odev')
  const benim = await st(c, () => window.__mkStore.getState().odevler.find((x) => x.baslik === 'Ortak proje').sinif.ortak.sorularim); esit([benim.length, benim[1] - benim[0]], [2, 3])
  // internet kesikken bitirilen bölüm kaybolmaz, sonra kendiliğinden gider
  await c.route(/odev_teslim/, (r) => r.abort()); for (const [i, q] of benim.entries()) { await c.getByLabel('Cevabını yaz').fill(String(q + 1)); await bas(c, i ? 'Bitir ✓' : 'Sonraki →'); await c.waitForTimeout(150) }
  await c.getByText('Şu an gönderilemedi').waitFor(); await c.unroute(/odev_teslim/); await st(c, () => window.__mkStore.getState().go({ name: 'panel' })); await cek(c)
  for (let i = 0; i < 40 && !(await db.query("select 1 from public.odev_teslimleri t join public.sinif_odevleri o on o.id=t.odev where o.gruplar is not null")).rows.length; i++) await c.waitForTimeout(200)
  await o.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await bas(o, 'Ortak proje: 1 / 3 öğrenci yaptı'); await o.getByText('1. grup · 1/3 bölüm bitti').waitFor(); await o.getByText('2/2 doğru').waitFor(); await goster(o, 'ortak-ogretmen')
  await st(k2, () => window.__mkStore.getState().go({ name: 'panel' })); await cek(k2); await k2.getByRole('button', { name: /Ortak proje/ }).first().waitFor(); await k2.waitForFunction(() => window.__mkStore.getState().odevler.find((x) => x.baslik === 'Ortak proje').sinif.ortak.uyeler.some((u) => u.ad === 'Ada' && u.bitti))
})
await adim('katılım sekmesi ve ödev silme: silinen ödev öğrenciden de kalkar', async () => {
  await o.getByRole('tab', { name: 'Öğrenciler' }).click(); await o.getByText('2/2', { exact: true }).waitFor(); await goster(o, 'katilim'); await o.setViewportSize({ width: 390, height: 844 }); await goster(o, 'katilim-telefon'); await o.getByRole('tab', { name: /^Ödevler/ }).click(); await bas(o, /^Ortak proje:/); await goster(o, 'ortak-telefon')
  const t = await st(o, () => document.documentElement.scrollWidth - innerWidth); if (t > 1) throw new Error(`telefonda ${t}px taşıyor`); await o.setViewportSize({ width: 1440, height: 860 })
  await bas(o, 'Ortak proje ödevini sil'); await bas(o, 'Evet, sil'); await o.getByRole('button', { name: /^Ortak proje:/ }).waitFor({ state: 'detached' }); await cek(k2); await k2.waitForFunction(() => !window.__mkStore.getState().odevler.some((x) => x.baslik === 'Ortak proje'))
})
await adim('öğretmen aynı panelden girer, “Kim giriyor?” sorulmaz', async () => {
  await st(o, () => window.__mkStore.getState().go({ name: 'kim' })); await bas(o, 'Hesaptan çık'); await o.waitForTimeout(600); await giris(o, 'ogretmen@ornek.com'); await ekran(o, 'panel')
})
await adim('türü yazılmamış eski hesapta bir kez sorulur', async () => {
  await db.query(`insert into auth.users(email,sifre,onayli) values('eski@ornek.com',$1,true)`, [SIFRE]); const e = await cihaz('eski')
  await e.getByRole('button', { name: 'Giriş Yap' }).click(); await yaz(e, 'E-posta adresi', 'eski@ornek.com'); await yaz(e, 'Şifre', SIFRE); await bas(e, /^Giriş Yap/); await e.getByRole('heading', { name: 'Nasıl devam edeceksin?' }).waitFor(); await bas(e, 'Öğretmen')
  await e.waitForFunction(() => window.__mkStore.getState().oturum); esit((await kisi('email', 'eski@ornek.com')).meta.rol, 'ogretmen')
})
await adim('şifre belirlemeden menüye dokunan içeri giremez', async () => {
  const e = await cihaz('yarım'); await bas(e, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(e, 'Öğrenci: Üye Ol'); await aile(e, 'Deniz', 2)(); await yaz(e, 'E-posta adresi', 'can@ornek.com'); await bas(e, 'Kod Gönder'); await yaz(e, 'E-postana gelen 6 haneli kod', '123456')
  await e.getByLabel('Yeni şifren').waitFor(); await bas(e, 'Ana Sayfa'); await e.waitForTimeout(500); await e.reload(); await e.getByRole('button', { name: 'Giriş Yap' }).first().waitFor(); await e.waitForTimeout(800); esit(await st(e, () => window.__mkStore.getState().oturum), false)
})
await adim('“Hesabım var, katıl”: şifresini unutan yeni şifreyle girince sınıfa yine katılır (sayfa yenilense de)', async () => {
  await db.query(`insert into auth.users(email,sifre,onayli,meta) values('unutan@ornek.com',$1,true,'{"rol":"ogrenci","takma_ad":"Su"}')`, [SIFRE]); const e = await cihaz('unutan', 390, 844)
  await bas(e, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(e, 'Hesabım var, katıl'); await yaz(e, 'Sınıf kodu', sinifKodu); await goster(e, 'sinif-giris-telefon'); await bas(e, 'Şifremi unuttum?')
  await yaz(e, 'E-posta adresi', 'unutan@ornek.com'); await bas(e, 'Kod Gönder'); await e.getByLabel('E-postana gelen 6 haneli kod').waitFor(); await e.reload()
  await yaz(e, 'E-postana gelen 6 haneli kod', '123456'); await yaz(e, 'Yeni şifren', 'Papatya77sari'); await bas(e, 'Şifreyi Kaydet'); await e.getByText('“2-A” sınıfına katıldın.').waitFor()
})
await adim('öğretmen hesabı “Hesabım var, katıl”dan girerse nedeni söylenir, içeri alınmaz; giriş penceresinden üyeliğe geçilir', async () => {
  const e = await cihaz('öğretmen-kod'); await bas(e, /^(Ücretsiz Başla|(Hemen )?Üye Ol)$/); await bas(e, 'Hesabım var, katıl'); await yaz(e, 'Sınıf kodu', sinifKodu); await giris(e, 'ogretmen@ornek.com')
  await e.getByText('Bu bir öğretmen hesabı.').waitFor(); esit(await st(e, () => window.__mkStore.getState().oturum), false); await e.reload(); await e.waitForTimeout(1500); esit(await st(e, () => window.__mkStore.getState().oturum), false)
  await e.getByRole('button', { name: 'Giriş Yap' }).first().click(); await e.getByRole('button', { name: 'Üye ol', exact: true }).click(); await e.getByRole('button', { name: 'Veli: Üye Ol' }).waitFor()
})
await b.close(); console.log(sorun.length ? sorun.join('\n') : '✓ sorun yok'); process.exit(sorun.length ? 1 : 0)
