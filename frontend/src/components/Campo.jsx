import { useId } from 'react'

const BASE =
  'mt-1 block w-full rounded-lg border border-linha bg-papel px-3 py-2 text-tinta placeholder:text-suave/70 focus:border-tomate'

// Campo de formulário com <label> sempre ligado ao controle (acessibilidade).
// tipo: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select'. Em select, passe <option> como children.
export default function Campo({ rotulo, tipo = 'text', erro, ajuda, className = '', children, ...resto }) {
  const id = useId()
  const descricao = erro ? `${id}-erro` : ajuda ? `${id}-ajuda` : undefined
  const comum = { id, 'aria-invalid': erro ? true : undefined, 'aria-describedby': descricao, className: BASE, ...resto }

  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium text-tinta">
        {rotulo}
      </label>
      {tipo === 'textarea' ? (
        <textarea rows={6} {...comum} />
      ) : tipo === 'select' ? (
        <select {...comum}>{children}</select>
      ) : (
        <input type={tipo} {...comum} />
      )}
      {ajuda && !erro && (
        <p id={`${id}-ajuda`} className="mt-1 text-xs text-suave">
          {ajuda}
        </p>
      )}
      {erro && (
        <p id={`${id}-erro`} className="mt-1 text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  )
}
