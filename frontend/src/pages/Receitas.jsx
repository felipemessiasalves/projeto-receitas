import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { listarReceitas } from '../services/receitas'
import { listarCategorias } from '../services/categorias'
import CartaoReceita from '../components/CartaoReceita'
import Carregando from '../components/Carregando'
import Erro from '../components/Erro'
import Vazio from '../components/Vazio'
import Campo from '../components/Campo'
import Botao from '../components/Botao'

// Lista de receitas com busca por título e filtro por categoria.
// useQuery LÊ: a queryKey inclui os filtros, então mudar o filtro dispara nova consulta (e cache por filtro).
export default function Receitas() {
  const [busca, setBusca] = useState('')
  const [idCategoria, setIdCategoria] = useState('')
  const [termo, setTermo] = useState('') // só muda ao enviar o formulário de busca

  const categorias = useQuery({ queryKey: ['categorias'], queryFn: listarCategorias })
  const receitas = useQuery({
    queryKey: ['receitas', 'lista', { termo, idCategoria }],
    queryFn: () => listarReceitas({ busca: termo, idCategoria }),
  })

  function buscar(e) {
    e.preventDefault()
    setTermo(busca)
  }

  function limpar() {
    setBusca('')
    setTermo('')
    setIdCategoria('')
  }

  const filtrando = Boolean(termo || idCategoria)

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Receitas</h1>
          <p className="mt-1 text-suave">Descubra o que cozinhar hoje e conte o que achou.</p>
        </div>
        <Link
          to="/receitas/nova"
          className="inline-flex min-h-11 items-center rounded-lg bg-tomate px-4 py-2 text-sm font-semibold text-white hover:bg-tomate-escuro"
        >
          Publicar receita
        </Link>
      </div>

      <form onSubmit={buscar} className="mt-6 grid gap-3 rounded-2xl border border-linha bg-papel p-4 sm:grid-cols-[1fr_14rem_auto] sm:items-end">
        <Campo rotulo="Buscar pelo título" tipo="search" placeholder="Ex.: bolo" value={busca} onChange={(e) => setBusca(e.target.value)} />
        <Campo rotulo="Categoria" tipo="select" value={idCategoria} onChange={(e) => setIdCategoria(e.target.value)}>
          <option value="">Todas</option>
          {categorias.data?.map((c) => (
            <option key={c.id_categoria_receita} value={c.id_categoria_receita}>
              {c.nome}
            </option>
          ))}
        </Campo>
        <div className="flex gap-2">
          <Botao type="submit">Buscar</Botao>
          {filtrando && (
            <Botao variante="secundario" onClick={limpar}>
              Limpar
            </Botao>
          )}
        </div>
      </form>

      <div className="mt-6">
        {receitas.isPending ? (
          <Carregando texto="Buscando receitas…" />
        ) : receitas.isError ? (
          <Erro erro={receitas.error} aoTentar={() => receitas.refetch()} />
        ) : receitas.data.length === 0 ? (
          filtrando ? (
            <Vazio titulo="Nenhuma receita encontrada">Tente outro título ou outra categoria.</Vazio>
          ) : (
            <Vazio titulo="Ainda não há receitas">
              Seja a primeira pessoa a <Link to="/receitas/nova" className="font-semibold text-tomate underline">publicar uma receita</Link>.
            </Vazio>
          )
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {receitas.data.map((r) => (
              <CartaoReceita key={r.id_receita} receita={r} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
