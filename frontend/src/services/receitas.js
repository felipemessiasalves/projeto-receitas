import { supabase } from './supabase'

// "avaliacoes_receitas(nota)" embutido na consulta: o front calcula a média (resumirNotas).
const CAMPOS_LISTA = `
  id_receita, id_categoria_receita, user_id, titulo, descricao, tempo_preparo, porcao,
  categorias_receitas(nome), perfis(nome), avaliacoes_receitas(nota)
`

export async function listarReceitas({ busca = '', idCategoria = '' } = {}) {
  let consulta = supabase.from('receitas').select(CAMPOS_LISTA).order('id_receita', { ascending: false })
  if (idCategoria) consulta = consulta.eq('id_categoria_receita', idCategoria)
  // Remove vírgulas e parênteses para não interferir no padrão de busca (ilike)
  const termo = busca.trim().replace(/[,()%]/g, ' ')
  if (termo) consulta = consulta.ilike('titulo', `%${termo}%`)
  const { data, error } = await consulta
  if (error) throw error
  return data
}

export async function listarMinhasReceitas(userId) {
  const { data, error } = await supabase
    .from('receitas')
    .select(CAMPOS_LISTA)
    .eq('user_id', userId)
    .order('id_receita', { ascending: false })
  if (error) throw error
  return data
}

// Devolve null se não existir (ou se o RLS não deixar ver).
export async function obterReceita(idReceita) {
  const { data, error } = await supabase
    .from('receitas')
    .select(`${CAMPOS_LISTA}, ingredientes(id_ingrediente, nome, quantidade, unidade)`)
    .eq('id_receita', idReceita)
    .maybeSingle()
  if (error) throw error
  return data
}

// Cria (sem idReceita) ou edita (com idReceita) a receita e seus ingredientes.
// Ao editar: insere os ingredientes novos ANTES de apagar os antigos, para nunca ficar sem nenhum se algo falhar.
export async function salvarReceita({ idReceita, userId, dados, ingredientes }) {
  const campos = {
    id_categoria_receita: Number(dados.id_categoria_receita),
    titulo: dados.titulo.trim(),
    descricao: dados.descricao.trim(),
    tempo_preparo: Number(dados.tempo_preparo),
    porcao: Number(dados.porcao),
  }

  let id = idReceita
  let idsAntigos = []

  if (idReceita) {
    const { error } = await supabase.from('receitas').update(campos).eq('id_receita', idReceita)
    if (error) throw error
    const { data: antigos, error: erroAntigos } = await supabase
      .from('ingredientes')
      .select('id_ingrediente')
      .eq('id_receita', idReceita)
    if (erroAntigos) throw erroAntigos
    idsAntigos = antigos.map((i) => i.id_ingrediente)
  } else {
    const { data, error } = await supabase
      .from('receitas')
      .insert({ ...campos, user_id: userId })
      .select('id_receita')
      .single()
    if (error) throw error
    id = data.id_receita
  }

  const linhas = ingredientes.map((i) => ({
    id_receita: id,
    nome: i.nome.trim(),
    quantidade: Number(String(i.quantidade).replace(',', '.')),
    unidade: i.unidade,
  }))
  const { error: erroIng } = await supabase.from('ingredientes').insert(linhas)
  if (erroIng) throw erroIng

  if (idsAntigos.length > 0) {
    const { error: erroDel } = await supabase.from('ingredientes').delete().in('id_ingrediente', idsAntigos)
    if (erroDel) throw erroDel
  }
  return id
}

// Ingredientes e avaliações somem junto (on delete cascade no banco).
export async function excluirReceita(idReceita) {
  const { error } = await supabase.from('receitas').delete().eq('id_receita', idReceita)
  if (error) throw error
}
