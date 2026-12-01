import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="about-page">
      <section className="about-content">
        <h2>Sobre o CineView</h2>
        <p>
          O <strong>CineView</strong> é uma plataforma web desenvolvida em React
          para explorar filmes, navegar por categorias, pesquisar títulos e
          consultar informações detalhadas, sinopses e avaliações.
        </p>
        <p>
          Os dados de filmes, pôsteres, elenco e notas são obtidos em tempo
          real através da <strong>OMDb API</strong> (The Open Movie Database).
        </p>
        <Link to="/movies" className="cta-button">
          Explorar o Catálogo
        </Link>
      </section>
    </main>
  );
}