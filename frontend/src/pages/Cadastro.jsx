import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mensagemDeErro } from '../services/erros'
import TelaAuth from '../components/TelaAuth'
import Campo from '../components/Campo'
import Botao from '../components/Botao'
import Aviso from '../components/Aviso'

export default function Cadastro() {
  const { sessao, perfil, cadastrar } = useAuth()
  const [form, setForm] = useState({ nome: '', email: '', senha: '', confirmar: '' })
  const [erro, setErro] = useState('')
  const [confirmarEmail, setConfirmarEmail] = useState(false)
  const [enviando, setEnviando] = useState(false)

  if (sessao && perfil) return <Navigate to="/" replace />

  // Um único handler para todos os campos: usa o atributo name do input.
  const mudar = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  async function aoEnviar(e) {
    e.preventDefault()
    setErro('')
    if (form.senha.length < 6) return setErro('A senha precisa ter pelo menos 6 caracteres.')
    if (form.senha !== form.confirmar) return setErro('As senhas não conferem.')
    setEnviando(true)
    try {
      const { precisaConfirmarEmail } = await cadastrar(form.nome.trim(), form.email.trim(), form.senha)
      setConfirmarEmail(precisaConfirmarEmail)
    } catch (err) {
      setErro(mensagemDeErro(err))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <TelaAuth
      titulo="Criar conta"
      subtitulo="É rápido. Toda conta nova começa como usuário comum."
      rodape={
        <>
          Já tem conta?{' '}
          <Link to="/login" className="font-semibold text-tomate underline">
            Entrar
          </Link>
        </>
      }
    >
      {confirmarEmail ? (
        <Aviso>Conta criada! Enviamos um e-mail de confirmação. Confirme e depois volte para entrar.</Aviso>
      ) : (
        <form onSubmit={aoEnviar} className="space-y-4">
          <Campo rotulo="Nome" name="nome" autoComplete="name" required value={form.nome} onChange={mudar} />
          <Campo rotulo="E-mail" tipo="email" name="email" autoComplete="email" required value={form.email} onChange={mudar} />
          <Campo rotulo="Senha" tipo="password" name="senha" autoComplete="new-password" required ajuda="Mínimo de 6 caracteres." value={form.senha} onChange={mudar} />
          <Campo rotulo="Confirmar senha" tipo="password" name="confirmar" autoComplete="new-password" required value={form.confirmar} onChange={mudar} />
          <Aviso tipo="erro">{erro}</Aviso>
          <Botao type="submit" className="w-full" disabled={enviando}>
            {enviando ? 'Criando…' : 'Criar conta'}
          </Botao>
        </form>
      )}
    </TelaAuth>
  )
}
