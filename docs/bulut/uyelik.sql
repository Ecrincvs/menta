-- MentaDers · SINIF BAĞI: öğretmen ↔ sınıf ↔ öğrenci (veli ile çocuk aynı hesabı kullanır, aralarında bağ yoktur)
--            + TAKMA AD: her çocuğun takma adı farklıdır (takma_adlar) + KARDEŞLER (kardesler) + isimsiz SAYAÇ (sayac)
-- Önce kurulum.sql çalıştırılmış olmalı. Bu dosya yayına alınırken Supabase → SQL Editor'de bir kez "Run" edilir
-- (yeniden çalıştırmak zararsızdır).
--
-- Güvenlik: tablolara uygulamadan DOĞRUDAN erişim yoktur (RLS açık, kural yok, yetki alınmış).
-- Her şey aşağıdaki işlevlerle yapılır; hepsi auth.uid() ile çalışır.
--   · Öğretmen yalnızca kendi açtığı sınıfa kodla katılan öğrencinin özetini ve o sınıfa verdiği ödevlerin sonuçlarını görür.
--   · Öğrenci yalnızca kendi ödevini ve ortak çalışmada kendi grubundakilerin takma adını, bitirip bitirmediğini görür.
--   · Kod denemesi sınırlıdır (15 dakikada 10).

create table if not exists public.siniflar (
  id       uuid primary key default gen_random_uuid(),
  ogretmen uuid not null references auth.users (id) on delete cascade,
  ad       text not null check (char_length(ad) between 1 and 24),
  seviye   int  not null check (seviye between 1 and 4),
  kod      text not null unique,
  tarih    timestamptz not null default now()
);
create index if not exists siniflar_ogretmen on public.siniflar (ogretmen);
create table if not exists public.sinif_uyeleri (
  sinif   uuid not null references public.siniflar (id) on delete cascade,
  ogrenci uuid not null references auth.users (id) on delete cascade,
  tarih   timestamptz not null default now(),
  primary key (sinif, ogrenci)
);
create index if not exists sinif_uyeleri_ogrenci on public.sinif_uyeleri (ogrenci);
create table if not exists public.sinif_odevleri (
  id       uuid primary key default gen_random_uuid(),
  sinif    uuid not null references public.siniflar (id) on delete cascade,
  odev     jsonb not null,
  -- null: bütün sınıfa
  hedef    uuid[],
  -- ortak çalışma: [{ ad, uyeler: [öğrenci kimliği] }]; i. soru, grubun (i mod üye sayısı). üyesinindir
  gruplar  jsonb,
  tarih    timestamptz not null default now()
);
create index if not exists sinif_odevleri_sinif on public.sinif_odevleri (sinif);
create table if not exists public.odev_teslimleri (
  odev      uuid not null references public.sinif_odevleri (id) on delete cascade,
  ogrenci   uuid not null references auth.users (id) on delete cascade,
  cevaplar  jsonb not null,
  dogru     int  not null,
  puanlanan int  not null,
  durum     text not null,
  deneme    int  not null default 1,
  -- ilk teslim anı (geç teslim buna göre); son çözüm anı
  tarih     timestamptz not null default now(),
  cozum     timestamptz not null default now(),
  primary key (odev, ogrenci)
);
create index if not exists odev_teslimleri_ogrenci on public.odev_teslimleri (ogrenci);
create table if not exists public.kod_denemeleri (
  kisi  uuid not null references auth.users (id) on delete cascade,
  zaman timestamptz not null default now()
);
create index if not exists kod_denemeleri_kisi on public.kod_denemeleri (kisi, zaman);

