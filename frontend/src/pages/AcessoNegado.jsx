import { Link } from 'react-router-dom'

export default function AcessoNegado() {
  return (
    <section className="mx-auto max-w-md py-16 text-center">
      <h1 className="text-3xl font-bold">Acesso negado</h1>
      <p className="mt-2 text-suave">Esta área é exclusiva de administradores.</p>
      <Link to="/" className="mt-6 inline-block font-semibold text-tomate underline">
        Voltar às receitas
      </Link>
    </section>
  )
}
