import { supabase } from './supabase'

export async function listarAvaliacoesDaReceita(idReceita) {
  const { data, error } = await supabase
    .from('avaliacoes_receitas')
    .select('id_avaliacao_receita, id_receita, user_id, nota, comentario, created_at, perfis(nome)')
    .eq('id_receita', idReceita)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

// Moderação: todas as avaliações, com o título da receita.
export async function listarTodasAvaliacoes() {
  const { data, error } = await supabase
    .from('avaliacoes_receitas')
    .select('id_avaliacao_receita, id_receita, user_id, nota, comentario, created_at, perfis(nome), receitas(titulo)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

// upsert = insere; se já existir avaliação do par (receita, usuário), atualiza.
export async function salvarAvaliacao({ idReceita, userId, nota, comentario }) {
  const { error } = await supabase.from('avaliacoes_receitas').upsert(
    { id_receita: idReceita, user_id: userId, nota, comentario: comentario?.trim() || null },
    { onConflict: 'id_receita,user_id' },
  )
  if (error) throw error
}

export async function excluirAvaliacao(idAvaliacao) {
  const { error } = await supabase.from('avaliacoes_receitas').delete().eq('id_avaliacao_receita', idAvaliacao)
  if (error) throw error
}