do $$ declare t text; begin
  foreach t in array array['siniflar','sinif_uyeleri','sinif_odevleri','odev_teslimleri','kod_denemeleri'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

/* ---------------------------------------------------------------- iç yardımcılar (dışarıdan çağrılamaz) */
-- karışan harf/rakam (0 O 1 I) içermeyen 32'lik alfabeden kod
create or replace function public.uyelik_kod_uret(p_boy int) returns text language plpgsql volatile set search_path = '' as $$
declare b bytea := decode(replace(gen_random_uuid()::text, '-', ''), 'hex'); s text := ''; i int;
begin
  -- 6. ve 8. baytlar uuid sürüm bilgisidir, kullanılmaz
  foreach i in array (array[0,1,2,3,4,5,9,10])[1:p_boy] loop
    s := s || substr('23456789ABCDEFGHJKLMNPQRSTUVWXYZ', get_byte(b, i) % 32 + 1, 1);
  end loop;
  return s;
end $$;

create or replace function public.uyelik_ben() returns uuid language plpgsql stable set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'oturum yok'; end if;
  return auth.uid();
end $$;

-- denemeyi yazar; sınır aşıldıysa false
create or replace function public.uyelik_deneme(p_kisi uuid) returns boolean language plpgsql volatile security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext('kod:' || p_kisi::text));
  delete from public.kod_denemeleri where kisi = p_kisi and zaman < now() - interval '15 minutes';
  if (select count(*) from public.kod_denemeleri where kisi = p_kisi) >= 10 then return false; end if;
  insert into public.kod_denemeleri (kisi) values (p_kisi);
  return true;
end $$;

-- kaydın yalnızca adı verilen alanları
create or replace function public.uyelik_ozet(p_veri jsonb, p_alanlar text[]) returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_object_agg(e.key, e.value), '{}'::jsonb) from jsonb_each(coalesce(p_veri, '{}'::jsonb)) e where e.key = any (p_alanlar)
$$;

/* ---------------------------------------------------------------- öğretmen: sınıflar */
create or replace function public.sinif_ac(p_ad text, p_seviye int) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben(); v_ad text := left(btrim(coalesce(p_ad, '')), 24); v_kod text := public.uyelik_kod_uret(6); v_id uuid;
begin
  if v_ad = '' or p_seviye is null or p_seviye not between 1 and 4 then return jsonb_build_object('ok', false, 'neden', 'bilgi'); end if;
  if (select count(*) from public.siniflar where ogretmen = v_ben) >= 12 then return jsonb_build_object('ok', false, 'neden', 'dolu'); end if;
  insert into public.siniflar (ogretmen, ad, seviye, kod) values (v_ben, v_ad, p_seviye, v_kod) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id, 'kod', v_kod);
end $$;

create or replace function public.siniflarim() returns table (id uuid, ad text, seviye int, kod text, ogrenciler jsonb) language sql stable security definer set search_path = '' as $$
  select s.id, s.ad, s.seviye, s.kod,
         coalesce((select jsonb_agg(jsonb_build_object('id', u.ogrenci, 'guncel', i.guncel,
                     'veri', public.uyelik_ozet(i.veri, array['nickname','grade','stars','xp','gameResults','sessions'])) order by i.veri ->> 'nickname')
                     from public.sinif_uyeleri u left join public.ilerleme i on i.user_id = u.ogrenci where u.sinif = s.id), '[]'::jsonb)
    from public.siniflar s where s.ogretmen = (select auth.uid()) order by s.tarih
$$;

create or replace function public.sinif_sil(p_sinif uuid) returns void language sql volatile security definer set search_path = '' as $$
  delete from public.siniflar where id = p_sinif and ogretmen = (select auth.uid())
$$;

create or replace function public.siniftan_cikar(p_sinif uuid, p_ogrenci uuid) returns void language sql volatile security definer set search_path = '' as $$
  delete from public.sinif_uyeleri u using public.siniflar s
   where u.sinif = s.id and s.id = p_sinif and s.ogretmen = (select auth.uid()) and u.ogrenci = p_ogrenci
$$;

