import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar/navbar";
import Home from "./pages/Home/home";
import Featured from "./pages/Featured/featured";
import MovieDetails from "./pages/MovieDetails/movieDetails";
import Movies from "./pages/Movies/movies";
import CategoriesPage from "./pages/CategoriesPage/categoriesPage";
import About from "./pages/About/about";  
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destaques" element={<Featured />} />
        <Route path="/movie/:imdbID" element={<MovieDetails />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/categorias" element={<CategoriesPage />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
