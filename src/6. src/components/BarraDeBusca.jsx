import { useState } from 'react'

function BarraDeBusca({ aoBuscar, carregando }) {
  const [termo, setTermo] = useState('')

  function enviar(evento) {
    evento.preventDefault() // impede a página de recarregar
    aoBuscar(termo.trim())
  }

  return (
    <form className="busca" onSubmit={enviar}>
      <input
        type="text"
        placeholder="Digite o nome do filme (em inglês)"
        aria-label="Nome do filme"
        value={termo}
        onChange={(evento) => setTermo(evento.target.value)}
      />
      <button type="submit" disabled={carregando}>
        Buscar
      </button>
    </form>
  )
}

export default BarraDeBusca
