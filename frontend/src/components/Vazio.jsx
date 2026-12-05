// Estado "Vazio": diz o que aconteceu e o que a pessoa pode fazer.
export default function Vazio({ titulo, children }) {
  return (
    <div className="rounded-xl border border-dashed border-linha bg-papel p-10 text-center">
      <p className="font-titulo text-xl text-tinta">{titulo}</p>
      {children && <div className="mt-2 text-suave">{children}</div>}
    </div>
  )
}
