-- ============================================================
--  Cabana do Vulcão — Armazenamento de arquivos (Supabase Storage)
-- ============================================================
--  Rode este arquivo no SQL Editor DEPOIS do schema.sql.
--  Ele cria o "balde" público 'media' (imagens de capa, imagens
--  do conteúdo e documentos) e define quem pode enviar/apagar.
--  Pode rodar mais de uma vez sem problema.
-- ============================================================

-- 1. Cria o balde público chamado 'media'
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- 2. Permissões:
--    - Qualquer visitante PODE VER os arquivos (leitura pública).
--    - Só administradores podem enviar, atualizar ou apagar.
drop policy if exists "media_public_read"  on storage.objects;
drop policy if exists "media_admin_write"  on storage.objects;
drop policy if exists "media_admin_update" on storage.objects;
drop policy if exists "media_admin_delete" on storage.objects;

create policy "media_public_read" on storage.objects
  for select using (bucket_id = 'media');

create policy "media_admin_write" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());

create policy "media_admin_update" on storage.objects
  for update using (bucket_id = 'media' and public.is_admin());

create policy "media_admin_delete" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());
