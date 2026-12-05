// Estado "Carregando" das telas com dados. role="status" avisa leitores de tela.
export default function Carregando({ texto = 'Carregando…', tela = false }) {
  return (
    <div
      role="status"
      className={`flex items-center justify-center gap-3 text-suave ${tela ? 'min-h-screen' : 'py-16'}`}
    >
      <span className="size-5 animate-spin rounded-full border-2 border-linha border-t-tomate" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  )
}
