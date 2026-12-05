# Telas e rotas

| Rota | Tela | Acesso |
|---|---|---|
| `/login` | Entrar | pública |
| `/cadastro` | Criar conta (nasce `usuario`) | pública |
| `/` | Receitas: busca por título + filtro por categoria | logado |
| `/receitas/:idReceita` | Detalhe: ingredientes, preparo, média, avaliar, lista de avaliações | logado |
| `/receitas/nova` | Publicar receita (formulário com ingredientes dinâmicos) | logado |
| `/receitas/:idReceita/editar` | Editar (mesmo formulário) | autor ou admin |
| `/minhas-receitas` | Minhas receitas: editar/excluir com confirmação | logado |
| `/admin` | Painel: totais | admin |
| `/admin/receitas` | Moderar receitas | admin |
| `/admin/avaliacoes` | Moderar avaliações | admin |
| `/admin/categorias` | Criar/editar/desativar categorias | admin |
| `/acesso-negado`, `*` | Acesso negado, 404 | logado |

**Proteção:** `RotaPrivada` (sem sessão → `/login`) envolve `Layout` (cabeçalho + `<Outlet />`); `RotaAdmin` (perfil ≠ admin → `/acesso-negado`) fica dentro dela. Isso é conforto de navegação; a segurança real é o RLS.

**Estados de toda tela com dados:** Carregando · Erro com "Tentar novamente" · Vazio · Sucesso (aviso + `invalidateQueries`).
**Menu:** usuário vê Receitas, Minhas receitas, Nova receita; admin vê também Painel, Moderar receitas, Moderar avaliações, Categorias. No celular o menu vira botão "Menu".
