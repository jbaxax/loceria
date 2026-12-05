alter table public.catalogo
  add column if not exists numero integer generated always as identity (start with 101);

alter table public.catalogo
  add column if not exists codigo text unique;
