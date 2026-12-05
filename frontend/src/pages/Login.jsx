import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mensagemDeErro } from '../services/erros'
import TelaAuth from '../components/TelaAuth'
import Campo from '../components/Campo'
import Botao from '../components/Botao'
import Aviso from '../components/Aviso'

// Formulário CONTROLADO: o valor de cada campo vive no state (value + onChange).
export default function Login() {
  const { sessao, perfil, entrar } = useAuth()
  const local = useLocation()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Já logado: vai para a página que tentava abrir (ou para o início).
  if (sessao && perfil) return <Navigate to={local.state?.de ?? '/'} replace />

  async function aoEnviar(e) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await entrar(email.trim(), senha)
      // Sem navigate aqui: quando a sessão mudar, o <Navigate> acima redireciona.
    } catch (err) {
      setErro(mensagemDeErro(err))
      setEnviando(false)
    }
  }

  return (
    <TelaAuth
      titulo="Entrar"
      subtitulo="Acesse para ver, publicar e avaliar receitas."
      rodape={
        <>
          Ainda não tem conta?{' '}
          <Link to="/cadastro" className="font-semibold text-tomate underline">
            Cadastre-se
          </Link>
        </>
      }
    >
      <form onSubmit={aoEnviar} className="space-y-4">
        <Campo rotulo="E-mail" tipo="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Campo rotulo="Senha" tipo="password" autoComplete="current-password" required value={senha} onChange={(e) => setSenha(e.target.value)} />
        <Aviso tipo="erro">{erro}</Aviso>
        <Botao type="submit" className="w-full" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </Botao>
      </form>
    </TelaAuth>
  )
}
