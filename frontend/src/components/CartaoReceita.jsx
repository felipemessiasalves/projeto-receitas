import { Link } from 'react-router-dom'
import { Estrelas } from './Estrelas'
import { formatarTempo, resumirNotas } from '../services/dominio'

// Cartão da lista. Recebe a receita (já com categoria, autor e avaliações embutidos) por props.
export default function CartaoReceita({ receita }) {
  const { media, total } = resumirNotas(receita.avaliacoes_receitas)
  return (
    <li>
      <Link
        to={`/receitas/${receita.id_receita}`}
        className="flex h-full flex-col rounded-2xl border border-linha bg-papel p-5 transition-shadow hover:shadow-md"
      >
        <span className="w-fit rounded-full bg-oliva-claro px-3 py-1 text-xs font-semibold text-oliva">
          {receita.categorias_receitas?.nome}
        </span>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-tinta">{receita.titulo}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-suave">{receita.descricao}</p>
        <div className="mt-auto pt-4">
          <Estrelas media={media} total={total} />
          <p className="mt-2 text-xs text-suave">
            {formatarTempo(receita.tempo_preparo)} · {receita.porcao} {receita.porcao === 1 ? 'porção' : 'porções'} · por{' '}
            {receita.perfis?.nome ?? 'autor'}
          </p>
        </div>
      </Link>
    </li>
  )
}
