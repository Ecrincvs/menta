-- MentaDers · VELİYE HAFTALIK ÖZET E-POSTASI (yalnız isteyen veliye)
-- Önce kurulum.sql ve uyelik.sql çalıştırılmış olmalı. Yeniden çalıştırmak zararsızdır.
-- Gönderim anahtarı burada YAZMAZ; bir kez ayrıca girilir (docs/bulut/KURULUM.md → “Haftalık özet”).
-- Sayılar çocuğun cihazında hesaplanır (src/plan/haftaOzet.ts → kayıttaki haftaOzet alanı); burada yalnız e-postaya dökülür.
-- Pazar, pazartesi ve salı 18.00'de çalışır, günde en çok 80 e-posta gönderir (Resend'in ücretsiz günlük sınırında üyelik kodlarına yer kalsın).

create extension if not exists pg_net;
create extension if not exists pg_cron;

create table if not exists public.ozet_izni (
  kisi      uuid primary key references auth.users (id) on delete cascade,
  iptal     uuid not null unique default gen_random_uuid(),
  tarih     timestamptz not null default now(),
  son_hafta date,
  istek     bigint,
  deneme    int not null default 0
);
alter table public.ozet_izni enable row level security;
revoke all on public.ozet_izni from anon, authenticated;

create or replace function public.ozet_izni_oku() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.ozet_izni where kisi = (select auth.uid()))
$$;
create or replace function public.ozet_izni_yaz(p_acik boolean) returns boolean language plpgsql volatile security definer set search_path = '' as $$
declare v_ben uuid := public.uyelik_ben();
begin
  if p_acik then insert into public.ozet_izni (kisi) values (v_ben) on conflict (kisi) do nothing;
  else delete from public.ozet_izni where kisi = v_ben; end if;
  return coalesce(p_acik, false);
end $$;
-- e-postadaki “Bu e-postayı istemiyorum” bağlantısı: giriş gerektirmez, kod yalnız o e-postada yazar
create or replace function public.ozet_iptal(p_kod uuid) returns void language sql volatile security definer set search_path = '' as $$
  delete from public.ozet_izni where iptal = p_kod
$$;

create or replace function public.ozet_yazi(p text) returns text language sql immutable set search_path = '' as $$
  select replace(replace(replace(replace(left(coalesce(p, ''), 60), '&', '&amp;'), '<', '&lt;'), '>', '&gt;'), '"', '&quot;')
$$;
create or replace function public.ozet_konular(p jsonb) returns text language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(p) = 'array' then (select string_agg(public.ozet_yazi(x), ', ') from (select x from jsonb_array_elements_text(p) x limit 3) t) end
$$;
-- bir çocuğun bölümü; o hafta hiç çalışılmadıysa null
create or replace function public.ozet_bolum(p_veri jsonb, p_hafta date) returns text language sql stable set search_path = '' as $$
  select '<div style="margin:0 0 18px;padding:18px 20px;border-radius:18px;background:#f4f0ff"><div style="font-size:20px;font-weight:600;color:#1f1a4d">' || public.ozet_yazi(p_veri ->> 'nickname') || '</div>'
      || '<p style="margin:8px 0 0">Bu hafta <b>' || (o ->> 'gun')::int || ' gün</b> çalıştı, <b>' || (o ->> 'etkinlik')::int || ' etkinlik</b> bitirdi' || case when (o ->> 'dk')::int > 0 then ' (' || (o ->> 'dk')::int || ' dakika)' else '' end || '.</p>'
      || coalesce('<p style="margin:8px 0 0"><b>İyi gittiği konular:</b> ' || public.ozet_konular(o -> 'iyi') || '</p>', '')
      || coalesce('<p style="margin:8px 0 0"><b>Biraz daha çalışması gereken konular:</b> ' || public.ozet_konular(o -> 'zor') || '</p>', '') || '</div>'
    from (select p_veri -> 'haftaOzet' -> p_hafta::text as o) t
   where jsonb_typeof(o) = 'object' and coalesce(o ->> 'gun', '') ~ '^[1-7]$' and coalesce(o ->> 'etkinlik', '') ~ '^[0-9]{1,3}$' and coalesce(o ->> 'dk', '') ~ '^[0-9]{1,4}$'
