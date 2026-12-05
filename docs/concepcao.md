# Concepção

## Visão
Plataforma onde pessoas compartilham receitas culinárias e avaliam as dos outros. Um administrador cuida da qualidade do conteúdo.

## Perfis
- **usuario** — publica, edita e exclui as próprias receitas; avalia receitas de outras pessoas (uma avaliação por receita, editável).
- **admin** — modera: pode excluir qualquer receita ou avaliação e editar qualquer receita; gerencia categorias; consulta indicadores.
- Todo cadastro nasce `usuario`. O primeiro admin é promovido por SQL. Ninguém altera o próprio perfil.

## Modelo de dados
| Tabela | Colunas | Observações |
|---|---|---|
| `perfis` | id_perfil, user_id, nome, perfil, created_at | `user_id` único, liga a `auth.users`; `perfil` ∈ {admin, usuario} |
| `categorias_receitas` | id_categoria_receita, nome, descricao, ativo | nome único; desativa-se em vez de excluir |
| `receitas` | id_receita, id_categoria_receita, user_id, titulo, descricao, tempo_preparo, porcao | `descricao` guarda o modo de preparo; tempo em minutos; `user_id` → `perfis.user_id` |
| `ingredientes` | id_ingrediente, id_receita, nome, quantidade, unidade | exclui junto com a receita (cascade); quantidade > 0 |
| `avaliacoes_receitas` | id_avaliacao_receita, id_receita, user_id, nota, comentario, created_at | nota 1–5; **única por (receita, usuário)** |

Relações: categoria 1:N receitas · perfil 1:N receitas · receita 1:N ingredientes · receita 1:N avaliações · perfil 1:N avaliações.

## Regras de negócio
1. Receita precisa de título, modo de preparo, categoria ativa, tempo (> 0), porções (> 0) e ao menos 1 ingrediente.
2. Só o autor edita/exclui a receita; o admin também (moderação).
3. Ninguém avalia a própria receita; cada pessoa avalia uma receita uma única vez (pode editar a nota depois).
4. A média e o total de avaliações são **calculados** (função `resumirNotas`); sem avaliações aparece "Sem avaliações", nunca divisão por zero.
5. Excluir receita apaga ingredientes e avaliações dela. Categoria não se exclui: desativa-se.
6. Moderação = **remoção** de receita/avaliação (o modelo não tem coluna de status; ver [pendencias.md](pendencias.md) P1).
