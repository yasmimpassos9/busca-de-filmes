import { useState } from 'react'
import BarraDeBusca from './components/BarraDeBusca.jsx'
import ListaFilmes from './components/ListaFilmes.jsx'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY

function App() {
  const [filmes, setFilmes] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  async function buscarFilmes(termo) {
    if (!termo) {
      setFilmes([])
      setErro('Digite o nome de um filme.')
      return
    }

    setCarregando(true)
    setErro('')
    setFilmes([])

    try {
      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&type=movie&s=${encodeURIComponent(termo)}`
      const resposta = await fetch(url)
      const dados = await resposta.json()

      // A OMDb informa o resultado no campo "Response"
      if (dados.Response === 'True') {
        setFilmes(dados.Search)
      } else if (dados.Error === 'Movie not found!') {
        setErro('Nenhum filme encontrado.')
      } else if (dados.Error === 'Too many results.') {
        setErro('Muitos resultados. Digite um nome mais completo.')
      } else {
        setErro(`Erro da API: ${dados.Error}`)
      }
    } catch {
      setErro('Não foi possível conectar. Verifique sua internet.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="container">
      <h1>Busca de Filmes</h1>
      <BarraDeBusca aoBuscar={buscarFilmes} carregando={carregando} />

      {carregando && <p className="mensagem">Carregando...</p>}
      {erro && <p className="mensagem erro">{erro}</p>}

      <ListaFilmes filmes={filmes} />
    </main>
  )
}

export default App
