import { supabase } from './supabase'

// O RLS já filtra: usuário comum recebe só as categorias ativas; admin recebe todas.
export async function listarCategorias() {
  const { data, error } = await supabase
    .from('categorias_receitas')
    .select('id_categoria_receita, nome, descricao, ativo')
    .order('nome')
  if (error) throw error
  return data
}

// Mesmo serviço cria (sem id) e edita (com id).
export async function salvarCategoria({ id_categoria_receita, nome, descricao, ativo }) {
  const dados = { nome: nome.trim(), descricao: descricao?.trim() || null, ativo }
  const consulta = id_categoria_receita
    ? supabase.from('categorias_receitas').update(dados).eq('id_categoria_receita', id_categoria_receita)
    : supabase.from('categorias_receitas').insert(dados)
  const { error } = await consulta
  if (error) throw error
}

export async function alternarCategoria(id_categoria_receita, ativo) {
  const { error } = await supabase
    .from('categorias_receitas')
    .update({ ativo })
    .eq('id_categoria_receita', id_categoria_receita)
  if (error) throw error
}
