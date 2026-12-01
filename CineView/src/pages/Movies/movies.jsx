import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieList from "../../components/MovieList/movieList";
import { getCatalogMovies, searchMovies } from "../../services/movieService";

export default function Movies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const page = Number(searchParams.get("page")) || 1;

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMovies() {
      setLoading(true);
      setError("");
      try {
        const data = searchQuery
          ? await searchMovies(searchQuery, page)
          : await getCatalogMovies(["Batman", "Avengers", "Spider-Man", "Matrix"]);

        if (active) setMovies(data);
      } catch (err) {
        if (active) setError(err.message || "Erro ao carregar catálogo.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMovies();
    return () => {
      active = false;
    };
  }, [searchQuery, page]);

  function changePage(nextPage) {
    if (nextPage < 1) return;
    const params = {};
    if (searchQuery) params.search = searchQuery;
    params.page = String(nextPage);
    setSearchParams(params);
  }

  return (
    <main className="movies-page">
      <section>
        <h2>
          {searchQuery
            ? `Catálogo — Resultados para "${searchQuery}" (Pág. ${page})`
            : "Catálogo de Filmes"}
        </h2>

        <MovieList movies={movies} loading={loading} error={error} />

        {searchQuery && !loading && (
          <div className="pagination">
            <button
              type="button"
              onClick={() => changePage(page - 1)}
              disabled={page <= 1}
            >
              ← Anterior
            </button>
            <span>Página {page}</span>
            <button
              type="button"
              onClick={() => changePage(page + 1)}
              disabled={movies.length < 10}
            >
              Próxima →
            </button>
          </div>
        )}
      </section>
    </main>
  );
}