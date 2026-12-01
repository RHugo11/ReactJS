import { Link } from "react-router-dom";

const FALLBACK_POSTER = "https://via.placeholder.com/300x445?text=Sem+Poster"

export default function MovieList({ movies = [], loading = false, error = "" }) {
    if (loading) {
        return <p className="status-massage">Carregando filmes...</p>
    }

    if (error) {
        return <p className="status-massage">{error}</p>
    }

    if (!movies.length) {
        return <p className="status-massage">Nenhum filme encontrado.</p>
    }

    return (
        <section className="movie-list">
            <div className="movie-grid">
                {movies.map((movie) => {

                     const poster =
                        movie.Poster && movie.Poster !== "N/A" ? movie.Poster : FALLBACK_POSTER

                    return (
                        <article key={movie.imdbID} className="movie-card">
                            <Link to={`/movie/${movie.imdbID}`} className="movie-link">
                                <img src={poster} alt={movie.Title} loading="lazy" />
                                <div className="movie-card-info">
                                    <h3>{movie.Title}</h3>
                                    <span>{movie.Year}</span>
                                </div>
                            </Link>
                        </article>
                
                    )
                  })}
            </div>
        </section>
    )
}

