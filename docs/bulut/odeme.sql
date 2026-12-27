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
