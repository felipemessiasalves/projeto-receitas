import { mensagemDeErro } from '../services/erros'
import Botao from './Botao'

// Estado "Erro": mensagem em português + botão "Tentar novamente" (refetch do useQuery).
export default function Erro({ erro, aoTentar }) {
  return (
    <div role="alert" className="rounded-xl border border-erro/30 bg-erro-claro p-6 text-center">
      <p className="font-medium text-erro">Não foi possível carregar.</p>
      <p className="mt-1 text-sm text-erro">{mensagemDeErro(erro)}</p>
      {aoTentar && (
        <Botao className="mt-4" variante="secundario" onClick={aoTentar}>
          Tentar novamente
        </Botao>
      )}
    </div>
  )
}
