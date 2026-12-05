import { createContext, useContext, useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import * as authService from '../services/auth'
import { buscarPerfil } from '../services/perfis'
import { PERFIS } from '../services/dominio'

// Context: evita passar "usuário logado" de pai para filho (props drilling).
// Qualquer componente abaixo do <AuthProvider> lê tudo com useAuth().
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [sessao, setSessao] = useState(null)
  const [carregandoSessao, setCarregandoSessao] = useState(true)

  // useEffect com cleanup: lê a sessão guardada e escuta login/logout.
  useEffect(() => {
    let ativo = true
    authService
      .obterSessao()
      .then((s) => ativo && setSessao(s))
      .catch(() => ativo && setSessao(null))
      .finally(() => ativo && setCarregandoSessao(false))

    const cancelar = authService.aoMudarSessao((s) => setSessao(s))
    return () => {
      ativo = false
      cancelar() // sem isso, a escuta continuaria viva depois de desmontar o componente
    }
  }, [])

  const userId = sessao?.user?.id

  // O perfil (nome e papel) vem da tabela perfis, não do token: assim o papel é sempre o do banco.
  const consultaPerfil = useQuery({
    queryKey: ['perfil', userId],
    queryFn: () => buscarPerfil(userId),
    enabled: Boolean(userId),
  })

  async function entrar(email, senha) {
    await authService.entrar(email, senha)
  }

  async function cadastrar(nome, email, senha) {
    const data = await authService.cadastrar(nome, email, senha)
    return { precisaConfirmarEmail: !data.session }
  }

  async function sair() {
    await authService.sair()
    queryClient.clear() // não deixa dados do usuário anterior no cache
  }

  const perfil = consultaPerfil.data ?? null
  const valor = {
    sessao,
    userId,
    perfil,
    ehAdmin: perfil?.perfil === PERFIS.ADMIN,
    // true enquanto ainda não sabemos quem é a pessoa
    carregando: carregandoSessao || (Boolean(userId) && consultaPerfil.isPending),
    erroPerfil: consultaPerfil.isError,
    entrar,
    cadastrar,
    sair,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth precisa estar dentro de <AuthProvider>.')
  return contexto
}
