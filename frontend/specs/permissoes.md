# Permissões — matriz e RLS

**Princípio:** esconder botão ou proteger rota no React não protege o dado. Quem decide é o **RLS** do PostgreSQL, conferido a cada consulta com `auth.uid()`. RLS ligado nas 5 tabelas; `anon` (sem login) não acessa nada.

## Funções auxiliares (`security definer`)
| Função | Uso |
|---|---|
| `is_admin()` | o usuário logado tem `perfil = 'admin'` |
| `dono_da_receita(id)` | a receita é do usuário logado (para ingredientes) |
| `receita_de_outro(id)` | a receita NÃO é do usuário logado (impede autoavaliação) |

## Matriz (S select · I insert · U update · D delete)
| Tabela | usuario | admin | Como o RLS garante |
|---|---|---|---|
| perfis | S todos (nomes); U o próprio (`nome`) | S todos; U qualquer | trigger `proteger_perfil` recusa mudança de `perfil`/`user_id` por não-admin; INSERT só pelo trigger de cadastro; sem DELETE |
| categorias_receitas | S só `ativo` | S I U D todas | `ativo or is_admin()`; escrita só `is_admin()` |
| receitas | S todas; I como si mesmo; U D as próprias | S U D todas | `user_id = auth.uid()` no `with check`; `or is_admin()` |
| ingredientes | S todos; I U D nos da própria receita | S I U D todos | `dono_da_receita(id_receita) or is_admin()` |
| avaliacoes_receitas | S todas; I como si mesmo em receita de outro; U D as próprias | S todas; D qualquer | `user_id = auth.uid() and receita_de_outro(id_receita)`; `unique (id_receita, user_id)` |

## Pontos de atenção
- **Ninguém escolhe o próprio perfil:** o trigger de cadastro grava sempre `usuario` e **não** lê o perfil de `raw_user_meta_data` (que o próprio usuário preenche no `signUp`).
- **Promoção a admin** só pelo SQL Editor (`auth.uid()` nulo libera o trigger `proteger_perfil`).
- **Moderação por exclusão:** admin apaga receita (ingredientes e avaliações vão junto, `on delete cascade`) ou avaliação.
