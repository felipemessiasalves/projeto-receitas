import { supabase } from './supabase'

export async function entrar(email, senha) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha })
  if (error) throw error
  return data
}

// O nome vai em options.data; o trigger do banco cria o perfil (sempre como 'usuario').
// Se a confirmação de e-mail estiver LIGADA no Supabase, data.session vem nulo.
export async function cadastrar(nome, email, senha) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password: senha,
    options: { data: { nome } },
  })
  if (error) throw error
  return data
}

export async function sair() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function obterSessao() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}

// Avisa quando o login/logout muda. Devolve a função de "descadastrar" (cleanup do useEffect).
export function aoMudarSessao(callback) {
  const { data } = supabase.auth.onAuthStateChange((_evento, sessao) => callback(sessao))
  return () => data.subscription.unsubscribe()
}
