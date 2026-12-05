import { supabase } from './supabase'

export async function buscarPerfil(userId) {
  const { data, error } = await supabase
    .from('perfis')
    .select('id_perfil, user_id, nome, perfil, created_at')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function listarPerfis() {
  const { data, error } = await supabase
    .from('perfis')
    .select('id_perfil, user_id, nome, perfil, created_at')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}
