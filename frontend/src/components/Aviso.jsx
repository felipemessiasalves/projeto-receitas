// Mensagem de sucesso ou erro após uma ação. tipo: 'sucesso' | 'erro'.
export default function Aviso({ tipo = 'sucesso', children }) {
  if (!children) return null
  const erro = tipo === 'erro'
  return (
    <p
      role={erro ? 'alert' : 'status'}
      className={`rounded-lg border px-4 py-3 text-sm ${
        erro ? 'border-erro/30 bg-erro-claro text-erro' : 'border-oliva/30 bg-oliva-claro text-oliva'
      }`}
    >
      {children}
    </p>
  )
}
