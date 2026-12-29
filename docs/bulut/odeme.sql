-- Veli Premium abonelikleri. HENÜZ ÇALIŞTIRMA: yalnızca yayına alırken (docs/ODEME.md) SQL Editor'de "Run".
-- Yazma izni kimseye verilmez: kayıtları yalnızca ödeme sunucusu (service_role) yazar.
create table if not exists public.veli_abonelikleri (
  user_id        uuid primary key references auth.users (id) on delete cascade,
  musteri        text unique,
  abonelik       text unique,
  durum          text not null default 'yok',
  paket          text check (paket in ('plus_aylik', 'plus_yillik', 'pro_aylik', 'pro_yillik')),
  bitis          timestamptz,
  iptal_edilecek boolean not null default false,
  erisim         text,   -- billing: granted / grace_period / suspended / blocked
  odendi         boolean not null default false,
  deneme         jsonb,  -- açık ödeme sayfası: { paket, anahtar, id }
  guncel         timestamptz not null default now()
);
alter table public.veli_abonelikleri enable row level security;
revoke all on public.veli_abonelikleri from anon, authenticated;
grant select, insert, update, delete on public.veli_abonelikleri to service_role;

-- Velinin satış sözleşmesi onayı (Mesafeli Sözleşmeler Yönetmeliği m. 5/6 ve 20: ispat için en az 3 yıl saklanır).
-- Hesap silinse de kalır: bu yüzden auth.users'a bağlı değildir; ad, adres ve e-posta tutulmaz.
create table if not exists public.satis_onaylari (
  id      bigint generated always as identity primary key,
  user_id uuid not null,
  paket   text not null check (paket in ('plus_aylik', 'plus_yillik', 'pro_aylik', 'pro_yillik')),
  tutar   integer not null, -- kuruş
  metin   text not null,    -- onaylanan belgenin tarihi (src/odeme/satis.ts)
  zaman   timestamptz not null default now()
);
alter table public.satis_onaylari enable row level security;
revoke all on public.satis_onaylari from anon, authenticated;
grant select, insert on public.satis_onaylari to service_role;
