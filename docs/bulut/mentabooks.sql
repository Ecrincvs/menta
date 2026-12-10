-- MentaBooks · veritabanı kurulumu (Supabase → SQL Editor'e yapıştır, "Run")
-- Önce docs/bulut/kurulum.sql çalıştırılmış olmalı. Bu dosya yeniden çalıştırılabilir.
--
-- Güvenlik özeti
--  * Öğrenciler ve herkes: YALNIZCA onaylanmış + mağazası aktif kitapları ve aktif mağazaları görür.
--  * Öğretmen: yalnızca kendi mağazasını ve kitaplarını ekler/düzenler/siler. Onay, sponsorluk,
--    öne çıkarma ve görüntülenme alanlarını değiştiremez (tetikleyici geri alır).
--  * Kitap yükleme sınırı (Başlangıç 1 · Standart 3 · Pro sınırsız) VERİTABANINDA denetlenir.
--  * Abonelik ve ödeme kayıtlarını yalnızca yönetici yazar (ödeme sağlayıcısı bağlanınca sunucu işlevi yazar).
--  * Ücretsiz paket yoktur: aktif aboneliği olmayan öğretmenin mağazası pasiftir, kitap ekleyemez.

-- ------------------------------------------------------------------ yönetici
create table if not exists public.yoneticiler (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.yoneticiler enable row level security;
-- kimse istemciden okuyup yazamaz; yalnızca aşağıdaki işlev sorar
create or replace function public.yonetici_mi()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.yoneticiler y where y.user_id = (select auth.uid()));
$$;
grant execute on function public.yonetici_mi() to authenticated, anon;
-- YÖNETİCİYİ TANIMLA (bir kez, kendi e-postanla; hesabı önce uygulamadan aç):
--   insert into public.yoneticiler select id from auth.users where email = 'SENIN-EPOSTAN' on conflict do nothing;

-- ------------------------------------------------------------------ paketler
create table if not exists public.paketler (
  kod         text primary key,
  ad          text not null,
  aylik_tl    integer not null check (aylik_tl > 0),       -- ücretsiz paket olamaz
  kitap_siniri integer,                                     -- null = sınırsız
  istatistik  text not null default 'yok' check (istatistik in ('yok', 'temel', 'gelismis')),
  sponsorlu   boolean not null default false,               -- Görevlerim'de tanıtım + öne çıkanlar
  sira        integer not null default 0
);
insert into public.paketler (kod, ad, aylik_tl, kitap_siniri, istatistik, sponsorlu, sira) values
  ('baslangic', 'Başlangıç', 20, 1, 'yok', false, 1),
  ('standart',  'Standart',  50, 3, 'temel', false, 2),
  ('pro',       'Pro',      200, null, 'gelismis', true, 3)
on conflict (kod) do update set ad = excluded.ad, aylik_tl = excluded.aylik_tl, kitap_siniri = excluded.kitap_siniri,
  istatistik = excluded.istatistik, sponsorlu = excluded.sponsorlu, sira = excluded.sira;
alter table public.paketler enable row level security;
drop policy if exists "paketleri herkes okur" on public.paketler;
create policy "paketleri herkes okur" on public.paketler for select to anon, authenticated using (true);

-- ------------------------------------------------------------------ abonelikler
create table if not exists public.abonelikler (
  sahip     uuid primary key references auth.users (id) on delete cascade,
  paket     text not null references public.paketler (kod),
  -- bekliyor: öğretmen istedi, ödeme/onay bekleniyor · aktif · iptal: öğretmen ya da yönetici kapattı
  durum     text not null default 'bekliyor' check (durum in ('bekliyor', 'aktif', 'iptal')),
  bitis     timestamptz,                                    -- aktif dönemin sonu
  istenen   text references public.paketler (kod),          -- paket değişikliği isteği (yükseltme/düşürme)
  guncel    timestamptz not null default now()
);
alter table public.abonelikler enable row level security;

create or replace function public.abonelik_aktif(p_sahip uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.abonelikler a where a.sahip = p_sahip and a.durum = 'aktif' and (a.bitis is null or a.bitis > now()));
$$;
grant execute on function public.abonelik_aktif(uuid) to authenticated, anon;

drop policy if exists "abonelik: kendi satirini okur" on public.abonelikler;
drop policy if exists "abonelik: yonetici her seyi yapar" on public.abonelikler;
create policy "abonelik: kendi satirini okur" on public.abonelikler for select to authenticated using ((select auth.uid()) = sahip or public.yonetici_mi());
create policy "abonelik: yonetici her seyi yapar" on public.abonelikler for all to authenticated using (public.yonetici_mi()) with check (public.yonetici_mi());

-- Öğretmenin yapabildikleri (durumu kendisi 'aktif' yapamaz):
-- paket iste / değiştir: abonelik yoksa 'bekliyor' açar; varsa 'istenen' alanına yazar
create or replace function public.abonelik_iste(p_paket text)
returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := (select auth.uid());
begin
  if uid is null then raise exception 'oturum yok'; end if;
  if not exists (select 1 from public.paketler where kod = p_paket) then raise exception 'paket yok'; end if;
  insert into public.abonelikler (sahip, paket, durum) values (uid, p_paket, 'bekliyor')
  on conflict (sahip) do update set
    istenen = case when public.abonelikler.durum = 'aktif' then p_paket else null end,
    paket   = case when public.abonelikler.durum = 'aktif' then public.abonelikler.paket else p_paket end,
    durum   = case when public.abonelikler.durum = 'aktif' then 'aktif' else 'bekliyor' end,
    guncel  = now();
end; $$;
-- iptal: mağaza pasifleşir, kitaplar SİLİNMEZ
create or replace function public.abonelik_iptal()
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.abonelikler set durum = 'iptal', istenen = null, guncel = now() where sahip = (select auth.uid());
end; $$;
revoke all on function public.abonelik_iste(text), public.abonelik_iptal() from public, anon;
grant execute on function public.abonelik_iste(text), public.abonelik_iptal() to authenticated;

-- ödemeler (gelir takibi). Şimdilik yönetici elle işler; ödeme sağlayıcısı bağlanınca sunucu işlevi yazar.
create table if not exists public.odemeler (
  id        bigint generated always as identity primary key,
  sahip     uuid not null references auth.users (id) on delete cascade,
  paket     text not null references public.paketler (kod),
  tutar_tl  integer not null check (tutar_tl > 0),
  donem     date not null,                                  -- ödenen ayın ilk günü
  kaynak    text not null default 'elle',                   -- 'elle' | ödeme sağlayıcısının adı
  dis_kimlik text,                                          -- sağlayıcıdaki işlem numarası
  kayit     timestamptz not null default now(),
  unique (sahip, donem)
);
alter table public.odemeler enable row level security;
drop policy if exists "odeme: sahibi okur" on public.odemeler;
drop policy if exists "odeme: yonetici her seyi yapar" on public.odemeler;
create policy "odeme: sahibi okur" on public.odemeler for select to authenticated using ((select auth.uid()) = sahip or public.yonetici_mi());
create policy "odeme: yonetici her seyi yapar" on public.odemeler for all to authenticated using (public.yonetici_mi()) with check (public.yonetici_mi());

-- yönetici: aboneliği etkinleştir / paket değiştir + o ayın ödemesini kaydet (tek işlem)
create or replace function public.abonelik_etkinlestir(p_sahip uuid, p_paket text, p_ay integer default 1)
returns void language plpgsql security definer set search_path = '' as $$
declare fiyat integer;
begin
  if not public.yonetici_mi() then raise exception 'yetki yok'; end if;
  select aylik_tl into fiyat from public.paketler where kod = p_paket;
  if fiyat is null then raise exception 'paket yok'; end if;
  insert into public.abonelikler (sahip, paket, durum, bitis) values (p_sahip, p_paket, 'aktif', now() + make_interval(months => greatest(p_ay, 1)))
  on conflict (sahip) do update set paket = p_paket, durum = 'aktif', istenen = null,
    bitis = greatest(coalesce(public.abonelikler.bitis, now()), now()) + make_interval(months => greatest(p_ay, 1)), guncel = now();
  insert into public.odemeler (sahip, paket, tutar_tl, donem) values (p_sahip, p_paket, fiyat, date_trunc('month', now())::date)
  on conflict (sahip, donem) do update set paket = excluded.paket, tutar_tl = excluded.tutar_tl;
end; $$;
revoke all on function public.abonelik_etkinlestir(uuid, text, integer) from public, anon;
grant execute on function public.abonelik_etkinlestir(uuid, text, integer) to authenticated;

-- ------------------------------------------------------------------ mağazalar
create table if not exists public.magazalar (
  id         uuid primary key default gen_random_uuid(),
  sahip      uuid not null unique references auth.users (id) on delete cascade,
  ad         text not null check (char_length(ad) between 3 and 40),
  biyografi  text not null default '' check (char_length(biyografi) <= 600),
  uzmanlik   text not null default '' check (char_length(uzmanlik) <= 80),
  foto       text,                                          -- depodaki yol
  sosyal     jsonb not null default '{}'::jsonb,            -- {instagram, youtube, web}: yalnızca https bağlantıları
  askida     boolean not null default false,                -- yönetici kapattı
  olusturma  timestamptz not null default now()
);
alter table public.magazalar enable row level security;

create or replace function public.magaza_gorunur(m public.magazalar)
returns boolean language sql stable security definer set search_path = '' as $$
  select not m.askida and public.abonelik_aktif(m.sahip);
$$;
grant execute on function public.magaza_gorunur(public.magazalar) to authenticated, anon;

drop policy if exists "magaza: aktif olanlari herkes gorur" on public.magazalar;
drop policy if exists "magaza: sahibi ekler" on public.magazalar;
drop policy if exists "magaza: sahibi gunceller" on public.magazalar;
drop policy if exists "magaza: yonetici her seyi yapar" on public.magazalar;
create policy "magaza: aktif olanlari herkes gorur" on public.magazalar for select to anon, authenticated
  using (public.magaza_gorunur(magazalar) or (select auth.uid()) = sahip or public.yonetici_mi());
-- mağaza açmak için öğretmen hesabı gerekir (abonelik sonradan etkinleşir; o zamana kadar mağaza pasif görünür)
create policy "magaza: sahibi ekler" on public.magazalar for insert to authenticated
  with check ((select auth.uid()) = sahip and coalesce((select auth.jwt()) -> 'user_metadata' ->> 'rol', '') = 'ogretmen');
create policy "magaza: sahibi gunceller" on public.magazalar for update to authenticated
  using ((select auth.uid()) = sahip) with check ((select auth.uid()) = sahip);
create policy "magaza: yonetici her seyi yapar" on public.magazalar for all to authenticated using (public.yonetici_mi()) with check (public.yonetici_mi());

create or replace function public.magaza_koru() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not public.yonetici_mi() then
    new.askida := case when tg_op = 'UPDATE' then old.askida else false end;   -- askıya almayı yalnızca yönetici değiştirir
    if tg_op = 'UPDATE' then new.sahip := old.sahip; end if;
  end if;
  if exists (select 1 from jsonb_each_text(new.sosyal) s where s.value !~* '^https://[^\s]+$' or char_length(s.value) > 200) then
    raise exception 'sosyal bağlantılar https:// ile başlamalı';
  end if;
  return new;
end; $$;
drop trigger if exists magaza_koru on public.magazalar;
create trigger magaza_koru before insert or update on public.magazalar for each row execute function public.magaza_koru();

-- ------------------------------------------------------------------ kitaplar
create table if not exists public.kitaplar (
  id          uuid primary key default gen_random_uuid(),
  magaza      uuid not null references public.magazalar (id) on delete cascade,
  baslik      text not null check (char_length(baslik) between 3 and 80),
  aciklama    text not null default '' check (char_length(aciklama) <= 1500),
  tur         text not null check (tur in ('kitap', 'test', 'foy')),
  ders        text not null check (ders in ('matematik', 'turkce', 'fen', 'hayat', 'ingilizce')),
  sinif       smallint not null check (sinif between 1 and 4),
  kapak       text,                                         -- depodaki yol
  ornekler    text[] not null default '{}' check (coalesce(array_length(ornekler, 1), 0) <= 6),
  satin_alma  text not null check (satin_alma ~* '^https://[^\s]+$' and char_length(satin_alma) <= 300),
  onay        text not null default 'bekliyor' check (onay in ('bekliyor', 'onayli', 'red')),
  red_nedeni  text,
  sponsorlu   boolean not null default false,               -- Görevlerim'de gösterilir (yalnızca Pro + yönetici onayı)
  one_cikan   boolean not null default false,
  goruntulenme integer not null default 0,
  olusturma   timestamptz not null default now(),
  guncel      timestamptz not null default now()
);
create index if not exists kitaplar_magaza on public.kitaplar (magaza);
create index if not exists kitaplar_vitrin on public.kitaplar (onay, sinif, ders);
alter table public.kitaplar enable row level security;

create or replace function public.magaza_sahibi(p_magaza uuid)
returns uuid language sql stable security definer set search_path = '' as $$
  select sahip from public.magazalar where id = p_magaza;
$$;
create or replace function public.magaza_id_gorunur(p_magaza uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.magazalar m where m.id = p_magaza and not m.askida and public.abonelik_aktif(m.sahip));
$$;
grant execute on function public.magaza_sahibi(uuid), public.magaza_id_gorunur(uuid) to authenticated, anon;

drop policy if exists "kitap: onaylilari herkes gorur" on public.kitaplar;
drop policy if exists "kitap: sahibi ekler" on public.kitaplar;
drop policy if exists "kitap: sahibi gunceller" on public.kitaplar;
drop policy if exists "kitap: sahibi siler" on public.kitaplar;
drop policy if exists "kitap: yonetici her seyi yapar" on public.kitaplar;
create policy "kitap: onaylilari herkes gorur" on public.kitaplar for select to anon, authenticated
  using ((onay = 'onayli' and public.magaza_id_gorunur(magaza)) or public.magaza_sahibi(magaza) = (select auth.uid()) or public.yonetici_mi());
create policy "kitap: sahibi ekler" on public.kitaplar for insert to authenticated with check (public.magaza_sahibi(magaza) = (select auth.uid()));
create policy "kitap: sahibi gunceller" on public.kitaplar for update to authenticated
  using (public.magaza_sahibi(magaza) = (select auth.uid())) with check (public.magaza_sahibi(magaza) = (select auth.uid()));
create policy "kitap: sahibi siler" on public.kitaplar for delete to authenticated using (public.magaza_sahibi(magaza) = (select auth.uid()));
create policy "kitap: yonetici her seyi yapar" on public.kitaplar for all to authenticated using (public.yonetici_mi()) with check (public.yonetici_mi());

-- YÜKLEME SINIRI + korunan alanlar (istemci ne gönderirse göndersin burada denetlenir)
create or replace function public.kitap_koru() returns trigger language plpgsql security definer set search_path = '' as $$
declare v_sahip uuid; v_sinir integer; v_sponsor boolean; v_adet integer;
begin
  if public.yonetici_mi() then
    new.guncel := now();
    return new;
  end if;
  select m.sahip into v_sahip from public.magazalar m where m.id = new.magaza;
  if tg_op = 'INSERT' then
    if not public.abonelik_aktif(v_sahip) then raise exception 'ABONELIK_YOK: kitap eklemek için aktif abonelik gerekir'; end if;
    select p.kitap_siniri into v_sinir from public.abonelikler a join public.paketler p on p.kod = a.paket where a.sahip = v_sahip;
    select count(*) into v_adet from public.kitaplar k where k.magaza = new.magaza;
    if v_sinir is not null and v_adet >= v_sinir then raise exception 'SINIR_DOLDU: paketin % kitaba izin veriyor', v_sinir; end if;
    new.onay := 'bekliyor'; new.red_nedeni := null; new.sponsorlu := false; new.one_cikan := false; new.goruntulenme := 0;
  else
    new.magaza := old.magaza; new.goruntulenme := old.goruntulenme; new.sponsorlu := old.sponsorlu; new.one_cikan := old.one_cikan; new.olusturma := old.olusturma;
    -- içerik değiştiyse yeniden onaya düşer
    if (new.baslik, new.aciklama, new.tur, new.ders, new.sinif, new.kapak, new.ornekler, new.satin_alma)
       is distinct from (old.baslik, old.aciklama, old.tur, old.ders, old.sinif, old.kapak, old.ornekler, old.satin_alma) then
      new.onay := 'bekliyor'; new.red_nedeni := null;
    else
      new.onay := old.onay; new.red_nedeni := old.red_nedeni;
    end if;
  end if;
  new.guncel := now();
  return new;
end; $$;
drop trigger if exists kitap_koru on public.kitaplar;
create trigger kitap_koru before insert or update on public.kitaplar for each row execute function public.kitap_koru();

-- yönetici sponsorlu / öne çıkan işaretlerken paket denetimi (yalnızca Pro)
create or replace function public.kitap_isaretle(p_kitap uuid, p_sponsorlu boolean, p_one_cikan boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare v_pro boolean;
begin
  if not public.yonetici_mi() then raise exception 'yetki yok'; end if;
  select coalesce(p.sponsorlu, false) into v_pro from public.kitaplar k join public.magazalar m on m.id = k.magaza
    left join public.abonelikler a on a.sahip = m.sahip and a.durum = 'aktif' left join public.paketler p on p.kod = a.paket where k.id = p_kitap;
  if (p_sponsorlu or p_one_cikan) and not coalesce(v_pro, false) then raise exception 'PRO_GEREKLI: sponsorluk ve öne çıkarma yalnızca Pro pakette'; end if;
  update public.kitaplar set sponsorlu = p_sponsorlu, one_cikan = p_one_cikan where id = p_kitap;
end; $$;
revoke all on function public.kitap_isaretle(uuid, boolean, boolean) from public, anon;
grant execute on function public.kitap_isaretle(uuid, boolean, boolean) to authenticated;

-- ------------------------------------------------------------------ görüntülenme istatistikleri
create table if not exists public.kitap_gunluk (
  kitap uuid not null references public.kitaplar (id) on delete cascade,
  gun   date not null default current_date,
  sayi  integer not null default 0,
  primary key (kitap, gun)
);
alter table public.kitap_gunluk enable row level security;
drop policy if exists "istatistik: sahibi ve yonetici okur" on public.kitap_gunluk;
create policy "istatistik: sahibi ve yonetici okur" on public.kitap_gunluk for select to authenticated
  using (public.yonetici_mi() or exists (select 1 from public.kitaplar k where k.id = kitap and public.magaza_sahibi(k.magaza) = (select auth.uid())));
-- kitap sayfası açılınca çağrılır; kişi bilgisi tutulmaz, yalnızca günlük sayaç artar
create or replace function public.kitap_goruntule(p_kitap uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.kitaplar k where k.id = p_kitap and k.onay = 'onayli' and public.magaza_id_gorunur(k.magaza)) then return; end if;
  update public.kitaplar set goruntulenme = goruntulenme + 1 where id = p_kitap;
  insert into public.kitap_gunluk (kitap, gun, sayi) values (p_kitap, current_date, 1) on conflict (kitap, gun) do update set sayi = public.kitap_gunluk.sayi + 1;
end; $$;
grant execute on function public.kitap_goruntule(uuid) to authenticated, anon;

-- ------------------------------------------------------------------ yönetici özetleri
create or replace function public.aylik_gelir()
returns table (ay date, toplam_tl bigint, abone integer) language sql stable security definer set search_path = '' as $$
  select donem, sum(tutar_tl)::bigint, count(distinct sahip)::integer from public.odemeler where public.yonetici_mi() group by donem order by donem desc limit 24;
$$;
revoke all on function public.aylik_gelir() from public, anon;
grant execute on function public.aylik_gelir() to authenticated;
-- yönetici: abonelikleri öğretmen e-postasıyla listeler
create or replace function public.abonelik_listesi()
returns table (sahip uuid, eposta text, paket text, durum text, bitis timestamptz, istenen text, magaza_ad text, kitap_sayisi integer)
language sql stable security definer set search_path = '' as $$
  select a.sahip, u.email::text, a.paket, a.durum, a.bitis, a.istenen, m.ad, (select count(*)::integer from public.kitaplar k where k.magaza = m.id)
  from public.abonelikler a join auth.users u on u.id = a.sahip left join public.magazalar m on m.sahip = a.sahip
  where public.yonetici_mi() order by a.guncel desc;
$$;
revoke all on function public.abonelik_listesi() from public, anon;
grant execute on function public.abonelik_listesi() to authenticated;

-- ------------------------------------------------------------------ dosya deposu (kapak, örnek sayfa, profil fotoğrafı)
-- Herkes okur; yalnızca görsel, en çok 2 MB; herkes yalnızca KENDİ klasörüne (<kullanıcı kimliği>/...) yazar.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('kitaplar', 'kitaplar', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 2097152, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];
drop policy if exists "depo: kendi klasorune yazar" on storage.objects;
drop policy if exists "depo: kendi dosyasini gunceller" on storage.objects;
drop policy if exists "depo: kendi dosyasini siler" on storage.objects;
create policy "depo: kendi klasorune yazar" on storage.objects for insert to authenticated
  with check (bucket_id = 'kitaplar' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "depo: kendi dosyasini gunceller" on storage.objects for update to authenticated
  using (bucket_id = 'kitaplar' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "depo: kendi dosyasini siler" on storage.objects for delete to authenticated
  using (bucket_id = 'kitaplar' and ((storage.foldername(name))[1] = (select auth.uid())::text or public.yonetici_mi()));
