-- MentaClass · bulut kurulumu (Supabase → SQL Editor'e yapıştır, "Run")
-- Her hesabın ilerlemesi tek satırda saklanır. Satır güvenliği (RLS) açıktır:
-- bir hesap YALNIZCA kendi satırını okuyabilir, yazabilir, silebilir.

create table if not exists public.ilerleme (
  user_id uuid primary key references auth.users (id) on delete cascade,
  veri    jsonb not null default '{}'::jsonb,
  guncel  timestamptz not null default now()
);

alter table public.ilerleme enable row level security;

drop policy if exists "kendi satirini oku" on public.ilerleme;
drop policy if exists "kendi satirini ekle" on public.ilerleme;
drop policy if exists "kendi satirini guncelle" on public.ilerleme;
drop policy if exists "kendi satirini sil" on public.ilerleme;

create policy "kendi satirini oku" on public.ilerleme
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "kendi satirini ekle" on public.ilerleme
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "kendi satirini guncelle" on public.ilerleme
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "kendi satirini sil" on public.ilerleme
  for delete to authenticated using ((select auth.uid()) = user_id);
