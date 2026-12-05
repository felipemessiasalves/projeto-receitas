// Botão com variantes. Props: variante (primario | secundario | perigo | fantasma), e o resto vai para o <button>.
const ESTILOS = {
  primario: 'bg-tomate text-white hover:bg-tomate-escuro',
  secundario: 'border border-linha bg-papel text-tinta hover:bg-creme',
  perigo: 'bg-erro text-white hover:bg-red-900',
  fantasma: 'text-tomate hover:bg-tomate/10',
}

export default function Botao({ variante = 'primario', className = '', type = 'button', ...resto }) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${ESTILOS[variante]} ${className}`}
      {...resto}
    />
  )
}
