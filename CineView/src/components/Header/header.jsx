import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header>
            <Link to={"/"}><h1>CineView</h1></Link>

            <nav>
                <Link to="/">Início</Link>
                <Link to="/about">Sobre</Link>
                <Link to="/movies">Filmes</Link>
            </nav>
        </header>
    )
}

export default Header