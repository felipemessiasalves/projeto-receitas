import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext'
import { obterReceita, salvarReceita } from '../services/receitas'
import { listarCategorias } from '../services/categorias'
import { mensagemDeErro } from '../services/erros'
import { UNIDADES } from '../services/dominio'
import Campo from '../components/Campo'
import Botao from '../components/Botao'
import Aviso from '../components/Aviso'
import Carregando from '../components/Carregando'
import Erro from '../components/Erro'
import Vazio from '../components/Vazio'

let contador = 0
const novoIngrediente = (dados = {}) => ({
  chave: ++contador, // chave só para o React (key) — não vai para o banco
  nome: '',
  quantidade: '',
  unidade: 'g',
  ...dados,
})

// Página: decide se é CRIAR (/receitas/nova) ou EDITAR (/receitas/:id/editar) e carrega o que precisa.
export default function ReceitaFormPage() {
  const { idReceita } = useParams()
  const { userId, ehAdmin } = useAuth()
  const editando = Boolean(idReceita)

  const categorias = useQuery({ queryKey: ['categorias'], queryFn: listarCategorias })
  const receita = useQuery({
    queryKey: ['receitas', 'detalhe', idReceita],
    queryFn: () => obterReceita(idReceita),
    enabled: editando,
  })

  const consultas = editando ? [categorias, receita] : [categorias]
  if (consultas.some((c) => c.isPending)) return <Carregando />
  const comErro = consultas.find((c) => c.isError)
  if (comErro) return <Erro erro={comErro.error} aoTentar={() => comErro.refetch()} />

  if (editando) {
    if (!receita.data) return <Vazio titulo="Receita não encontrada" />
    // Só o autor ou o admin edita (o RLS também garante; aqui é só conforto).
    if (receita.data.user_id !== userId && !ehAdmin) return <Navigate to="/acesso-negado" replace />
  }

  // key faz o formulário "recomeçar" com os dados certos se a receita mudar.
  return <FormularioReceita key={idReceita ?? 'nova'} receita={receita.data} categorias={categorias.data} />
}

