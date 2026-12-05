import { createClient } from '@supabase/supabase-js'

// Cliente único do Supabase, compartilhado por todos os arquivos de services/.
// Regra do projeto: componentes NÃO importam este arquivo; chamam funções de services/,
// que devolvem os dados ou lançam o erro (if (error) throw error).
//
// Só variáveis com prefixo VITE_ chegam ao navegador. Use apenas a chave PÚBLICA (publishable).
// Nunca coloque a service_role no frontend: quem protege os dados é o RLS, não o React.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY no arquivo frontend/.env (veja .env.example).',
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey)
