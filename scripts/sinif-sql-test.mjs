/** Sınıf ödevleri SQL testi: gerçek dosyalar (docs/bulut) bellekteki Postgres'te çalışır. PGLITE=<klasör> node scripts/sinif-sql-test.mjs */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const { PGlite } = await import(pathToFileURL(path.join(process.env.PGLITE, 'node_modules/@electric-sql/pglite/dist/index.js')).href)
const db = new PGlite()
await db.exec(`create role anon; create role authenticated; create schema auth; create table auth.users(id uuid primary key default gen_random_uuid(), ad text, raw_user_meta_data jsonb, created_at timestamptz default now());
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true),'')::uuid $$; grant usage on schema auth, public to anon, authenticated;`)
for (const f of ['kurulum.sql', 'uyelik.sql', 'uyelik.sql']) await db.exec(fs.readFileSync(`docs/bulut/${f}`, 'utf8')) // ikinci kez çalıştırmak zararsız
const K = {}; for (const a of ['ogr', 'ogr2', 'ada', 'can', 'ece', 'dis']) K[a] = (await db.query('insert into auth.users(ad) values($1) returning id', [a])).rows[0].id
for (const a of ['ada', 'can', 'ece']) await db.query('insert into public.ilerleme values($1,$2,now())', [K[a], { nickname: a }])
const olarak = (kim, sql, par = []) => db.transaction(async (t) => { await t.query(`select set_config('request.uid',$1,true)`, [kim ? K[kim] : '']); await t.exec(`set local role ${kim ? 'authenticated' : 'anon'}`); return (await t.query(sql, par)).rows })
const bir = async (...a) => Object.values((await olarak(...a))[0])[0]
let kotu = 0
const esit = (ad, a, b) => { const ok = JSON.stringify(a) === JSON.stringify(b); if (!ok) kotu++; console.log(ok ? '•' : '✗', ad, ok ? '' : `${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`) }
const red = async (ad, f) => { try { await f(); kotu++; console.log('✗', ad, 'izin verildi') } catch { console.log('•', ad) } }
const S = await bir('ogr', `select public.sinif_ac('2-A',2)`)
for (const a of ['ada', 'can', 'ece']) await bir(a, 'select public.sinifa_katil($1)', [S.kod])
const odev = { baslik: 'Toplama', sorular: [{ soru: 'a', gorsel: 'data:x' }, { soru: 'b' }, { soru: 'c' }] }
const ver = (kim, hedef = null, grup = null, o = odev) => bir(kim, 'select public.sinif_odev_ver($1,$2,$3,$4)', [S.id, o, hedef, grup])
esit('başka öğretmen ödev veremez', (await ver('ogr2')).neden, 'sinif')
esit('öğrenci ödev veremez', (await ver('ada')).neden, 'sinif')
esit('boş ödev', (await ver('ogr', null, null, { baslik: 'x', sorular: [] })).neden, 'odev')
esit('sınıfta olmayan öğrenci', (await ver('ogr', [K.dis])).neden, 'ogrenci')
esit('tek kişilik grup', (await ver('ogr', null, JSON.stringify([{ ad: 'G', uyeler: [K.ada] }]))).neden, 'grup')
esit('iki grupta aynı öğrenci', (await ver('ogr', null, JSON.stringify([{ ad: 'G', uyeler: [K.ada, K.can] }, { ad: 'H', uyeler: [K.ada, K.ece] }]))).neden, 'grup')
const o1 = await ver('ogr'), o2 = await ver('ogr', [K.ada]), o3 = await ver('ogr', null, JSON.stringify([{ ad: 'Yıldızlar', uyeler: [K.ada, K.can] }]))
esit('ödevler verildi', [o1.ok, o2.ok, o3.ok], [true, true, true])
const benim = (kim, b = []) => olarak(kim, 'select * from public.sinif_odevlerim($1)', [b])
esit('herkes yalnız kendi ödevini görür', [(await benim('ada')).length, (await benim('can')).length, (await benim('ece')).length, (await benim('dis')).length], [3, 2, 1, 0])
esit('bilinen ödevin içeriği gönderilmez', (await benim('ece', [o1.id]))[0].odev, null)
const teslim = (kim, id, d = 2, p = 3, durum = '110') => bir(kim, 'select public.odev_teslim($1,$2,$3,$4,$5)', [id, JSON.stringify([0, 1, 'x']), d, p, durum])
esit('teslim', await teslim('ada', o1.id), true)
esit('kendine verilmeyen ödev teslim edilemez', [await teslim('can', o2.id), await teslim('ece', o3.id), await teslim('dis', o1.id)], [false, false, false])
esit('bozuk sonuç', [await teslim('can', o1.id, 5, 3), await teslim('can', o1.id, 1, 3, 'abc')], [false, false])
await teslim('ada', o1.id, 3, 3, '111'); await teslim('can', o3.id, 1, 1, '1')
const l = await olarak('ogr', 'select * from public.sinif_odev_listesi($1)', [S.id]); const l1 = l.find((x) => x.id === o1.id)
esit('öğretmen sonucu ve deneme sayısını görür', [l.length, l1.teslimler.length, l1.teslimler[0].dogru, l1.teslimler[0].deneme, 'gorsel' in l1.odev.sorular[0], l1.odev.sorular.map((x) => x.soru).join('')], [3, 1, 3, 2, false, 'abc'])
const g = (await benim('ada')).find((x) => x.id === o3.id).grup
esit('ortak çalışma: grup arkadaşının durumu', g, { ad: 'Yıldızlar', uyeler: [{ ad: 'ada', ben: true, bitti: false }, { ad: 'can', ben: false, bitti: true }] })
esit('başka öğretmen göremez', (await olarak('ogr2', 'select * from public.sinif_odev_listesi($1)', [S.id])).length, 0)
await olarak('ogr2', 'select public.sinif_odev_sil($1)', [o1.id]); esit('başka öğretmen silemez', (await benim('ece')).length, 1)
await red('tabloya doğrudan erişim yok', () => olarak('ada', 'select * from public.odev_teslimleri'))
await red('iç yardımcı çağrılamaz', () => olarak('ada', `select public.uyelik_grup('[]',$1)`, [K.ada]))
await red('oturumsuz çağrılamaz', () => olarak(null, 'select * from public.sinif_odevlerim()'))
await bir('ada', 'select public.siniftan_ayril($1)', [S.id]); esit('sınıftan ayrılan ödev görmez, teslim edemez', [(await benim('ada')).length, await teslim('ada', o1.id)], [0, false])
await olarak('ogr', 'select public.sinif_odev_sil($1)', [o1.id]); esit('öğretmen siler', (await benim('ece')).length, 0)
/* takma ad: her hesapta farklı */
const al = (kim, ad) => bir(kim, 'select public.takma_ad_al($1)', [ad]), bak = (kim, ad) => bir(kim, 'select public.takma_ad_bak($1)', [ad])
await db.query('truncate public.takma_adlar'); await db.query(`update public.ilerleme set veri = jsonb_build_object('nickname', case when user_id = $1 then 'ECRİN' else 'Ecrin' end) where user_id in ($1,$2)`, [K.ada, K.can])
await db.query(`update auth.users set created_at = now() - interval '1 day' where id = $1`, [K.can]); await db.exec(fs.readFileSync('docs/bulut/uyelik.sql', 'utf8'))
esit('eski hesaplarda aynı ad: en eski hesapta kalır', (await db.query('select kisi from public.takma_adlar where anahtar = $1', ['ecrin'])).rows, [{ kisi: K.can }])
const a1 = await al('ada', 'ecrin'); esit('alınmış ad verilmez, üç öneri gelir', [a1.ok, a1.neden, a1.oneri.length, a1.oneri.every((x) => x.length <= 16)], [false, 'alinmis', 3, true])
esit('önerilen ad alınır; kendi adı kendine boştur', [(await al('ada', a1.oneri[0])).ok, (await bak('ada', a1.oneri[0])).bos, (await bak('can', a1.oneri[0])).bos], [true, true, false])
esit('üye olurken (oturumsuz) sorulur', [(await bak(null, 'E c r i n')).bos, (await bak(null, 'Yeni Ad')).bos], [false, true])
esit('ad değişince eskisi boşa çıkar', [(await al('can', 'Işık')).ok, (await al('ece', 'Ecrin')).ok, (await al('ada', 'ISIK')).ok], [true, true, false])
esit('çok kısa ad alınmaz', (await al('ada', ' - ')).ok, false)
await red('takma ad tablosu okunamaz', () => olarak('ada', 'select * from public.takma_adlar'))
await red('oturumsuz ad alınamaz', () => olarak(null, `select public.takma_ad_al('Zed')`))
console.log(kotu ? `✗ ${kotu} sorun` : '✓ sorun yok'); process.exit(kotu ? 1 : 0)
