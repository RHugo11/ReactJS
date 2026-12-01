const API_KEY = import.meta.env.VITE_API_KEY || "38f54d07";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query = "Avengers", page = 1) {
  const termo = query.trim() || "Avengers";
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(termo)}&type=movie&page=${page}`
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar filmes na OMDb API.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    return [];
  }

  return data.Search || [];
}

export async function getMovieById(imdbID) {
  if (!imdbID) {
    throw new Error("ID do filme (imdbID) é obrigatório.");
  }

  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar detalhes do filme.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Filme não encontrado.");
  }

  return data;
}

export async function getFeaturedMovies() {
  const featuredIds = [
    "tt0111161",
    "tt0468569",
    "tt1375666",
    "tt0816692",
    "tt0133093",
    "tt6751668",
    "tt0120737",
    "tt0109830",
  ];

  const results = await Promise.all(
    featuredIds.map((id) => getMovieById(id).catch(() => null))
  );

  return results.filter(Boolean);
}

export async function getCatalogMovies(queries = ["Batman", "Avengers", "Matrix"]) {
  const lists = await Promise.all(
    queries.map((term) => searchMovies(term, 1).catch(() => []))
  );

  const uniqueMap = new Map();
  for (const list of lists) {
    for (const item of list) {
      if (item?.imdbID && !uniqueMap.has(item.imdbID)) {
        uniqueMap.set(item.imdbID, item);
      }
      if (uniqueMap.size >= 12) break;
    }
    if (uniqueMap.size >= 12) break;
  }

  const baseMovies = Array.from(uniqueMap.values());

  const detailed = await Promise.all(
    baseMovies.map((m) => getMovieById(m.imdbID).catch(() => m))
  );

  return detailed.filter(Boolean);
}