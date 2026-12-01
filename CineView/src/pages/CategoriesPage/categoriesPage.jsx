import { useEffect, useMemo, useState } from "react";
import MovieList from "../../components/MovieList/movieList";
import { getCatalogMovies } from "../../services/movieService";

const GENRES = [
  { label: "Todos", value: "All" },
  { label: "Ação", value: "Action" },
  { label: "Aventura", value: "Adventure" },
  { label: "Comédia", value: "Comedy" },
  { label: "Drama", value: "Drama" },
  { label: "Terror", value: "Horror" },
  { label: "Ficção Científica", value: "Sci-Fi" },
];

export default function CategoriesPage() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const list = await getCatalogMovies([
          "Batman",
          "Avengers",
          "Harry Potter",
          "Matrix",
        ]);
        if (active) setMovies(list);
      } catch (err) {
        if (active) setError(err.message || "Erro ao carregar categorias.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredMovies = useMemo(() => {
    if (selectedGenre === "All") return movies;
    return movies.filter((m) =>
      (m.Genre || "").toLowerCase().includes(selectedGenre.toLowerCase())
    );
  }, [movies, selectedGenre]);

  return (
    <main className="categories-page">
      <section>
        <h2>Navegar por Categorias</h2>

        <div className="categories-buttons">
          {GENRES.map((genre) => (
            <button
              key={genre.value}
              type="button"
              className={selectedGenre === genre.value ? "active" : ""}
              onClick={() => setSelectedGenre(genre.value)}
            >
              {genre.label}
            </button>
          ))}
        </div>

        <MovieList movies={filteredMovies} loading={loading} error={error} />
      </section>
    </main>
  );
}