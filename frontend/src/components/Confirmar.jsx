import { useEffect, useRef } from 'react'
import Botao from './Botao'

// Janela de confirmação. Regra do projeto: excluir SEMPRE pede confirmação.
// Props: aberto, titulo, mensagem, textoConfirmar, carregando, aoConfirmar, aoCancelar.
export default function Confirmar({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Excluir',
  carregando = false,
  aoConfirmar,
  aoCancelar,
}) {
  const botaoCancelar = useRef(null)

  // Ao abrir, o foco vai para "Cancelar" (opção segura) e Esc fecha.
  useEffect(() => {
    if (!aberto) return
    botaoCancelar.current?.focus()
    const aoTeclar = (e) => e.key === 'Escape' && aoCancelar()
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto, aoCancelar])

  if (!aberto) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-tinta/50 p-4">
      <div role="alertdialog" aria-modal="true" aria-labelledby="confirmar-titulo" className="w-full max-w-md rounded-2xl bg-papel p-6 shadow-xl">
        <h2 id="confirmar-titulo" className="text-xl font-semibold">
          {titulo}
        </h2>
        <p className="mt-2 text-suave">{mensagem}</p>
        <div className="mt-6 flex justify-end gap-3">
          <Botao ref={botaoCancelar} variante="secundario" onClick={aoCancelar} disabled={carregando}>
            Cancelar
          </Botao>
          <Botao variante="perigo" onClick={aoConfirmar} disabled={carregando}>
            {carregando ? 'Aguarde…' : textoConfirmar}
          </Botao>
        </div>
      </div>
    </div>
  )
}
