import heroimg from "../../assets/hero.png"

export default function Banner({ title = "Descubra grandes histórias no cinema", subtitle ="Explore clássicos, sucessos e detalhes completos de cada filme." }) {
    return (
        <section className="banner" style={{ backgroundImage: `url(${heroimg})` }}>
            <div className="banner-overlay">
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>
        </section>
    )
}