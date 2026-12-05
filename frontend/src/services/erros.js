// Erro do Supabase/PostgreSQL -> mensagem em português, num lugar só.
export function mensagemDeErro(erro) {
  const texto = (erro?.message ?? '').toLowerCase()
  const codigo = erro?.code

  if (texto.includes('invalid login credentials')) return 'E-mail ou senha incorretos.'
  if (texto.includes('user already registered')) return 'Já existe uma conta com este e-mail.'
  if (texto.includes('email not confirmed')) return 'Confirme seu e-mail antes de entrar.'
  if (texto.includes('password should be at least')) return 'A senha precisa ter pelo menos 6 caracteres.'
  if (texto.includes('rate limit')) return 'Muitas tentativas. Aguarde um pouco e tente de novo.'
  if (texto.includes('failed to fetch') || texto.includes('network')) return 'Sem conexão com o servidor. Verifique sua internet.'

  if (codigo === '23505') return 'Já existe um registro com esses dados (por exemplo, você já avaliou esta receita).'
  if (codigo === '23503') return 'Este item está em uso por outros registros e não pode ser removido.'
  if (codigo === '23514') return 'Algum valor informado é inválido.'
  if (codigo === '42501' || texto.includes('row-level security')) return 'Você não tem permissão para fazer isso.'

  return 'Algo deu errado. Tente novamente.'
}
