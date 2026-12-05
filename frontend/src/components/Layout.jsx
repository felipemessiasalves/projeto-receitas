import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Botao from './Botao'

const LINKS_USUARIO = [
  { para: '/', rotulo: 'Receitas', fim: true },
  { para: '/minhas-receitas', rotulo: 'Minhas receitas' },
  { para: '/receitas/nova', rotulo: 'Nova receita' },
]
const LINKS_ADMIN = [
  { para: '/admin', rotulo: 'Painel', fim: true },
  { para: '/admin/receitas', rotulo: 'Moderar receitas' },
  { para: '/admin/avaliacoes', rotulo: 'Moderar avaliações' },
  { para: '/admin/categorias', rotulo: 'Categorias' },
]

function ItemMenu({ para, rotulo, fim, aoClicar }) {
  return (
    <NavLink
      to={para}
      end={fim}
      onClick={aoClicar}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-medium ${
          isActive ? 'bg-tomate text-white' : 'text-tinta hover:bg-linha/60'
        }`
      }
    >
      {rotulo}
    </NavLink>
  )
}

// Layout = cabeçalho + <Outlet />. O <Outlet /> é o "buraco" onde a página da rota atual aparece.
export default function Layout() {
  const { perfil, ehAdmin, sair } = useAuth()
  const [menuAberto, setMenuAberto] = useState(false)
  const fechar = () => setMenuAberto(false)

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-linha bg-papel/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="font-titulo text-xl font-bold text-tomate" onClick={fechar}>
            Sabor de Casa
          </Link>

          <button
            type="button"
            className="rounded-lg border border-linha px-3 py-2 text-sm font-medium md:hidden"
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            onClick={() => setMenuAberto((v) => !v)}
          >
            {menuAberto ? 'Fechar' : 'Menu'}
          </button>

          <nav
            id="menu-principal"
            aria-label="Principal"
            className={`${menuAberto ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-linha bg-papel p-4 md:static md:flex md:flex-1 md:flex-row md:items-center md:justify-between md:border-0 md:bg-transparent md:p-0`}
          >
            <div className="flex flex-col gap-1 md:flex-row md:items-center">
              {LINKS_USUARIO.map((l) => (
                <ItemMenu key={l.para} {...l} aoClicar={fechar} />
              ))}
              {ehAdmin && (
                <>
                  <span className="mx-2 hidden h-5 w-px bg-linha md:block" aria-hidden="true" />
                  {LINKS_ADMIN.map((l) => (
                    <ItemMenu key={l.para} {...l} aoClicar={fechar} />
                  ))}
                </>
              )}
            </div>
            <div className="mt-3 flex items-center gap-3 border-t border-linha pt-3 md:mt-0 md:border-0 md:pt-0">
              <span className="text-sm text-suave">
                {perfil?.nome}
                {ehAdmin && <span className="ml-2 rounded-full bg-mel/30 px-2 py-0.5 text-xs font-semibold text-tinta">admin</span>}
              </span>
              <Botao variante="secundario" onClick={sair}>
                Sair
              </Botao>
            </div>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
