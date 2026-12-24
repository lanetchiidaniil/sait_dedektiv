-- Run schema.sql and cms-schema.sql first in the Supabase SQL Editor.
-- Match the allowlist against the signed-in user's confirmed email.
create or replace function public.is_site_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u
    join public.site_admin_allowlist a on a.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null
      and lower(u.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
  );
$$;
revoke all on function public.is_site_admin() from public, anon;
grant execute on function public.is_site_admin() to authenticated;

create table if not exists public.case_drafts (
  id text primary key check (id ~ '^case-[0-9]{2,}$'),
  document jsonb not null check (jsonb_typeof(document) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.case_drafts enable row level security;
revoke all on public.case_drafts from anon, authenticated;
grant select, insert, update, delete on public.case_drafts to authenticated;
drop policy if exists "Admins manage drafts" on public.case_drafts;
create policy "Admins manage drafts" on public.case_drafts for all to authenticated
  using (public.is_site_admin()) with check (public.is_site_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('case-images', 'case-images', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 2097152,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "Admins upload case images" on storage.objects;
create policy "Admins upload case images" on storage.objects for insert to authenticated
  with check (bucket_id = 'case-images' and public.is_site_admin());
drop policy if exists "Admins update case images" on storage.objects;
create policy "Admins update case images" on storage.objects for update to authenticated
  using (bucket_id = 'case-images' and public.is_site_admin())
  with check (bucket_id = 'case-images' and public.is_site_admin());
drop policy if exists "Admins delete case images" on storage.objects;
create policy "Admins delete case images" on storage.objects for delete to authenticated
  using (bucket_id = 'case-images' and public.is_site_admin());
