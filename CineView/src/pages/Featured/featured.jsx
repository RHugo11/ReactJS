import { useEffect, useState } from "react";
import MovieList from "../../components/MovieList/movieList";
import { getFeaturedMovies } from "../../services/movieService";

export default function Featured() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        async function loadFeatured() {
            setLoading(true)
            setError("")
            try {
                const list = await getFeaturedMovies()
                if (active) setMovies(list)
            } catch (err) {
                if (active) setError(err.message || "Falha ao carregar filmes destaque.")
            } finally {
                if (active) setLoading(false)
            }
        }

        loadFeatured()
        return () => {
            active = false
        }
    }, [])

    return (
        <main className="featured-page">
            <section>
                <h2>Filmes em Destaques</h2>
                <MovieList movies={movies} loading={loading} error={error} />
            </section>
        </main>
    )
}