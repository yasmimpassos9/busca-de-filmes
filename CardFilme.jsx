function CardFilme({ filme }) {
  return (
    <article className="card">
      {filme.Poster !== 'N/A' ? (
        <img src={filme.Poster} alt={`Pôster de ${filme.Title}`} />
      ) : (
        <div className="sem-poster">Sem pôster</div>
      )}
      <h2>{filme.Title}</h2>
      <p>{filme.Year}</p>
    </article>
  )
}

export default CardFilme
