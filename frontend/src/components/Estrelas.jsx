import { NOTAS, ROTULO_NOTA } from '../services/dominio'

// Mostra a nota em estrelas. A cor NÃO é o único indicador: o número aparece em texto também.
// media = null -> "Sem avaliações".
export function Estrelas({ media, total }) {
  if (media === null || media === undefined) {
    return <span className="text-sm text-suave">Sem avaliações</span>
  }
  const cheias = Math.round(media)
  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <span aria-hidden="true" className="text-lg leading-none text-mel">
        {'★'.repeat(cheias)}
        <span className="text-linha">{'★'.repeat(5 - cheias)}</span>
      </span>
      <span className="font-medium text-tinta">{media.toFixed(1).replace('.', ',')}</span>
      {total !== undefined && <span className="text-suave">({total})</span>}
    </span>
  )
}

// Seletor de nota (1 a 5): grupo de botões de rádio, funciona por teclado e leitor de tela.
export function SeletorNota({ valor, aoMudar }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-tinta">Sua nota</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {NOTAS.map((n) => (
          <label
            key={n}
            className={`flex min-h-11 cursor-pointer items-center gap-1 rounded-lg border px-3 py-2 text-sm font-medium has-focus-visible:outline-3 has-focus-visible:outline-mel ${
              valor === n ? 'border-tomate bg-tomate text-white' : 'border-linha bg-papel text-tinta hover:bg-creme'
            }`}
          >
            <input
              type="radio"
              name="nota"
              value={n}
              checked={valor === n}
              onChange={() => aoMudar(n)}
              className="sr-only"
            />
            <span aria-hidden="true">★</span> {n}
            <span className="sr-only"> — {ROTULO_NOTA[n]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
