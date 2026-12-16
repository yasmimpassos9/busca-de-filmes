import CardFilme from './CardFilme.jsx'

function ListaFilmes({ filmes }) {
  return (
    <section className="lista">
      {filmes.map((filme) => (
        <CardFilme key={filme.imdbID} filme={filme} />
      ))}
    </section>
  )
}

export default ListaFilmes
