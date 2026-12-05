create table if not exists public.catalogo (
  id uuid primary key default gen_random_uuid(),
  clave text not null unique,
  nombre text not null,
  precio_normal numeric not null check (precio_normal > 0),
  precio_minimo numeric check (precio_minimo > 0),
  created_at timestamptz not null default now()
);

alter table public.catalogo enable row level security;

grant select, insert, update on public.catalogo to anon, authenticated;
revoke delete on public.catalogo from anon, authenticated;

drop policy if exists "catalogo_select" on public.catalogo;
create policy "catalogo_select" on public.catalogo for select using (true);
drop policy if exists "catalogo_insert" on public.catalogo;
create policy "catalogo_insert" on public.catalogo for insert with check (true);
drop policy if exists "catalogo_update" on public.catalogo;
create policy "catalogo_update" on public.catalogo for update using (true) with check (true);
