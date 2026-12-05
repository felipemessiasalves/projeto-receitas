import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './contexts/AuthContext.jsx'

// TanStack Query: guarda em cache os dados vindos do Supabase.
// retry: 1 -> se uma consulta falhar, tenta só mais uma vez antes de mostrar o erro.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1 },
  },
})

// Ordem dos "provedores" (Providers), de fora para dentro:
// 1. QueryClientProvider: disponibiliza useQuery/useMutation para toda a aplicação.
// 2. BrowserRouter: habilita as rotas do React Router.
// 3. AuthProvider: sessão e perfil do usuário para todas as páginas (precisa do Query e do Router).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
