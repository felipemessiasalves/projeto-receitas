import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { excluirReceita, obterReceita } from '../services/receitas'
import { excluirAvaliacao, listarAvaliacoesDaReceita, salvarAvaliacao } from '../services/avaliacoes'
import { mensagemDeErro } from '../services/erros'
import { formatarData, formatarQuantidade, formatarTempo, resumirNotas } from '../services/dominio'
import { Estrelas, SeletorNota } from '../components/Estrelas'
import Carregando from '../components/Carregando'
import Erro from '../components/Erro'
import Vazio from '../components/Vazio'
import Botao from '../components/Botao'
import Campo from '../components/Campo'
import Aviso from '../components/Aviso'
import Confirmar from '../components/Confirmar'

export default function ReceitaDetalhe() {
  const { idReceita } = useParams()
  const { userId, ehAdmin } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [confirmarExclusao, setConfirmarExclusao] = useState(false)
  const [erroAcao, setErroAcao] = useState('')

  const receita = useQuery({
    queryKey: ['receitas', 'detalhe', idReceita],
    queryFn: () => obterReceita(idReceita),
  })

  const exclusao = useMutation({
    mutationFn: () => excluirReceita(idReceita),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['receitas'] })
      navigate('/', { replace: true })
    },
    onError: (err) => {
      setErroAcao(mensagemDeErro(err))
      setConfirmarExclusao(false)
    },
  })

  if (receita.isPending) return <Carregando />
  if (receita.isError) return <Erro erro={receita.error} aoTentar={() => receita.refetch()} />
  if (!receita.data) {
    return (
      <Vazio titulo="Receita não encontrada">
        <Link to="/" className="font-semibold text-tomate underline">Voltar às receitas</Link>
      </Vazio>
    )
  }

  const r = receita.data
  const { media, total } = resumirNotas(r.avaliacoes_receitas)
  const souAutor = r.user_id === userId
  const podeGerenciar = souAutor || ehAdmin

  return (
    <article className="mx-auto max-w-3xl">
      <Link to="/" className="text-sm font-semibold text-tomate underline">← Todas as receitas</Link>

      <header className="mt-4">
        <span className="rounded-full bg-oliva-claro px-3 py-1 text-xs font-semibold text-oliva">{r.categorias_receitas?.nome}</span>
        <h1 className="mt-3 text-4xl font-bold leading-tight">{r.titulo}</h1>
        <p className="mt-2 text-suave">
          por {r.perfis?.nome ?? 'autor'} · {formatarTempo(r.tempo_preparo)} · {r.porcao} {r.porcao === 1 ? 'porção' : 'porções'}
        </p>
        <div className="mt-2"><Estrelas media={media} total={total} /></div>

        {podeGerenciar && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={`/receitas/${r.id_receita}/editar`} className="inline-flex min-h-11 items-center rounded-lg border border-linha bg-papel px-4 py-2 text-sm font-semibold hover:bg-creme">
              Editar
            </Link>
            <Botao variante="perigo" onClick={() => setConfirmarExclusao(true)}>
              {souAutor ? 'Excluir' : 'Excluir (moderação)'}
            </Botao>
          </div>
        )}
        <div className="mt-3"><Aviso tipo="erro">{erroAcao}</Aviso></div>
      </header>

      <section className="mt-8 rounded-2xl border border-linha bg-papel p-5" aria-labelledby="titulo-ingredientes">
        <h2 id="titulo-ingredientes" className="text-2xl font-semibold">Ingredientes</h2>
        <ul className="mt-3 space-y-1.5">
          {r.ingredientes.map((i) => (
            <li key={i.id_ingrediente} className="flex gap-2">
              <span aria-hidden="true" className="text-tomate">•</span>
              <span><strong>{formatarQuantidade(i.quantidade)} {i.unidade}</strong> de {i.nome}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-linha bg-papel p-5" aria-labelledby="titulo-preparo">
        <h2 id="titulo-preparo" className="text-2xl font-semibold">Modo de preparo</h2>
        <p className="mt-3 whitespace-pre-line leading-relaxed">{r.descricao}</p>
      </section>

      <Avaliacoes idReceita={r.id_receita} souAutor={souAutor} />

      <Confirmar
        aberto={confirmarExclusao}
        titulo="Excluir receita?"
        mensagem={`“${r.titulo}” e todas as avaliações dela serão apagadas. Não dá para desfazer.`}
        carregando={exclusao.isPending}
        aoConfirmar={() => exclusao.mutate()}
        aoCancelar={() => setConfirmarExclusao(false)}
      />
    </article>
  )
}

// Seção de avaliações: formulário (se não for o autor) + lista.
function Avaliacoes({ idReceita, souAutor }) {
  const { userId, ehAdmin } = useAuth()
  const queryClient = useQueryClient()
  const [paraExcluir, setParaExcluir] = useState(null)
  const [aviso, setAviso] = useState({ tipo: 'sucesso', texto: '' })

  const consulta = useQuery({
    queryKey: ['avaliacoes', idReceita],
    queryFn: () => listarAvaliacoesDaReceita(idReceita),
  })

  const aposGravar = (texto) => {
    queryClient.invalidateQueries({ queryKey: ['avaliacoes'] })
    queryClient.invalidateQueries({ queryKey: ['receitas'] }) // a média muda na receita e nas listas
    setAviso({ tipo: 'sucesso', texto })
  }

  const exclusao = useMutation({
    mutationFn: excluirAvaliacao,
    onSuccess: () => {
      aposGravar('Avaliação removida.')
      setParaExcluir(null)
    },
    onError: (err) => {
      setAviso({ tipo: 'erro', texto: mensagemDeErro(err) })
      setParaExcluir(null)
    },
  })

  const minha = consulta.data?.find((a) => a.user_id === userId)

  return (
    <section className="mt-6" aria-labelledby="titulo-avaliacoes">
      <h2 id="titulo-avaliacoes" className="text-2xl font-semibold">Avaliações</h2>

      {souAutor ? (
        <p className="mt-3 rounded-lg bg-oliva-claro px-4 py-3 text-sm text-oliva">Você é a autora ou o autor desta receita, então não pode avaliá-la.</p>
      ) : (
        // key muda quando a avaliação existente carrega, para o formulário abrir já preenchido
        <FormularioAvaliacao key={minha?.id_avaliacao_receita ?? 'nova'} idReceita={idReceita} minha={minha} aoSalvar={aposGravar} aoErro={(texto) => setAviso({ tipo: 'erro', texto })} />
      )}

      <div className="mt-4"><Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso></div>

      <div className="mt-4">
        {consulta.isPending ? (
          <Carregando texto="Carregando avaliações…" />
        ) : consulta.isError ? (
          <Erro erro={consulta.error} aoTentar={() => consulta.refetch()} />
        ) : consulta.data.length === 0 ? (
          <Vazio titulo="Ninguém avaliou ainda">Experimente a receita e seja a primeira pessoa a opinar.</Vazio>
        ) : (
          <ul className="space-y-3">
            {consulta.data.map((a) => (
              <li key={a.id_avaliacao_receita} className="rounded-2xl border border-linha bg-papel p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">
                    {a.perfis?.nome ?? 'Usuário'}
                    {a.user_id === userId && <span className="ml-2 text-xs font-medium text-suave">(você)</span>}
                  </p>
                  <span className="text-sm text-suave">{formatarData(a.created_at)}</span>
                </div>
                <p className="mt-1"><Estrelas media={a.nota} /></p>
                {a.comentario && <p className="mt-2 whitespace-pre-line">{a.comentario}</p>}
                {(a.user_id === userId || ehAdmin) && (
                  <Botao variante="fantasma" className="mt-2" onClick={() => setParaExcluir(a)}>
                    {a.user_id === userId ? 'Remover minha avaliação' : 'Remover (moderação)'}
                  </Botao>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <Confirmar
        aberto={Boolean(paraExcluir)}
        titulo="Remover avaliação?"
        mensagem="A avaliação será apagada e a média da receita será recalculada."
        textoConfirmar="Remover"
        carregando={exclusao.isPending}
        aoConfirmar={() => exclusao.mutate(paraExcluir.id_avaliacao_receita)}
        aoCancelar={() => setParaExcluir(null)}
      />
    </section>
  )
}

function FormularioAvaliacao({ idReceita, minha, aoSalvar, aoErro }) {
  const { userId } = useAuth()
  const [nota, setNota] = useState(minha?.nota ?? 0)
  const [comentario, setComentario] = useState(minha?.comentario ?? '')
  const [erroNota, setErroNota] = useState('')

  const gravar = useMutation({
    mutationFn: salvarAvaliacao,
    onSuccess: () => aoSalvar(minha ? 'Avaliação atualizada.' : 'Obrigado! Sua avaliação foi publicada.'),
    onError: (err) => aoErro(mensagemDeErro(err)),
  })

  function aoEnviar(e) {
    e.preventDefault()
    if (!nota) return setErroNota('Escolha uma nota de 1 a 5.')
    setErroNota('')
    gravar.mutate({ idReceita, userId, nota, comentario })
  }

  return (
    <form onSubmit={aoEnviar} className="mt-3 space-y-4 rounded-2xl border border-linha bg-papel p-5">
      <p className="font-medium">{minha ? 'Você já avaliou. Quer mudar?' : 'O que você achou?'}</p>
      <SeletorNota valor={nota} aoMudar={setNota} />
      {erroNota && <p className="text-sm text-erro">{erroNota}</p>}
      <Campo rotulo="Comentário (opcional)" tipo="textarea" rows={3} maxLength={500} value={comentario} onChange={(e) => setComentario(e.target.value)} />
      <Botao type="submit" disabled={gravar.isPending}>
        {gravar.isPending ? 'Enviando…' : minha ? 'Atualizar avaliação' : 'Enviar avaliação'}
      </Botao>
    </form>
  )
}
