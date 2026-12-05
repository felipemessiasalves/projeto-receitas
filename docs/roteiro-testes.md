# Roteiro de testes

Crie 3 contas: **Ana** e **Bruno** (usuários) e **Admin** (promovida por SQL).

## Funcionais
| # | Passos | Esperado |
|---|---|---|
| F1 | Cadastrar Ana; sair; entrar | cai em `/` com o nome no cabeçalho |
| F2 | Ana publica receita sem ingrediente | erro "Adicione pelo menos um ingrediente" |
| F3 | Ana publica receita completa | abre o detalhe; aparece em Minhas receitas |
| F4 | Bruno avalia a receita da Ana (nota 4) | média 4,0 (1); lista mostra a avaliação |
| F5 | Bruno avalia de novo com nota 2 | atualiza (não duplica) |
| F6 | Ana abre a própria receita | aviso de que não pode se autoavaliar |
| F7 | Busca por título e filtro por categoria | lista filtra; "Limpar" restaura |
| F8 | Excluir receita | pede confirmação antes |
| F9 | Admin remove avaliação e receita | média/lista atualizam |
| F10 | Admin cria, edita e desativa categoria | some do select de nova receita |
| F11 | F5 em `/minhas-receitas` na Vercel | não dá 404 |

## Negativos (console do navegador, logado; `supabase` importado de `services/supabase`) ou SQL Editor
| # | Quem | Tenta | Esperado |
|---|---|---|---|
| T01 | sem login | `select` em `receitas` | nenhuma linha / negado |
| T02 | Bruno | `update` em receita da Ana | 0 linhas alteradas |
| T03 | Bruno | `delete` em receita da Ana | 0 linhas removidas |
| T04 | Bruno | `insert` receita com `user_id` da Ana | erro de RLS |
| T05 | Ana | `insert` avaliação na própria receita | erro de RLS |
| T06 | Bruno | `insert` avaliação com `user_id` da Ana | erro de RLS |
| T07 | Bruno | segunda avaliação da mesma receita (`insert`) | erro 23505 |
| T08 | Bruno | `delete` avaliação de outra pessoa | 0 linhas removidas |
| T09 | Bruno | `update perfis set perfil='admin'` no próprio registro | erro do trigger |
| T10 | Bruno | `insert` em `categorias_receitas` | erro de RLS |
| T11 | Bruno | abrir `/admin` | redireciona para acesso negado |
| T12 | Bruno | `insert` ingrediente em receita da Ana | erro de RLS |

## Responsividade
Conferir em 360 px e em desktop: menu "Menu", cartões em 1/2/3 colunas, formulário de ingredientes sem rolagem horizontal.