// O MESMO formulário cria e edita. Se vier "receita", começa preenchido (state inicial).
function FormularioReceita({ receita, categorias }) {
  const { userId } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [dados, setDados] = useState({
    titulo: receita?.titulo ?? '',
    descricao: receita?.descricao ?? '',
    id_categoria_receita: receita?.id_categoria_receita ?? '',
    tempo_preparo: receita?.tempo_preparo ?? '',
    porcao: receita?.porcao ?? '',
  })
  const [ingredientes, setIngredientes] = useState(
    receita?.ingredientes?.length
      ? receita.ingredientes.map((i) => novoIngrediente({ nome: i.nome, quantidade: String(i.quantidade), unidade: i.unidade }))
      : [novoIngrediente()],
  )
  const [erros, setErros] = useState({})

  const gravar = useMutation({
    mutationFn: salvarReceita,
    onSuccess: (id) => {
      queryClient.invalidateQueries({ queryKey: ['receitas'] })
      navigate(`/receitas/${id}`, { replace: true })
    },
  })

  const mudar = (e) => setDados((d) => ({ ...d, [e.target.name]: e.target.value }))

  const mudarIngrediente = (chave, campo, valor) =>
    setIngredientes((lista) => lista.map((i) => (i.chave === chave ? { ...i, [campo]: valor } : i)))
  const adicionarIngrediente = () => setIngredientes((lista) => [...lista, novoIngrediente()])
  const removerIngrediente = (chave) => setIngredientes((lista) => lista.filter((i) => i.chave !== chave))

  function validar() {
    const e = {}
    if (!dados.titulo.trim()) e.titulo = 'Informe o título.'
    if (!dados.descricao.trim()) e.descricao = 'Descreva o modo de preparo.'
    if (!dados.id_categoria_receita) e.id_categoria_receita = 'Escolha uma categoria.'
    if (!(Number(dados.tempo_preparo) > 0)) e.tempo_preparo = 'Informe o tempo em minutos (maior que zero).'
    if (!(Number(dados.porcao) > 0)) e.porcao = 'Informe quantas porções rende.'
    const preenchidos = ingredientes.filter((i) => i.nome.trim() || i.quantidade)
    if (preenchidos.length === 0) e.ingredientes = 'Adicione pelo menos um ingrediente.'
    else if (preenchidos.some((i) => !i.nome.trim() || !(Number(String(i.quantidade).replace(',', '.')) > 0)))
      e.ingredientes = 'Cada ingrediente precisa de nome e quantidade maior que zero.'
    return { e, preenchidos }
  }

  function aoEnviar(ev) {
    ev.preventDefault()
    const { e, preenchidos } = validar()
    setErros(e)
    if (Object.keys(e).length > 0) return
    gravar.mutate({ idReceita: receita?.id_receita, userId, dados, ingredientes: preenchidos })
  }

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">{receita ? 'Editar receita' : 'Nova receita'}</h1>

      <form onSubmit={aoEnviar} className="mt-6 space-y-6" noValidate>
        <div className="space-y-4 rounded-2xl border border-linha bg-papel p-5">
          <Campo rotulo="Título" name="titulo" value={dados.titulo} onChange={mudar} erro={erros.titulo} maxLength={120} />
          <Campo rotulo="Categoria" tipo="select" name="id_categoria_receita" value={dados.id_categoria_receita} onChange={mudar} erro={erros.id_categoria_receita}>
            <option value="">Selecione…</option>
            {categorias.map((c) => (
              <option key={c.id_categoria_receita} value={c.id_categoria_receita}>
                {c.nome}
              </option>
            ))}
          </Campo>
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo rotulo="Tempo de preparo (min)" tipo="number" name="tempo_preparo" min="1" value={dados.tempo_preparo} onChange={mudar} erro={erros.tempo_preparo} />
            <Campo rotulo="Porções" tipo="number" name="porcao" min="1" value={dados.porcao} onChange={mudar} erro={erros.porcao} />
          </div>
          <Campo rotulo="Modo de preparo" tipo="textarea" name="descricao" value={dados.descricao} onChange={mudar} erro={erros.descricao} />
        </div>

        <fieldset className="rounded-2xl border border-linha bg-papel p-5">
          <legend className="px-2 font-titulo text-xl font-semibold">Ingredientes</legend>
          <ul className="space-y-3">
            {ingredientes.map((ing, indice) => (
              <li key={ing.chave} className="grid grid-cols-[1fr_5.5rem] gap-2 sm:grid-cols-[1fr_6rem_9rem_auto] sm:items-end">
                <Campo rotulo={`Ingrediente ${indice + 1}`} value={ing.nome} onChange={(e) => mudarIngrediente(ing.chave, 'nome', e.target.value)} className="col-span-2 sm:col-span-1" />
                <Campo rotulo="Qtd." tipo="text" inputMode="decimal" value={ing.quantidade} onChange={(e) => mudarIngrediente(ing.chave, 'quantidade', e.target.value)} />
                <Campo rotulo="Unidade" tipo="select" value={ing.unidade} onChange={(e) => mudarIngrediente(ing.chave, 'unidade', e.target.value)}>
                  {UNIDADES.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </Campo>
                <Botao variante="fantasma" onClick={() => removerIngrediente(ing.chave)} disabled={ingredientes.length === 1} aria-label={`Remover ingrediente ${indice + 1}`}>
                  Remover
                </Botao>
              </li>
            ))}
          </ul>
          {erros.ingredientes && <p className="mt-3 text-sm text-erro">{erros.ingredientes}</p>}
          <Botao variante="secundario" className="mt-4" onClick={adicionarIngrediente}>
            + Adicionar ingrediente
          </Botao>
        </fieldset>

        {gravar.isError && <Aviso tipo="erro">{mensagemDeErro(gravar.error)}</Aviso>}

        <div className="flex flex-wrap gap-3">
          <Botao type="submit" disabled={gravar.isPending}>
            {gravar.isPending ? 'Salvando…' : receita ? 'Salvar alterações' : 'Publicar receita'}
          </Botao>
          <Botao variante="secundario" onClick={() => navigate(-1)} disabled={gravar.isPending}>
            Cancelar
          </Botao>
        </div>
      </form>
    </section>
  )
}
