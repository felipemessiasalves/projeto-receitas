# R-000 — Entrega inicial da Plataforma de Receitas

| Campo | Valor |
|---|---|
| Data | 2026-12-04 |
| Commit | sugerido: `feat: plataforma de receitas (banco, auth, CRUD e moderação)` |
| Status | Concluído — aguardando execução do SQL e deploy |

## Pedido
Fazer o projeto do tema 16 (Plataforma de Receitas Culinárias) no padrão do projeto de referência enviado.

## O que foi feito
- Documentação: `README`, `HARNESS`, `docs/`, `specs/`.
- Banco: `database/schema.sql` (5 tabelas, trigger de perfil, RLS) e `seed.sql`.
- Front: auth (Context), rotas protegidas, CRUD de receitas com ingredientes, avaliações, moderação e categorias.

## Conceitos aplicados
Context, Router com rotas protegidas e `Outlet`, formulários controlados, `useEffect` com cleanup, `useQuery`/`useMutation`/`invalidateQueries`, RLS.

## Como testar
README (seção "Como rodar") e `docs/roteiro-testes.md`.

## Ação necessária
- [ ] Executar `schema.sql` e `seed.sql`; desligar confirmação de e-mail
- [ ] Promover o primeiro admin
- [ ] Responder as pendências P1–P5
- [ ] GitHub, Vercel e vídeo

## Verificação realizada
`npm run build` e `npm run lint` sem erros. **Não testado** contra um Supabase real (sem acesso ao seu projeto): rode o roteiro de testes.
