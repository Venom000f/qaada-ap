-- تسجيل الدخول بالاسم أو اسم المستخدم (انسخ الملف كله في SQL Editor ثم Run)
create extension if not exists pgcrypto with schema extensions;

-- عدّاد المحاولات الخاطئة، لا يقرأه أحد من التطبيق
create table if not exists public.login_tries (k text not null, at timestamptz not null default now());
alter table public.login_tries enable row level security;
revoke all on public.login_tries from anon, authenticated;

-- يرجع البريد فقط إذا كانت كلمة السر صحيحة
create or replace function public.login_email(who text, pw text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  w text := lower(trim(who));
  r record;
begin
  if w = '' or pw = '' or length(w) > 100 or length(pw) > 200 then return null; end if;
  delete from public.login_tries t where t.at < now() - interval '15 minutes';
  -- 8 محاولات خاطئة ثم انتظار 15 دقيقة
  if (select count(*) from public.login_tries t where t.k = w) >= 8 then return null; end if;
  for r in
    select u.email, u.encrypted_password from auth.users u join public.profiles p on p.id = u.id
    where lower(p.username) = w or lower(p.display_name) = w
    order by (lower(p.username) = w) desc nulls last limit 5
  loop
    if r.encrypted_password = extensions.crypt(pw, r.encrypted_password) then return r.email::text; end if;
  end loop;
  insert into public.login_tries (k) values (w);
  return null;
end $$;

revoke all on function public.login_email(text, text) from public;
grant execute on function public.login_email(text, text) to anon, authenticated;
