import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { excluirAvaliacao, listarTodasAvaliacoes } from '../../services/avaliacoes'
import { mensagemDeErro } from '../../services/erros'
import { formatarData } from '../../services/dominio'
import { Estrelas } from '../../components/Estrelas'
import Carregando from '../../components/Carregando'
import Erro from '../../components/Erro'
import Vazio from '../../components/Vazio'
import Botao from '../../components/Botao'
import Aviso from '../../components/Aviso'
import Confirmar from '../../components/Confirmar'

export default function AdminAvaliacoes() {
  const queryClient = useQueryClient()
  const [paraExcluir, setParaExcluir] = useState(null)
  const [aviso, setAviso] = useState({ tipo: 'sucesso', texto: '' })

  const consulta = useQuery({ queryKey: ['avaliacoes', 'admin'], queryFn: listarTodasAvaliacoes })

  const exclusao = useMutation({
    mutationFn: excluirAvaliacao,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['avaliacoes'] })
      queryClient.invalidateQueries({ queryKey: ['receitas'] })
      queryClient.invalidateQueries({ queryKey: ['admin'] })
      setAviso({ tipo: 'sucesso', texto: 'Avaliação removida.' })
      setParaExcluir(null)
    },
    onError: (err) => {
      setAviso({ tipo: 'erro', texto: mensagemDeErro(err) })
      setParaExcluir(null)
    },
  })

  return (
    <section>
      <h1 className="text-3xl font-bold">Moderar avaliações</h1>
      <p className="mt-1 text-suave">Remova comentários ofensivos ou fora do assunto.</p>
      <div className="mt-4"><Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso></div>

      <div className="mt-6">
        {consulta.isPending ? (
          <Carregando />
        ) : consulta.isError ? (
          <Erro erro={consulta.error} aoTentar={() => consulta.refetch()} />
        ) : consulta.data.length === 0 ? (
          <Vazio titulo="Nenhuma avaliação para moderar" />
        ) : (
          <ul className="space-y-3">
            {consulta.data.map((a) => (
              <li key={a.id_avaliacao_receita} className="rounded-2xl border border-linha bg-papel p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-suave">
                    <strong className="text-tinta">{a.perfis?.nome ?? 'Usuário'}</strong> em{' '}
                    <Link to={`/receitas/${a.id_receita}`} className="font-semibold text-tomate underline">{a.receitas?.titulo}</Link>
                  </p>
                  <span className="text-sm text-suave">{formatarData(a.created_at)}</span>
                </div>
                <p className="mt-1"><Estrelas media={a.nota} /></p>
                {a.comentario ? <p className="mt-2 whitespace-pre-line">{a.comentario}</p> : <p className="mt-2 text-sm text-suave">Sem comentário.</p>}
                <Botao variante="perigo" className="mt-3" onClick={() => setParaExcluir(a)}>Remover</Botao>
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
