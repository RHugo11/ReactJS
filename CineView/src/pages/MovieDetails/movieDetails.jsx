import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieById } from "../../services/movieService";

export default function MovieDetails() {
    const { imdbID } = useParams()
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        let active = true
        async function fetchDetails() {
            setLoading(true)
            setError("")
            try {
                const data = await getMovieById(imdbID)
                if (active) setMovie(data)
            } catch (err) {
                if (active) setError(err.message || "Erro ao buscar detalhes.")
            } finally {
                if (active) setLoading(false)
            }
        }
        fetchDetails()
        return () => {
            active = false
        }
    }, [imdbID])

    if (loading) return <p className="status-message">Carregando detalhes do filme...</p>
    if (error) return <p className="status-message">{error}</p>
    if (!movie) return null

    const poster = 
    movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x445?text=Sem+Poster"

    return (
        <section className="movie-details">
            <Link to="/" className="back-link">← Voltar</Link>

            <div className="movie-details-content">
                <img src={poster} alt={movie.Title} />
                <div className="movie-details-info">
                    <h2>{movie.Title}  <span>({movie.Year})</span></h2>
                    <p><strong>Gênero:</strong> {movie.Genre}</p>
                    <p><strong>Classificação:</strong> {movie.imdbVotes}</p>
                    <p><strong>Duração:</strong> {movie.Runtime}</p>
                    <p><strong>Diretor:</strong> {movie.Director}</p>
                    <p><strong>Elenco:</strong> {movie.Actors}</p>
                    <p><strong>Nota IMDb:</strong> ⭐ {movie.imdbRating} / 10</p>
                    <p className="movie-plot"><strong>Sinopse:</strong> {movie.Plot}</p>
                </div>
            </div>
        </section>
    )
}

