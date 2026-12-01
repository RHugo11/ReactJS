import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Banner from "../../components/Banner/banner";
import MovieList from "../../components/MovieList/movieList";
import { searchMovies } from "../../services/movieService";

export default function Home() {
  const [searchParams] = useSearchParams();
  const queryFromUrl = searchParams.get("search") || "Cinema";

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const results = await searchMovies(queryFromUrl);
        if (active) {
          setMovies(results);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Falha ao carregar filmes.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [queryFromUrl]);

  return (
    <main className="home-page">
      <Banner />
      <section className="home-section">
        <h2>
          {searchParams.get("search")
            ? `Resultados para "${searchParams.get("search")}"`
            : "Filmes em destaque na busca"}
        </h2>
        <MovieList movies={movies} loading={loading} error={error} />
      </section>
    </main>
  );
}

