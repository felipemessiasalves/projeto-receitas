// Moldura das telas públicas (login e cadastro).
export default function TelaAuth({ titulo, subtitulo, children, rodape }) {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <p className="text-center font-titulo text-3xl font-bold text-tomate">Sabor de Casa</p>
        <div className="mt-6 rounded-2xl border border-linha bg-papel p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-semibold">{titulo}</h1>
          <p className="mt-1 text-sm text-suave">{subtitulo}</p>
          <div className="mt-6">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm text-suave">{rodape}</p>
      </div>
    </main>
  )
}
