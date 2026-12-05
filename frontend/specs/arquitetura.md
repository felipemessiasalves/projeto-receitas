# Arquitetura

```mermaid
flowchart LR
  U[Navegador<br/>React + Vite] -- supabase-js<br/>chave pública --> API[Supabase API]
  U -- login/cadastro --> AUTH[Supabase Auth]
  API -- RLS confere auth.uid --> DB[(PostgreSQL<br/>5 tabelas)]
  AUTH -- trigger cria perfil --> DB
  GH[GitHub main] -- deploy --> V[Vercel] --> U
```

- **Sem backend próprio.** O React fala direto com o Supabase; a segurança está no RLS.
- **Camadas do front:** `pages/` (telas) → `services/` (únicas que falam com o Supabase) → Supabase. `contexts/AuthContext` guarda sessão e perfil; `routes/` protege rotas; `components/` são peças reutilizáveis.
- **Dados:** `useQuery` lê (chaves `['receitas', ...]`, `['avaliacoes', ...]`, `['categorias']`); `useMutation` grava e chama `invalidateQueries`.
- **Cálculos:** média das notas em `services/dominio.js` (`resumirNotas`).

## Variáveis
| Nome | Onde | Público? |
|---|---|---|
| `VITE_SUPABASE_URL` | `frontend/.env` e painel da Vercel | sim |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | idem | sim (só funciona dentro do RLS) |
| `service_role` | **em lugar nenhum do projeto** | não |
