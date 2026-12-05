# Sabor de Casa — Plataforma de Receitas Culinárias

Aplicação web **didática** (Avaliação Prática de Desenvolvimento Front-end, Etapa 2 — tema 16, Felipe Messias Alves Correa).
Pessoas publicam receitas com ingredientes e avaliam as receitas dos outros; o administrador modera receitas e avaliações.
**Usa apenas dados fictícios.**

| Perfil | O que faz |
|---|---|
| `usuario` | Cria conta, publica/edita/exclui as **próprias** receitas, avalia receitas de **outras** pessoas (nota 1–5 + comentário) |
| `admin` | Tudo o que o usuário faz + modera: exclui qualquer receita ou avaliação, gerencia categorias, vê o painel de indicadores |

## Stack
React + Vite (JavaScript) · Tailwind CSS v4 · React Router · TanStack Query · Supabase (Auth, PostgreSQL, RLS) · GitHub · Vercel.

## Modelo de dados (5 tabelas)
`perfis` · `categorias_receitas` · `receitas` · `ingredientes` · `avaliacoes_receitas` — detalhes em [docs/concepcao.md](docs/concepcao.md); SQL em [database/schema.sql](database/schema.sql).

## Por onde começar
| Se você vai… | Leia |
|---|---|
| Entender o projeto | [docs/concepcao.md](docs/concepcao.md) |
| Ver quem pode o quê (RLS) | [specs/permissoes.md](specs/permissoes.md) |
| Ver telas, rotas e arquitetura | [specs/telas-e-rotas.md](specs/telas-e-rotas.md) · [specs/arquitetura.md](specs/arquitetura.md) |
| Rodar o banco | [database/README.md](database/README.md) |
| Testar a segurança | [docs/roteiro-testes.md](docs/roteiro-testes.md) |
| Decisões e dúvidas abertas | [docs/decisoes.md](docs/decisoes.md) · [docs/pendencias.md](docs/pendencias.md) |
| Regras de trabalho (pessoas e IA) | [HARNESS.md](HARNESS.md) |

## Como rodar (Windows, terminal do VS Code)
Pré-requisitos: Node.js 20.19+, npm e Git.

### 1. Supabase (uma vez)
1. Crie um projeto em supabase.com.
2. **Authentication → Providers → Email → desligue _Confirm email_** (em sala o envio de e-mail tem limite por hora).
3. **SQL Editor → New query:** cole [database/schema.sql](database/schema.sql) inteiro → **Run**. Depois cole [database/seed.sql](database/seed.sql) → **Run**.
4. **Project Settings → API:** copie a *Project URL* e a *publishable key*.

### 2. Front-end
```bash
cd frontend
npm install
copy .env.example .env      # preencha VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev                 # http://localhost:5173
```
Outros comandos: `npm run build` · `npm run lint` · `npm run preview`.

### 3. Primeiro administrador
Crie uma conta pelo app (`/cadastro`) e, no SQL Editor, promova-a:
```sql
update public.perfis set perfil = 'admin'
where user_id = (select id from auth.users where email = 'seu@email.com');
```
Saia e entre de novo: o menu mostra a área de moderação. (Depois de ter uma conta, rode também a PARTE 2 do `seed.sql` para receitas de exemplo.)

## Publicação (Vercel)
1. Suba o projeto para um repositório **público** no GitHub (`.env` nunca vai: está no `.gitignore`).
2. Vercel → *Add New Project* → importe o repositório → **Root Directory = `frontend`**, preset **Vite**.
3. Em *Environment Variables* crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`.
4. Depois do deploy, no Supabase → **Authentication → URL Configuration**, coloque o domínio da Vercel em *Site URL* e *Redirect URLs*.
5. `frontend/vercel.json` já redireciona todas as rotas para `index.html` (sem ele, F5 em `/minhas-receitas` dá 404).

## Checklist de entrega
- [ ] Schema e seed executados no Supabase; confirmação de e-mail desligada
- [ ] Um admin promovido por SQL
- [ ] Repositório público no GitHub, com README
- [ ] Deploy na Vercel funcionando (login, cadastro, F5 em rota interna)
- [ ] Domínio da Vercel em *Site URL* / *Redirect URLs*
- [ ] Vídeo de até 2 min (YouTube, não listado) mostrando: cadastro/login, publicar receita, avaliar, e o admin moderando
