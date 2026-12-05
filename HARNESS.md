# HARNESS — como trabalhar neste repositório

> Regras, convenções e fluxo para o agente de IA **e** para as pessoas. `CLAUDE.md` e `AGENTS.md` só apontam para este arquivo: **edite sempre este**.
> O quê construir: [docs/concepcao.md](docs/concepcao.md). Etapas: [docs/roadmap.md](docs/roadmap.md). Histórico: [docs/relatorios/](docs/relatorios/README.md).

## Projeto em uma linha
**Sabor de Casa** — plataforma de receitas culinárias. Perfis: `admin` (modera receitas e avaliações) e `usuario` (publica e avalia receitas).

## Regras inegociáveis
1. **Uma etapa por vez**, com relatório em `docs/relatorios/R-NNN_AAAA-MM-DD_titulo.md` e atualização de roadmap, decisões e pendências.
2. **Banco é de quem entrega o projeto:** o agente escreve `database/schema.sql` comentado; quem executa no SQL Editor é a pessoa. O agente não altera o Supabase.
3. **Segredos fora do repositório.** No front só `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`. `service_role` nunca no front, no GitHub ou em `VITE_*`.
4. **Só dados fictícios.**
5. **Git:** um commit por etapa, `tipo(etapa-x.y): resumo`. Conferir `git status` antes do primeiro commit (`.env` não pode aparecer).
6. Dúvida de regra de negócio que muda o resultado → perguntar e registrar em `docs/pendencias.md`.

## Stack (não trocar sem perguntar)
React + Vite em **JavaScript**; Tailwind **v4** (`@tailwindcss/vite`); `react-router-dom`; `@tanstack/react-query` (`useQuery` lê, `useMutation` grava; `retry: 1`; `invalidateQueries` depois de gravar); Supabase via `@supabase/supabase-js`; Git, GitHub e Vercel.
**Não usar:** Redux, bibliotecas de componentes prontos, axios, backend próprio.

## Estrutura
```
├── HARNESS.md · CLAUDE.md · AGENTS.md · README.md
├── docs/       concepcao, roadmap, decisoes, pendencias, design, roteiro-testes, relatorios/
├── specs/      permissoes.md (RLS), telas-e-rotas.md, arquitetura.md
├── database/   schema.sql · seed.sql · README.md
└── frontend/src/{components,pages,contexts,services,routes}, App.jsx, main.jsx
```

## Convenções do banco
- Tabelas no plural, atributos no singular, `snake_case`. PK `id_<tabela no singular>`; sem chave composta (unicidade do par em `unique`).
- Nomes: `uk_<tabela>_<coluna>`, `chk_<tabela>_<regra>`, `fk_<tabela>_<referencia>`, `idx_<tabela>_<coluna>`.
- Desativar (`ativo = false`) em vez de excluir quando há histórico (categorias). Médias são **calculadas**, não armazenadas.
- **RLS em todas as tabelas.** Funções auxiliares (`is_admin()` etc.) com `security definer`.

## Convenções do frontend
- **Componente não chama o Supabase direto:** usa `services/`, que devolvem dados ou lançam o erro (`if (error) throw error`).
- Erro do banco vira mensagem em português num lugar só (`services/erros.js`); valores fixos do domínio em `services/dominio.js`.
- Toda tela com dados tem **Carregando, Erro (com "Tentar novamente"), Vazio e Sucesso**.
- Formulário controlado; o mesmo formulário cria e edita. Excluir/desativar sempre pede confirmação.
- Só Tailwind; mobile-first; acessível (contraste, foco visível, `label` em todo campo; cor nunca é o único indicador).
- Comentários didáticos em português ligando ao conteúdo da disciplina (props, state, Context, Router, useQuery).
- Lembrar sempre: **esconder link e proteger rota não protegem o dado; quem protege é o RLS.**

## Ao terminar uma etapa
Dizer: o que foi feito, conceito da disciplina aplicado, como testar e commit sugerido. Terminar com checklist do que a pessoa precisa fazer.
