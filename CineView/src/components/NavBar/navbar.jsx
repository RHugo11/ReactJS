import { Link, NavLink, useNavigate } from "react-router-dom"
import SearchBar from "../SerchBar/searchBar"

export default function NavBar({ onSearchSubmit }) {
    const navigate = useNavigate()
    
    function handleSearch(query) {
        if (onSearchSubmit) {
            onSearchSubmit(query)
        }
        navigate(`/?search=${encodeURIComponent(query)}`)
    }

    return (
        <header className="navbar">
            <div className="navbar-brand">
                <Link to="/">CineView</Link>
            </div>

            <nav className="navBar-links">
                <NavLink to="/" end>
                Inicío
                </NavLink>
                <NavLink to="/destaques">
                Destaques
                </NavLink>
                <NavLink to="/movies">
                Catálogo
                </NavLink>
                <NavLink to="/about">
                Sobre
                </NavLink>
            </nav>

            <SearchBar onSearch={handleSearch} />
        </header>
    )
}

  