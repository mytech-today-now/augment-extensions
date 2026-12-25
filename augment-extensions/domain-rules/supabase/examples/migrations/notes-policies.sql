-- Static teaching example. Applying this file changes schema and access rules.
-- Review it first and test only against a disposable local project.
-- The authenticated role receives row access only where these policies pass.

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

grant select, insert, update, delete on public.notes to authenticated;
alter table public.notes enable row level security;

create policy "owners can read notes"
  on public.notes for select to authenticated
  using ((select auth.uid()) = owner_id);

create policy "owners can add notes"
  on public.notes for insert to authenticated
  with check ((select auth.uid()) = owner_id);

create policy "owners can change notes"
  on public.notes for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "owners can remove notes"
  on public.notes for delete to authenticated
  using ((select auth.uid()) = owner_id);

-- Review role grants, exposed schemas, ownership and all other policies too.
-- Enabling RLS without a complete privilege and policy review is insufficient.
