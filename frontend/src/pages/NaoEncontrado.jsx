import { Link } from 'react-router-dom'

// Rota "*": qualquer endereço que nenhuma outra rota reconheceu.
export default function NaoEncontrado() {
  return (
    <section className="mx-auto max-w-md py-16 text-center">
      <p className="font-titulo text-6xl font-bold text-tomate">404</p>
      <h1 className="mt-2 text-2xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-suave">O endereço não existe ou foi removido.</p>
      <Link to="/" className="mt-6 inline-block font-semibold text-tomate underline">
        Voltar às receitas
      </Link>
    </section>
  )
}
