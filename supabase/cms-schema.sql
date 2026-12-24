-- Safe, additive foundation for the case content manager.
-- Run after schema.sql in Supabase SQL Editor. No existing tables are changed.

create table if not exists public.site_admin_allowlist (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);

create table if not exists public.case_documents (
  id text primary key check (id ~ '^case-[0-9]{2,}$'),
  document jsonb not null check (jsonb_typeof(document) = 'object'),
  published boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

alter table public.site_admin_allowlist enable row level security;
alter table public.case_documents enable row level security;

-- The allowlist has no client policies. Only database administrators may change it.
revoke all on public.site_admin_allowlist from anon, authenticated;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from auth.users u
    join public.site_admin_allowlist a on a.email = lower(u.email)
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null
      and lower(u.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
  );
$$;

revoke all on function public.is_site_admin() from public, anon;
grant execute on function public.is_site_admin() to authenticated;

drop policy if exists "Anyone can read published case documents" on public.case_documents;
create policy "Anyone can read published case documents"
  on public.case_documents for select to anon, authenticated
  using (published = true);

drop policy if exists "Admins can manage case documents" on public.case_documents;
create policy "Admins can manage case documents"
  on public.case_documents for all to authenticated
  using (public.is_site_admin())
  with check (public.is_site_admin());

revoke all on public.case_documents from anon, authenticated;
grant select on public.case_documents to anon, authenticated;
grant insert, update, delete on public.case_documents to authenticated;

create or replace function public.touch_case_document()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.updated_by := (select auth.uid());
  return new;
end;
$$;

drop trigger if exists case_documents_touch_updated_at on public.case_documents;
create trigger case_documents_touch_updated_at
  before update on public.case_documents
  for each row execute function public.touch_case_document();

-- After creating the admin account in Supabase Auth, add its email from the SQL
-- Editor only (never from the public app):
-- insert into public.site_admin_allowlist(email)
-- values (lower('ADMIN_EMAIL')) on conflict do nothing;
