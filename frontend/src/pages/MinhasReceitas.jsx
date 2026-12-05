import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { excluirReceita, listarMinhasReceitas } from '../services/receitas'
import { mensagemDeErro } from '../services/erros'
import { resumirNotas } from '../services/dominio'
import { Estrelas } from '../components/Estrelas'
import Carregando from '../components/Carregando'
import Erro from '../components/Erro'
import Vazio from '../components/Vazio'
import Botao from '../components/Botao'
import Aviso from '../components/Aviso'
import Confirmar from '../components/Confirmar'

export default function MinhasReceitas() {
  const { userId } = useAuth()
  const queryClient = useQueryClient()
  const [paraExcluir, setParaExcluir] = useState(null) // receita escolhida na janela de confirmação
  const [aviso, setAviso] = useState({ tipo: 'sucesso', texto: '' })

  const consulta = useQuery({
    queryKey: ['receitas', 'minhas', userId],
    queryFn: () => listarMinhasReceitas(userId),
  })

  // useMutation GRAVA. Depois de gravar, invalidateQueries manda refazer as consultas que começam com ['receitas'].
  const exclusao = useMutation({
    mutationFn: excluirReceita,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['receitas'] })
      setAviso({ tipo: 'sucesso', texto: 'Receita excluída.' })
      setParaExcluir(null)
    },
    onError: (err) => {
      setAviso({ tipo: 'erro', texto: mensagemDeErro(err) })
      setParaExcluir(null)
    },
  })

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-bold">Minhas receitas</h1>
        <Link to="/receitas/nova" className="inline-flex min-h-11 items-center rounded-lg bg-tomate px-4 py-2 text-sm font-semibold text-white hover:bg-tomate-escuro">
          Nova receita
        </Link>
      </div>

      <div className="mt-4">
        <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>
      </div>

      <div className="mt-6">
        {consulta.isPending ? (
          <Carregando />
        ) : consulta.isError ? (
          <Erro erro={consulta.error} aoTentar={() => consulta.refetch()} />
        ) : consulta.data.length === 0 ? (
          <Vazio titulo="Você ainda não publicou receitas">
            Compartilhe uma receita de família clicando em “Nova receita”.
          </Vazio>
        ) : (
          <ul className="divide-y divide-linha rounded-2xl border border-linha bg-papel">
            {consulta.data.map((r) => {
              const { media, total } = resumirNotas(r.avaliacoes_receitas)
              return (
                <li key={r.id_receita} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <Link to={`/receitas/${r.id_receita}`} className="font-titulo text-lg font-semibold hover:text-tomate">
                      {r.titulo}
                    </Link>
                    <p className="text-sm text-suave">{r.categorias_receitas?.nome}</p>
                    <Estrelas media={media} total={total} />
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/receitas/${r.id_receita}/editar`} className="inline-flex min-h-11 items-center rounded-lg border border-linha px-4 py-2 text-sm font-semibold hover:bg-creme">
                      Editar
                    </Link>
                    <Botao variante="perigo" onClick={() => setParaExcluir(r)}>
                      Excluir
                    </Botao>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <Confirmar
        aberto={Boolean(paraExcluir)}
        titulo="Excluir receita?"
        mensagem={`“${paraExcluir?.titulo}” e todas as avaliações dela serão apagadas. Não dá para desfazer.`}
        carregando={exclusao.isPending}
        aoConfirmar={() => exclusao.mutate(paraExcluir.id_receita)}
        aoCancelar={() => setParaExcluir(null)}
      />
    </section>
  )
}
