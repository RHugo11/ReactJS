const FALLBACK_POSTER = "https://via.placeholder.com/300x445?text=Sem+Poster"

const MovieCard = ({ filme }) => {
    if (!filme) return null

    const poster = 
    filme.Poster && filme.Poster !== "N/A" ? filme.Poster : FALLBACK_POSTER

    return (
        <div className="card">
            <img src={filme.Poster} alt={filme.Title}/>
            <h2>{filme.Title}</h2>
            {filme.imdbRating && <p>⭐ {filme.imdbRating} /10</p>}
            <div className="informacoes">
                {filme.Genre && <p>Gênero: {filme.Genre}</p>}
                <p>{filme.Year} {filme.Runtime ? ` | ${filme.Runtime}` : ""}</p>
                {filme.Plot && <p>Sinopse: {filme.Plot}</p>}
            </div>
        </div>
    )
}

export default MovieCard