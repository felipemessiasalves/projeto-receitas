import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { obterIndicadores } from '../../services/indicadores'
import Carregando from '../../components/Carregando'
import Erro from '../../components/Erro'

function Cartao({ valor, rotulo, para }) {
  return (
    <Link to={para} className="rounded-2xl border border-linha bg-papel p-5 transition-shadow hover:shadow-md">
      <p className="font-titulo text-4xl font-bold text-tomate">{valor}</p>
      <p className="mt-1 text-suave">{rotulo}</p>
    </Link>
  )
}

export default function AdminPainel() {
  const consulta = useQuery({ queryKey: ['admin', 'indicadores'], queryFn: obterIndicadores })

  return (
    <section>
      <h1 className="text-3xl font-bold">Painel do administrador</h1>
      <p className="mt-1 text-suave">Visão geral e atalhos de moderação.</p>
      <div className="mt-6">
        {consulta.isPending ? (
          <Carregando />
        ) : consulta.isError ? (
          <Erro erro={consulta.error} aoTentar={() => consulta.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Cartao valor={consulta.data.receitas} rotulo="Receitas publicadas" para="/admin/receitas" />
            <Cartao valor={consulta.data.avaliacoes} rotulo="Avaliações" para="/admin/avaliacoes" />
            <Cartao valor={consulta.data.categorias} rotulo="Categorias" para="/admin/categorias" />
            <div className="rounded-2xl border border-linha bg-papel p-5">
              <p className="font-titulo text-4xl font-bold text-tomate">{consulta.data.usuarios}</p>
              <p className="mt-1 text-suave">Contas cadastradas</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
