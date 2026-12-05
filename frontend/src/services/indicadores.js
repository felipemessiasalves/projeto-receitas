import { supabase } from './supabase'

// Conta linhas sem baixar os dados (head: true).
async function contar(tabela) {
  const { count, error } = await supabase.from(tabela).select('*', { count: 'exact', head: true })
  if (error) throw error
  return count
}

export async function obterIndicadores() {
  const [receitas, avaliacoes, usuarios, categorias] = await Promise.all([
    contar('receitas'),
    contar('avaliacoes_receitas'),
    contar('perfis'),
    contar('categorias_receitas'),
  ])
  return { receitas, avaliacoes, usuarios, categorias }
}
