-- Fields of experience: domain knowledge shown on Home and Experience.
-- Same access rules as the other content tables: anyone reads published rows, only the admin writes.

create table if not exists public.domains (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  summary text not null default '',
  highlights text[] not null default '{}',
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger domains_updated
before update on public.domains
for each row execute function public.set_updated_at();

alter table public.domains enable row level security;

create policy domains_public_read on public.domains
  for select to anon, authenticated using (published = true);
create policy domains_admin_read on public.domains
  for select to authenticated using (public.is_admin());
create policy domains_admin_insert on public.domains
  for insert to authenticated with check (public.is_admin());
create policy domains_admin_update on public.domains
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy domains_admin_delete on public.domains
  for delete to authenticated using (public.is_admin());

grant select on public.domains to anon, authenticated;
grant insert, update, delete on public.domains to authenticated;
