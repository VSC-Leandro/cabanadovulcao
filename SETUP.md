# Cabana do Vulcão — Guia de Configuração

Este site é **estático** (React + Vite) e usa o **Supabase** (gratuito) para
guardar as publicações, o login dos administradores e as métricas de acesso.
Você sobe a pasta no Vercel normalmente — não há servidor para manter.

O site **já funciona sem o Supabase** (mostrando os textos de exemplo). Os
recursos de admin/posts/métricas "acendem" assim que você concluir os passos abaixo.

---

## 1. Criar o projeto no Supabase

1. Acesse <https://supabase.com> e crie uma conta (pode entrar com o Google).
2. Clique em **New project**, dê um nome (ex: `cabana-do-vulcao`) e defina uma
   senha de banco. Escolha a região mais próxima (ex: South America).
3. Espere ~1 minuto até o projeto ficar pronto.

## 2. Criar as tabelas

1. No menu lateral do Supabase, abra **SQL Editor**.
2. Abra o arquivo `supabase/schema.sql` deste projeto, copie **todo** o conteúdo
   e cole no editor.
3. Antes de rodar, na última linha troque `SEU_EMAIL@exemplo.com` pelo **seu
   e-mail** (o do dono do site).
4. Clique em **Run**. Deve aparecer "Success".

## 2b. Ativar o upload de imagens e documentos (Storage)

Para conseguir **enviar arquivos** (capa dos posts, imagens e documentos dentro
do conteúdo), rode também o arquivo `supabase/storage.sql`:

1. SQL Editor → **New query**.
2. Cole o conteúdo de `supabase/storage.sql` e clique em **Run**.

Isso cria um "balde" público chamado `media`, onde os arquivos ficam guardados.
Só administradores conseguem enviar; qualquer visitante consegue ver.

## 3. Pegar as chaves de conexão

1. No Supabase, vá em **Project Settings → API** (ou clique no botão **Connect**).
2. Copie:
   - **Project URL** → ex: `https://abcd1234.supabase.co`
   - A **chave pública**: use a *Publishable key* (`sb_publishable_...`) ou, se
     preferir, a *anon key* (legado). **Nunca** use a chave secreta no site.

## 4. Configurar o login por senha

1. No Supabase, vá em **Authentication → Sign In / Providers** e confirme que
   **Email** está ativado.
2. Para simplificar o primeiro acesso, em **Authentication → Settings**, você
   pode **desativar "Confirm email"**. (Mesmo assim o acesso é protegido: só
   quem está na lista de administradores consegue entrar no painel.)

## 5. Conectar no Vercel

Ao importar o projeto no Vercel (ou em **Settings → Environment Variables**),
adicione estas duas variáveis:

| Nome                       | Valor                                  |
| -------------------------- | -------------------------------------- |
| `VITE_SUPABASE_URL`        | a Project URL do passo 3               |
| `VITE_SUPABASE_ANON_KEY`   | a chave pública do passo 3             |

Marque as três opções (Production, Preview, Development) e faça o **deploy**.

> Dica: existe a integração oficial **Supabase + Vercel** (no Marketplace do
> Vercel) que sincroniza essas variáveis automaticamente, se preferir.

## 6. Primeiro acesso do dono

1. Abra `https://SEU-DOMINIO/admin`.
2. Clique em **Primeiro acesso**, informe o **mesmo e-mail** que você colocou no
   passo 2 e crie uma senha.
3. Pronto — você entra no painel com métricas, publicações e administradores.

---

## Como usar o painel

- **Métricas**: acessos de hoje, 7 dias, total e páginas mais visitadas.
- **Publicações**: criar, editar, publicar/despublicar e excluir notícias.
  Elas aparecem em `/novidades` e as 2 mais recentes na home.
- **Administradores**: adicione o e-mail de outra pessoa; depois ela vai em
  `/admin` → **Primeiro acesso** e cria a senha dela com esse e-mail.

## Rodar localmente (opcional)

```bash
npm install
cp .env.example .env.local   # preencha as variáveis VITE_SUPABASE_*
npm run dev                  # abre em http://localhost:3000
```

## Observações

- As imagens (capa e conteúdo) e os documentos agora são **enviados direto
  pelo painel** e ficam guardados no Supabase Storage (balde `media`).
- O editor de publicações é rico: negrito, itálico, sublinhado, títulos, listas,
  cores, **fontes e tamanhos**, links, imagens e documentos para download.
- O endereço do painel é `/admin` — não há link visível para ele no site.
- A contagem de acessos ignora as páginas do `/admin` (conta só visitantes).
