import { useState } from "react"; 

export default function SearchBar({ onSearch, placeholder = "Digite o nome do filme..."}) {
    const [term, setTerm] = useState("") 

    function handleSubmit(event){
        event.preventDefault()
        if (!term.trim()) return
        onSearch(term.trim())
    }

    return(
        <form className="search-bar" onSubmit={handleSubmit}>
            <input 
            type="text"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder={placeholder}
            aria-label="Buscar filmes"
            />
            <button type="submit">Buscar</button> 
        </form>
    )
}