/* ---------------------------------------------------------------- öğrenci: sınıfa katılma */
create or replace function public.sinifa_katil(p_kod text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben(); v_s public.siniflar;
begin
  if not public.uyelik_deneme(v_ben) then return jsonb_build_object('ok', false, 'neden', 'cok'); end if;
  select * into v_s from public.siniflar where kod = upper(p_kod) and ogretmen <> v_ben for update;
  if v_s.id is null then return jsonb_build_object('ok', false, 'neden', 'kod'); end if;
  if not exists (select 1 from public.sinif_uyeleri where sinif = v_s.id and ogrenci = v_ben)
     and (select count(*) from public.sinif_uyeleri where sinif = v_s.id) >= 60 then return jsonb_build_object('ok', false, 'neden', 'dolu'); end if;
  insert into public.sinif_uyeleri (sinif, ogrenci) values (v_s.id, v_ben) on conflict do nothing;
  return jsonb_build_object('ok', true, 'id', v_s.id, 'ad', v_s.ad, 'seviye', v_s.seviye);
end $$;

create or replace function public.katildigim_siniflar() returns table (id uuid, ad text, seviye int) language sql stable security definer set search_path = '' as $$
  select s.id, s.ad, s.seviye from public.sinif_uyeleri u join public.siniflar s on s.id = u.sinif where u.ogrenci = (select auth.uid()) order by u.tarih
$$;

create or replace function public.siniftan_ayril(p_sinif uuid) returns void language sql volatile security definer set search_path = '' as $$
  delete from public.sinif_uyeleri where sinif = p_sinif and ogrenci = (select auth.uid())
$$;

/* ---------------------------------------------------------------- sınıfın ödevleri */
-- öğrencinin bu ödevdeki grubu (ortak çalışma değilse null)
create or replace function public.uyelik_grup(p_gruplar jsonb, p_kisi uuid) returns jsonb language sql immutable set search_path = '' as $$
  select g from jsonb_array_elements(case when jsonb_typeof(p_gruplar) = 'array' then p_gruplar else '[]'::jsonb end) g where g -> 'uyeler' ? p_kisi::text limit 1
$$;
-- ödev bu öğrenciye mi verildi
create or replace function public.uyelik_odev_benim(p_o public.sinif_odevleri, p_kisi uuid) returns boolean language sql stable set search_path = '' as $$
  select exists (select 1 from public.sinif_uyeleri u where u.sinif = p_o.sinif and u.ogrenci = p_kisi)
     and (p_o.hedef is null or p_kisi = any (p_o.hedef))
     and (p_o.gruplar is null or public.uyelik_grup(p_o.gruplar, p_kisi) is not null)
$$;

create or replace function public.sinif_odev_ver(p_sinif uuid, p_odev jsonb, p_hedef uuid[] default null, p_gruplar jsonb default null) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben(); v_id uuid; v_uye uuid[]; v_grup uuid[]; v_hedef uuid[] := p_hedef;
begin
  -- aynı anda iki ödev yüklenirken sınır aşılmasın
  perform 1 from public.siniflar where id = p_sinif and ogretmen = v_ben for update;
  if not found then return jsonb_build_object('ok', false, 'neden', 'sinif'); end if;
  if jsonb_typeof(p_odev -> 'sorular') is distinct from 'array' or jsonb_array_length(p_odev -> 'sorular') not between 1 and 60
     or btrim(coalesce(p_odev ->> 'baslik', '')) = '' then return jsonb_build_object('ok', false, 'neden', 'odev'); end if;
  if octet_length(p_odev::text) > 3000000 then return jsonb_build_object('ok', false, 'neden', 'buyuk'); end if;
  if (select count(*) from public.sinif_odevleri where sinif = p_sinif) >= 60 then return jsonb_build_object('ok', false, 'neden', 'dolu'); end if;
  select coalesce(array_agg(ogrenci), '{}') into v_uye from public.sinif_uyeleri where sinif = p_sinif;
  if p_gruplar is not null then
    if jsonb_typeof(p_gruplar) <> 'array' or jsonb_array_length(p_gruplar) not between 1 and 30
       or exists (select 1 from jsonb_array_elements(p_gruplar) g where jsonb_typeof(g -> 'uyeler') is distinct from 'array'
                   or jsonb_array_length(g -> 'uyeler') < 2 or jsonb_array_length(g -> 'uyeler') > jsonb_array_length(p_odev -> 'sorular')) then
      return jsonb_build_object('ok', false, 'neden', 'grup');
    end if;
    select array_agg(x::uuid) into v_grup from jsonb_array_elements(p_gruplar) g, jsonb_array_elements_text(g -> 'uyeler') x;
    -- bir öğrenci tek grupta olur
    if cardinality(v_grup) <> (select count(distinct x) from unnest(v_grup) x) then return jsonb_build_object('ok', false, 'neden', 'grup'); end if;
    v_hedef := v_grup;
  end if;
  if v_hedef is not null and (cardinality(v_hedef) = 0 or not v_hedef <@ v_uye) then return jsonb_build_object('ok', false, 'neden', 'ogrenci'); end if;
  insert into public.sinif_odevleri (sinif, odev, hedef, gruplar) values (p_sinif, p_odev, v_hedef, p_gruplar) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

-- öğretmen: sınıfın ödevleri ve teslimler (görseller listede gönderilmez)
create or replace function public.sinif_odev_listesi(p_sinif uuid) returns table (id uuid, odev jsonb, hedef uuid[], gruplar jsonb, tarih timestamptz, teslimler jsonb) language sql stable security definer set search_path = '' as $$
  select o.id,
         jsonb_set(o.odev, '{sorular}', (select jsonb_agg(q - 'gorsel' order by n) from jsonb_array_elements(o.odev -> 'sorular') with ordinality z (q, n))),
         o.hedef, o.gruplar, o.tarih,
         coalesce((select jsonb_agg(jsonb_build_object('ogrenci', t.ogrenci, 'cevaplar', t.cevaplar, 'dogru', t.dogru, 'puanlanan', t.puanlanan, 'durum', t.durum, 'deneme', t.deneme, 'tarih', t.tarih, 'cozum', t.cozum))
                     from public.odev_teslimleri t where t.odev = o.id), '[]'::jsonb)
    from public.sinif_odevleri o join public.siniflar s on s.id = o.sinif
   where o.sinif = p_sinif and s.ogretmen = (select auth.uid()) order by o.tarih desc
$$;

-- öğretmen: tek ödevin içeriği, görselleriyle (öğrencinin cevaplarına bakarken)
create or replace function public.sinif_odev_icerik(p_odev uuid) returns jsonb language sql stable security definer set search_path = '' as $$
  select o.odev from public.sinif_odevleri o join public.siniflar s on s.id = o.sinif where o.id = p_odev and s.ogretmen = (select auth.uid())
$$;

create or replace function public.sinif_odev_sil(p_odev uuid) returns void language sql volatile security definer set search_path = '' as $$
  delete from public.sinif_odevleri o using public.siniflar s where o.id = p_odev and s.id = o.sinif and s.ogretmen = (select auth.uid())
$$;

-- öğrenci: bana verilen ödevler. p_bilinen: cihazda olanların içeriği yeniden gönderilmez
create or replace function public.sinif_odevlerim(p_bilinen uuid[] default '{}') returns table (id uuid, sinif text, odev jsonb, tarih timestamptz, grup jsonb, cozum timestamptz) language sql stable security definer set search_path = '' as $$
  select o.id, s.ad, case when o.id = any (p_bilinen) then null else o.odev end, o.tarih,
         (select jsonb_build_object('ad', g ->> 'ad', 'uyeler', (
             select jsonb_agg(jsonb_build_object('ad', coalesce(i.veri ->> 'nickname', 'Arkadaşın'), 'ben', x = (select auth.uid())::text,
                                                 'bitti', exists (select 1 from public.odev_teslimleri t where t.odev = o.id and t.ogrenci = x::uuid)) order by n)
               from jsonb_array_elements_text(g -> 'uyeler') with ordinality z (x, n) left join public.ilerleme i on i.user_id = x::uuid))
            from public.uyelik_grup(o.gruplar, (select auth.uid())) g where g is not null),
         (select t.cozum from public.odev_teslimleri t where t.odev = o.id and t.ogrenci = (select auth.uid()))
    from public.sinif_odevleri o join public.siniflar s on s.id = o.sinif
   where public.uyelik_odev_benim(o, (select auth.uid())) order by o.tarih
$$;

create or replace function public.odev_teslim(p_odev uuid, p_cevaplar jsonb, p_dogru int, p_puanlanan int, p_durum text) returns boolean language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben(); v_o public.sinif_odevleri;
begin
  select * into v_o from public.sinif_odevleri where id = p_odev;
  if v_o.id is null or not public.uyelik_odev_benim(v_o, v_ben) then return false; end if;
  if jsonb_typeof(p_cevaplar) is distinct from 'array' or jsonb_array_length(p_cevaplar) > 60 or octet_length(p_cevaplar::text) > 120000
     or p_durum is null or p_durum !~ '^[01-]{1,60}$' or p_dogru is null or p_puanlanan is null or p_dogru < 0 or p_dogru > p_puanlanan or p_puanlanan > 60 then return false; end if;
  insert into public.odev_teslimleri (odev, ogrenci, cevaplar, dogru, puanlanan, durum) values (p_odev, v_ben, p_cevaplar, p_dogru, p_puanlanan, p_durum)
    on conflict (odev, ogrenci) do update set cevaplar = excluded.cevaplar, dogru = excluded.dogru, puanlanan = excluded.puanlanan, durum = excluded.durum,
      deneme = public.odev_teslimleri.deneme + 1, cozum = now();
  return true;
end $$;

-- öğretmen: açık uçlu soruları kontrol eder. p_durum: soru başına '1' doğru, '0' yanlış, '-' henüz bakılmadı; sayılar sunucuda hesaplanır
create or replace function public.odev_kontrol(p_odev uuid, p_ogrenci uuid, p_durum text, p_cozum timestamptz) returns boolean language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben();
begin
  if p_durum is null or p_durum !~ '^[01-]{1,60}$' then return false; end if;
  -- öğrenci bu arada yeniden yolladıysa (p_cozum eskiyse) eski cevaplara verilen işaret yazılmaz
  update public.odev_teslimleri t
     set durum = p_durum, dogru = length(replace(replace(p_durum, '0', ''), '-', '')), puanlanan = length(replace(p_durum, '-', ''))
    from public.sinif_odevleri o join public.siniflar s on s.id = o.sinif
   where t.odev = p_odev and t.ogrenci = p_ogrenci and o.id = t.odev and s.ogretmen = v_ben and length(t.durum) = length(p_durum) and t.cozum = p_cozum;
  return found;
end $$;
-- öğrenci: yolladığı ödevlerin (öğretmenin kontrolünden sonraki) sonucu
create or replace function public.odev_sonuclarim() returns table (odev uuid, durum text, dogru int, puanlanan int) language sql stable security definer set search_path = '' as $$
  select t.odev, t.durum, t.dogru, t.puanlanan from public.odev_teslimleri t where t.ogrenci = (select auth.uid())
$$;

/* ---------------------------------------------------------------- takma ad: her aile hesabında farklıdır */
-- büyük/küçük harf, boşluk, noktalama ve Türkçe harf farkı sayılmaz (src/bulut/takmaAd.ts → adAnahtari ile aynı)
create or replace function public.takma_ad_anahtar(p_ad text) returns text language sql immutable set search_path = '' as $$
  select regexp_replace(lower(translate(coalesce(p_ad, ''), 'İIıŞşĞğÜüÖöÇçÂâÎîÛû', 'iiissgguuooccaaiiuu')), '[[:space:][:punct:]]', '', 'g')
$$;
create table if not exists public.takma_adlar (
  kisi    uuid primary key references auth.users (id) on delete cascade,
  ad      text not null check (char_length(ad) between 1 and 16),
  anahtar text not null unique,
  tarih   timestamptz not null default now()
);
alter table public.takma_adlar enable row level security;
revoke all on public.takma_adlar from anon, authenticated;
-- bir hesapta birkaç çocuk olabilir: ilk çocuk sıfır kimlik, kardeşler kardesler.id
alter table public.takma_adlar add column if not exists cocuk uuid not null default '00000000-0000-0000-0000-000000000000';
alter table public.takma_adlar drop constraint if exists takma_adlar_pkey;
alter table public.takma_adlar drop constraint if exists takma_adlar_cocuk;
alter table public.takma_adlar add constraint takma_adlar_cocuk primary key (kisi, cocuk);

/* ---------------------------------------------------------------- kardeşler */
-- ilk çocuk ilerleme tablosundadır; ikinci ve sonraki çocukların kaydı burada durur (hesap başına en çok 3 kardeş)
create table if not exists public.kardesler (
  id     uuid primary key default gen_random_uuid(),
  hesap  uuid not null references auth.users (id) on delete cascade,
  veri   jsonb not null default '{}'::jsonb,
  guncel timestamptz not null default now(),
  tarih  timestamptz not null default now()
);
create index if not exists kardesler_hesap on public.kardesler (hesap);
alter table public.kardesler enable row level security;
revoke all on public.kardesler from anon, authenticated;
grant select, update (veri, guncel) on public.kardesler to authenticated;
drop policy if exists "kendi cocuklarini oku" on public.kardesler;
drop policy if exists "kendi cocugunu guncelle" on public.kardesler;
create policy "kendi cocuklarini oku" on public.kardesler for select to authenticated using ((select auth.uid()) = hesap);
create policy "kendi cocugunu guncelle" on public.kardesler for update to authenticated using ((select auth.uid()) = hesap) with check ((select auth.uid()) = hesap);

-- bugüne kadar açılmış hesaplar: aynı ad birkaç hesaptaysa en eski hesapta kalır, ötekilere girişte yeni ad sorulur
insert into public.takma_adlar (kisi, ad, anahtar)
select i.user_id, left(btrim(i.veri ->> 'nickname'), 16), public.takma_ad_anahtar(left(btrim(i.veri ->> 'nickname'), 16))
  from public.ilerleme i join auth.users u on u.id = i.user_id
 where coalesce(i.veri ->> 'rol', 'ogrenci') <> 'ogretmen' and coalesce(u.raw_user_meta_data ->> 'rol', 'ogrenci') <> 'ogretmen'
   and char_length(public.takma_ad_anahtar(left(btrim(i.veri ->> 'nickname'), 16))) >= 2
   and public.takma_ad_anahtar(i.veri ->> 'nickname') not in ('kasif', 'misafir')
 order by u.created_at
on conflict do nothing;

-- ad boşta mı; değilse boştaki üç öneri. Adın kime ait olduğu söylenmez. (Üye olurken henüz oturum yoktur: anon da çağırır)
create or replace function public.takma_ad_bak(p_ad text) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_ad text := left(btrim(coalesce(p_ad, '')), 16); v_oneri text[] := '{}'; v_aday text; v_ek text; i int := 0;
begin
  if char_length(public.takma_ad_anahtar(v_ad)) >= 2 and not exists (select 1 from public.takma_adlar where anahtar = public.takma_ad_anahtar(v_ad) and kisi is distinct from auth.uid()) then
    return jsonb_build_object('bos', true);
  end if;
  while coalesce(array_length(v_oneri, 1), 0) < 3 and i < 30 loop
    i := i + 1;
    v_ek := case when i <= 6 then (array[' Yıldız', ' Pati', ' Roket', ' Bulut', ' Gökçe', ' Deniz'])[i] else ' ' || (10 + floor(random() * 990))::int::text end;
    v_aday := btrim(left(v_ad, 16 - char_length(v_ek))) || v_ek;
    if not exists (select 1 from public.takma_adlar where anahtar = public.takma_ad_anahtar(v_aday)) and not v_aday = any (v_oneri) then v_oneri := v_oneri || v_aday; end if;
  end loop;
  return jsonb_build_object('bos', false, 'oneri', to_jsonb(v_oneri));
end $$;

-- adı açık hesaba yazar; hesabın önceki adı boşa çıkar. Aynı anda iki kişi isterse benzersizlik kuralı yalnız birine verir
drop function if exists public.takma_ad_al(text);
create or replace function public.takma_ad_al(p_ad text, p_cocuk uuid default null) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben(); v_ad text := left(btrim(coalesce(p_ad, '')), 16);
begin
  if char_length(public.takma_ad_anahtar(v_ad)) < 2 or (p_cocuk is not null and not exists (select 1 from public.kardesler where id = p_cocuk and hesap = v_ben)) then return jsonb_build_object('ok', false, 'neden', 'bilgi'); end if;
  begin
    insert into public.takma_adlar (kisi, cocuk, ad, anahtar) values (v_ben, coalesce(p_cocuk, '00000000-0000-0000-0000-000000000000'), v_ad, public.takma_ad_anahtar(v_ad))
      on conflict (kisi, cocuk) do update set ad = excluded.ad, anahtar = excluded.anahtar, tarih = now();
  exception when unique_violation then
    return public.takma_ad_bak(v_ad) || jsonb_build_object('ok', false, 'neden', 'alinmis');
  end;
  return jsonb_build_object('ok', true);
end $$;

-- kardeş ekler: adı ayırtır, boş kaydı açar
create or replace function public.kardes_ekle(p_ad text, p_sinif int) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben(); v_id uuid := gen_random_uuid(); v_ad text := left(btrim(coalesce(p_ad, '')), 16);
begin
  if char_length(public.takma_ad_anahtar(v_ad)) < 2 or p_sinif is null or p_sinif not between 1 and 4 then return jsonb_build_object('ok', false, 'neden', 'bilgi'); end if;
  perform pg_advisory_xact_lock(hashtext(v_ben::text));
  if (select count(*) from public.kardesler where hesap = v_ben) >= 3 then return jsonb_build_object('ok', false, 'neden', 'dolu'); end if;
  begin
    insert into public.takma_adlar (kisi, cocuk, ad, anahtar) values (v_ben, v_id, v_ad, public.takma_ad_anahtar(v_ad));
  exception when unique_violation then
    return public.takma_ad_bak(v_ad) || jsonb_build_object('ok', false, 'neden', 'alinmis');
  end;
  insert into public.kardesler (id, hesap, veri) values (v_id, v_ben, jsonb_build_object('nickname', v_ad, 'grade', p_sinif));
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;
create or replace function public.kardes_sil(p_id uuid) returns void language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben();
begin
  delete from public.kardesler where id = p_id and hesap = v_ben;
  if found then delete from public.takma_adlar where kisi = v_ben and cocuk = p_id; end if;
end $$;

/* ---------------------------------------------------------------- isimsiz sayaç */
-- yalnız “bugün şu kadar kez oldu” sayısı tutulur: kim, hangi cihaz, hangi adres yazılmaz (src/olcum/say.ts)
create table if not exists public.sayac (
  gun     date not null,
  olay    text not null,
  ayrinti text not null default '',
  adet    int  not null default 0,
  primary key (gun, olay, ayrinti)
);
alter table public.sayac enable row level security;
revoke all on public.sayac from anon, authenticated;
create or replace function public.say(p_olaylar jsonb) returns void language plpgsql volatile security definer set search_path = '' as $$
declare v jsonb; v_gun date := (now() at time zone 'Europe/Istanbul')::date; v_yer boolean;
begin
  if jsonb_typeof(p_olaylar) is distinct from 'array' or jsonb_array_length(p_olaylar) > 40 then return; end if;
  -- uydurma ayrıntılarla tablo şişirilemesin: günde en çok 4000 satır
  v_yer := (select count(*) from public.sayac where gun = v_gun) < 4000;
  for v in select x from jsonb_array_elements(p_olaylar) x order by x ->> 'o', x ->> 'a' loop
    if (v ->> 'o') in ('acilis', 'uyelik-ac', 'kod-gonder', 'uye-oldu', 'misafir', 'oyun-basla', 'oyun-bitti') and coalesce(v ->> 'a', '') ~ '^[a-z0-9çğıöşü-]{0,60}$' then
      update public.sayac set adet = least(adet + 1, 2000000000) where gun = v_gun and olay = v ->> 'o' and ayrinti = coalesce(v ->> 'a', '');
      if not found and v_yer then
        insert into public.sayac values (v_gun, v ->> 'o', coalesce(v ->> 'a', ''), 1) on conflict (gun, olay, ayrinti) do update set adet = public.sayac.adet + 1;
      end if;
    end if;
  end loop;
end $$;
-- okumak için SQL Editor: select * from sayac_ozet;   select * from sayac_oyun;
create or replace view public.sayac_ozet as
  select case olay when 'acilis' then '1. Site açıldı' when 'uyelik-ac' then '2. Üyelik formu açıldı' when 'kod-gonder' then '3. E-posta kodu istendi' when 'uye-oldu' then '4. Üye oldu'
                   when 'misafir' then '5. Üye olmadan denedi' when 'oyun-basla' then '6. Etkinlik başladı' else '7. Etkinlik bitti' end as olay,
         sum(adet) filter (where gun > current_date - 7) as son_7_gun, sum(adet) filter (where gun > current_date - 14 and gun <= current_date - 7) as onceki_7_gun, sum(adet) as toplam
    from public.sayac group by 1 order by 1;
create or replace view public.sayac_oyun as
  select ayrinti as etkinlik, sum(adet) filter (where olay = 'oyun-basla') as baslayan, coalesce(sum(adet) filter (where olay = 'oyun-bitti'), 0) as bitiren,
         round(100.0 * coalesce(sum(adet) filter (where olay = 'oyun-bitti'), 0) / nullif(sum(adet) filter (where olay = 'oyun-basla'), 0)) as bitirme_yuzdesi
    from public.sayac where olay in ('oyun-basla', 'oyun-bitti') and gun > current_date - 30 group by 1 having sum(adet) filter (where olay = 'oyun-basla') > 0 order by 2 desc;
revoke all on public.sayac_ozet, public.sayac_oyun from anon, authenticated;

/* ---------------------------------------------------------------- yetkiler */
do $$ declare f text; begin
  foreach f in array array['uyelik_kod_uret(int)','uyelik_ben()','uyelik_deneme(uuid)','uyelik_ozet(jsonb,text[])','uyelik_grup(jsonb,uuid)','uyelik_odev_benim(public.sinif_odevleri,uuid)','takma_ad_anahtar(text)'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
  end loop;
  foreach f in array array['sinif_ac(text,int)','siniflarim()','sinif_sil(uuid)','siniftan_cikar(uuid,uuid)','sinifa_katil(text)','katildigim_siniflar()','siniftan_ayril(uuid)',
                           'sinif_odev_ver(uuid,jsonb,uuid[],jsonb)','sinif_odev_listesi(uuid)','sinif_odev_icerik(uuid)','sinif_odev_sil(uuid)','sinif_odevlerim(uuid[])','odev_teslim(uuid,jsonb,int,int,text)','odev_kontrol(uuid,uuid,text,timestamptz)','odev_sonuclarim()','takma_ad_al(text,uuid)','takma_ad_bak(text)','kardes_ekle(text,int)','kardes_sil(uuid)','say(jsonb)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
grant execute on function public.takma_ad_bak(text) to anon;
grant execute on function public.say(jsonb) to anon;
