import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { alternarCategoria, listarCategorias, salvarCategoria } from '../../services/categorias'
import { mensagemDeErro } from '../../services/erros'
import Carregando from '../../components/Carregando'
import Erro from '../../components/Erro'
import Vazio from '../../components/Vazio'
import Botao from '../../components/Botao'
import Campo from '../../components/Campo'
import Aviso from '../../components/Aviso'
import Confirmar from '../../components/Confirmar'

const VAZIO = { id_categoria_receita: null, nome: '', descricao: '', ativo: true }

// Categorias: não se exclui (receitas dependem delas); desativa-se, com confirmação.
export default function AdminCategorias() {
  const queryClient = useQueryClient()
  const [form, setForm] = useState(VAZIO) // mesmo formulário para criar e editar
  const [paraDesativar, setParaDesativar] = useState(null)
  const [aviso, setAviso] = useState({ tipo: 'sucesso', texto: '' })

  const consulta = useQuery({ queryKey: ['categorias'], queryFn: listarCategorias })

  const aposGravar = (texto) => {
    queryClient.invalidateQueries({ queryKey: ['categorias'] })
    queryClient.invalidateQueries({ queryKey: ['admin'] })
    setAviso({ tipo: 'sucesso', texto })
  }
  const aoFalhar = (err) => setAviso({ tipo: 'erro', texto: mensagemDeErro(err) })

  const gravar = useMutation({
    mutationFn: salvarCategoria,
    onSuccess: () => {
      aposGravar(form.id_categoria_receita ? 'Categoria atualizada.' : 'Categoria criada.')
      setForm(VAZIO)
    },
    onError: aoFalhar,
  })

  const alternar = useMutation({
    mutationFn: ({ id, ativo }) => alternarCategoria(id, ativo),
    onSuccess: (_d, { ativo }) => {
      aposGravar(ativo ? 'Categoria reativada.' : 'Categoria desativada.')
      setParaDesativar(null)
    },
    onError: (err) => {
      aoFalhar(err)
      setParaDesativar(null)
    },
  })

  function aoEnviar(e) {
    e.preventDefault()
    setAviso({ tipo: 'sucesso', texto: '' })
    gravar.mutate(form)
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Categorias</h1>
      <p className="mt-1 text-suave">Categorias desativadas deixam de aparecer para quem publica receitas.</p>

      <form onSubmit={aoEnviar} className="mt-6 grid gap-3 rounded-2xl border border-linha bg-papel p-4 sm:grid-cols-[14rem_1fr_auto] sm:items-end">
        <Campo rotulo="Nome" required maxLength={60} value={form.nome} onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))} />
        <Campo rotulo="Descrição (opcional)" value={form.descricao ?? ''} onChange={(e) => setForm((f) => ({ ...f, descricao: e.target.value }))} />
        <div className="flex gap-2">
          <Botao type="submit" disabled={gravar.isPending}>
            {gravar.isPending ? 'Salvando…' : form.id_categoria_receita ? 'Salvar' : 'Adicionar'}
          </Botao>
          {form.id_categoria_receita && (
            <Botao variante="secundario" onClick={() => setForm(VAZIO)}>Cancelar</Botao>
          )}
        </div>
      </form>

      <div className="mt-4"><Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso></div>

      <div className="mt-6">
        {consulta.isPending ? (
          <Carregando />
        ) : consulta.isError ? (
          <Erro erro={consulta.error} aoTentar={() => consulta.refetch()} />
        ) : consulta.data.length === 0 ? (
          <Vazio titulo="Nenhuma categoria">Cadastre a primeira acima.</Vazio>
        ) : (
          <ul className="divide-y divide-linha rounded-2xl border border-linha bg-papel">
            {consulta.data.map((c) => (
              <li key={c.id_categoria_receita} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold">
                    {c.nome}{' '}
                    <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${c.ativo ? 'bg-oliva-claro text-oliva' : 'bg-linha text-suave'}`}>
                      {c.ativo ? 'Ativa' : 'Desativada'}
                    </span>
                  </p>
                  {c.descricao && <p className="text-sm text-suave">{c.descricao}</p>}
                </div>
                <div className="flex gap-2">
                  <Botao variante="secundario" onClick={() => setForm(c)}>Editar</Botao>
                  {c.ativo ? (
                    <Botao variante="perigo" onClick={() => setParaDesativar(c)}>Desativar</Botao>
                  ) : (
                    <Botao variante="secundario" onClick={() => alternar.mutate({ id: c.id_categoria_receita, ativo: true })}>Reativar</Botao>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Confirmar
        aberto={Boolean(paraDesativar)}
        titulo="Desativar categoria?"
        mensagem={`“${paraDesativar?.nome}” não aparecerá mais para novas receitas. As receitas existentes continuam.`}
        textoConfirmar="Desativar"
        carregando={alternar.isPending}
        aoConfirmar={() => alternar.mutate({ id: paraDesativar.id_categoria_receita, ativo: false })}
        aoCancelar={() => setParaDesativar(null)}
      />
    </section>
  )
}