$$;

create or replace function public.ozet_gonder() returns int language plpgsql volatile security definer set search_path = '' as $$
declare
  -- pazar: bu hafta; pazartesi ve salı: biten hafta (haftanın pazartesisi)
  v_hafta date := date_trunc('week', ((now() at time zone 'Europe/Istanbul')::date - 6)::timestamp)::date;
  v_anahtar text; v_posta jsonb; v_kisiler uuid[]; v_istek bigint;
begin
  select decrypted_secret into v_anahtar from vault.decrypted_secrets where name = 'resend_ozet';
  if v_anahtar is null then return 0; end if;
  -- önceki gönderim sunucuda reddedildiyse (en çok 3 kez) yeniden denenir
  update public.ozet_izni i set son_hafta = null, deneme = i.deneme + 1 from net._http_response r
   where r.id = i.istek and i.son_hafta = v_hafta and i.deneme < 3 and (r.status_code >= 400 or r.timed_out);
  with aday as (
    select i.kisi, i.iptal, u.email,
           (select string_agg(b, '' order by sira, tarih) from (
              select 0 as sira, null::timestamptz as tarih, public.ozet_bolum(l.veri, v_hafta) as b from public.ilerleme l where l.user_id = i.kisi and coalesce(l.veri ->> 'rol', 'ogrenci') <> 'ogretmen'
              union all select 1, k.tarih, public.ozet_bolum(k.veri, v_hafta) from public.kardesler k where k.hesap = i.kisi) z) as govde
      from public.ozet_izni i join auth.users u on u.id = i.kisi
     where i.son_hafta is distinct from v_hafta and u.email is not null and u.email_confirmed_at is not null
  ), secilen as (select * from aday where govde is not null order by kisi limit 80)
  select array_agg(kisi), jsonb_agg(jsonb_build_object(
      'from', 'MentaDers <bildirim@mentaders.com>', 'to', jsonb_build_array(email), 'subject', 'MentaDers: çocuğunuzun haftası',
      'headers', jsonb_build_object('List-Unsubscribe', '<https://mentaders.com/?ozet-iptal=' || iptal || '>'),
      'html', '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#3b3560;max-width:560px;margin:0 auto;padding:24px 16px">'
        || '<div style="font-size:26px;font-weight:700;margin:0 0 6px"><span style="color:#1f1a4d">Menta</span><span style="color:#7b5fe0">Ders</span></div><p style="margin:0 0 18px">Merhaba, haftalık özetiniz hazır.</p>' || govde
        || '<p style="margin:22px 0"><a href="https://mentaders.com/" style="display:inline-block;padding:13px 26px;border-radius:999px;background:#5b3fd6;color:#fff;text-decoration:none;font-weight:600">MentaDers’i aç</a></p>'
        || '<p style="font-size:13px;color:#6f6a8c">Bu e-postayı Ebeveyn Paneli’nde siz istediğiniz için aldınız. <a href="https://mentaders.com/?ozet-iptal=' || iptal || '" style="color:#5b3fd6">Artık istemiyorum</a></p></div>'))
    into v_kisiler, v_posta from secilen;
  if v_kisiler is null then return 0; end if;
  select net.http_post(url := 'https://api.resend.com/emails/batch', body := v_posta, headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || v_anahtar), timeout_milliseconds := 20000) into v_istek;
  update public.ozet_izni set deneme = case when son_hafta is null then deneme else 0 end, son_hafta = v_hafta, istek = v_istek where kisi = any (v_kisiler);
  return array_length(v_kisiler, 1);
end $$;

do $$ declare f text; begin
  foreach f in array array['ozet_yazi(text)','ozet_konular(jsonb)','ozet_bolum(jsonb,date)','ozet_gonder()','ozet_izni_oku()','ozet_izni_yaz(boolean)','ozet_iptal(uuid)'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
  end loop;
end $$;
grant execute on function public.ozet_izni_oku(), public.ozet_izni_yaz(boolean) to authenticated;
grant execute on function public.ozet_iptal(uuid) to anon, authenticated;

-- 15.00 UTC = Türkiye 18.00
select cron.schedule('haftalik-ozet', '0 15 * * 0,1,2', 'select public.ozet_gonder()');
