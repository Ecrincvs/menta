-- MentaDers · bulut kurulumu (Supabase → SQL Editor'e yapıştır, "Run")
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

-- HESAP SİLME: giriş yapmış kullanıcı kendi hesabını uygulamanın içinden siler
-- (Ayarlar → Hesabımı sil). Hesap silinince ilerleme satırı da silinir (on delete cascade).
-- Bu bölüm sonradan eklendi: daha önce kurulum yaptıysan yalnızca bu bölümü yeniden çalıştırman yeter.
create or replace function public.hesabimi_sil()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'oturum yok';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.hesabimi_sil() from public, anon;
grant execute on function public.hesabimi_sil() to authenticated;
