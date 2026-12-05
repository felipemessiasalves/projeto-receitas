# Decisões registradas

| Data | Decisão | Situação |
|---|---|---|
| 2026-12-04 | Stack e estrutura de pastas iguais ao projeto de referência (React + Vite JS, Tailwind v4, Router, TanStack Query, Supabase, Vercel) | Aprovada (enunciado) |
| 2026-12-04 | Modelo de dados **exatamente** o do tema 16 (5 tabelas e colunas informadas); nenhuma coluna extra | Aprovada |
| 2026-12-04 | Perfil como texto com `check` (`admin`/`usuario`) na tabela `perfis`; cadastro público ligado, todo cadastro nasce `usuario` (trigger), primeiro admin por SQL | Aprovada (PROMPT 2) |
| 2026-12-04 | `receitas.user_id` e `avaliacoes_receitas.user_id` apontam para `perfis.user_id` (não direto para `auth.users`) para trazer o nome do autor numa só consulta | Proposta |
| 2026-12-04 | Moderação = admin exclui qualquer receita/avaliação e edita qualquer receita (sem status de aprovação, pois o modelo não prevê) | Proposta (P1) |
| 2026-12-04 | Admin gerencia categorias (criar, editar, desativar) — necessário para o catálogo existir | Proposta (P2) |
| 2026-12-04 | Não é permitido avaliar a própria receita; uma avaliação por usuário/receita (`unique`) | Proposta (P3) |
| 2026-12-04 | Telas exigem login (anônimo não lê nada); `anon` sem acesso no RLS | Proposta (P4) |
| 2026-12-04 | Média das notas calculada no front (`resumirNotas`), sem view nem coluna | Proposta |
| 2026-12-04 | Direção visual "cozinha de casa" (creme, terracota, oliva; títulos com serifa) | Proposta |
