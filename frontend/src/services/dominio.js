// Valores fixos do domínio, num lugar só (convenção do projeto).

export const PERFIS = { ADMIN: 'admin', USUARIO: 'usuario' }

export const UNIDADES = [
  'g', 'kg', 'ml', 'l', 'xícara', 'colher de sopa', 'colher de chá', 'un', 'dente', 'pitada', 'punhado',
]

export const NOTAS = [1, 2, 3, 4, 5]

export const ROTULO_NOTA = { 1: 'Ruim', 2: 'Fraca', 3: 'Boa', 4: 'Muito boa', 5: 'Excelente' }

// 75 min -> "1 h 15 min"; 40 -> "40 min"
export function formatarTempo(minutos) {
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  if (h === 0) return `${m} min`
  return m === 0 ? `${h} h` : `${h} h ${m} min`
}

export function formatarData(iso) {
  return new Date(iso).toLocaleDateString('pt-BR')
}

// Quantidade vinda do banco (numeric) sem zeros desnecessários: 2.50 -> "2,5"
export function formatarQuantidade(valor) {
  return Number(valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 })
}

// Média e total a partir da lista de avaliações embutida na consulta.
// Função pura: fácil de testar e explicar. Sem avaliações -> media null (nunca divide por zero).
export function resumirNotas(avaliacoes = []) {
  const total = avaliacoes.length
  if (total === 0) return { media: null, total: 0 }
  const soma = avaliacoes.reduce((acc, a) => acc + a.nota, 0)
  return { media: soma / total, total }
}
