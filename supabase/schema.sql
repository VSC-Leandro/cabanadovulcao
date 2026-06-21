-- ============================================================
--  Cabana do Vulcão — Banco de dados (Supabase / PostgreSQL)
-- ============================================================
--  Como usar:
--  1. No painel do Supabase, abra "SQL Editor".
--  2. Cole TODO este arquivo e clique em "Run".
--  3. No final, troque 'SEU_EMAIL@exemplo.com' pelo seu e-mail
--     e rode aquela linha novamente (ou edite antes de rodar).
--  Pode rodar este arquivo mais de uma vez sem problema.
-- ============================================================

-- ---------- TABELAS ----------

-- Publicações / Notícias
create table if not exists public.posts (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  slug          text not null unique,
  excerpt       text default '',
  content       text not null default '',
  cover_image_url text default '',
  published     boolean not null default false,
  author_email  text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Lista de administradores (allowlist por e-mail).
-- Quem tiver o e-mail aqui e criar conta no Supabase Auth vira admin.
create table if not exists public.admins (
  email      text primary key,
  name       text default '',
  created_at timestamptz not null default now()
);

-- Registro de acessos (para as métricas)
create table if not exists public.page_views (
  id         bigint generated always as identity primary key,
  path       text not null,
  created_at timestamptz not null default now()
);
create index if not exists page_views_created_idx on public.page_views (created_at);

-- ---------- FUNÇÃO: o usuário atual é admin? ----------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins a
    where a.email = (auth.jwt() ->> 'email')
  );
$$;

-- ---------- SEGURANÇA (Row Level Security) ----------
alter table public.posts      enable row level security;
alter table public.admins     enable row level security;
alter table public.page_views enable row level security;

-- POSTS: visitante lê só os publicados; admin faz tudo.
drop policy if exists "posts_public_read"  on public.posts;
drop policy if exists "posts_admin_read"   on public.posts;
drop policy if exists "posts_admin_insert" on public.posts;
drop policy if exists "posts_admin_update" on public.posts;
drop policy if exists "posts_admin_delete" on public.posts;

create policy "posts_public_read"  on public.posts for select using (published = true);
create policy "posts_admin_read"   on public.posts for select using (public.is_admin());
create policy "posts_admin_insert" on public.posts for insert with check (public.is_admin());
create policy "posts_admin_update" on public.posts for update using (public.is_admin()) with check (public.is_admin());
create policy "posts_admin_delete" on public.posts for delete using (public.is_admin());

-- ADMINS: só admin enxerga e gerencia.
drop policy if exists "admins_read"   on public.admins;
drop policy if exists "admins_insert" on public.admins;
drop policy if exists "admins_delete" on public.admins;

create policy "admins_read"   on public.admins for select using (public.is_admin());
create policy "admins_insert" on public.admins for insert with check (public.is_admin());
create policy "admins_delete" on public.admins for delete using (public.is_admin());

-- PAGE VIEWS: qualquer visitante registra acesso; só admin lê.
drop policy if exists "views_insert" on public.page_views;
drop policy if exists "views_read"   on public.page_views;

create policy "views_insert" on public.page_views for insert with check (true);
create policy "views_read"   on public.page_views for select using (public.is_admin());

-- ---------- FUNÇÃO: métricas agregadas (só admin) ----------
create or replace function public.get_metrics()
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  result json;
begin
  if not public.is_admin() then
    raise exception 'Acesso negado';
  end if;

  select json_build_object(
    'total',   (select count(*) from page_views),
    'today',   (select count(*) from page_views where created_at >= date_trunc('day', now())),
    'last7',   (select count(*) from page_views where created_at >= now() - interval '7 days'),
    'last30',  (select count(*) from page_views where created_at >= now() - interval '30 days'),
    'post_count',      (select count(*) from posts),
    'published_count', (select count(*) from posts where published = true),
    'by_path', (
      select coalesce(json_agg(row_to_json(t)), '[]'::json) from (
        select path, count(*)::int as views
        from page_views group by path order by count(*) desc limit 15
      ) t
    ),
    'daily', (
      select coalesce(json_agg(row_to_json(d)), '[]'::json) from (
        select to_char(date_trunc('day', created_at), 'YYYY-MM-DD') as day,
               count(*)::int as views
        from page_views
        where created_at >= now() - interval '14 days'
        group by 1 order by 1
      ) d
    )
  ) into result;

  return result;
end;
$$;

grant execute on function public.is_admin()  to anon, authenticated;
grant execute on function public.get_metrics() to anon, authenticated;

-- ============================================================
--  PRIMEIRO ADMIN — troque pelo SEU e-mail e rode esta linha:
-- ============================================================
insert into public.admins (email, name)
values ('SEU_EMAIL@exemplo.com', 'Dono da Cabana')
on conflict (email) do nothing;
