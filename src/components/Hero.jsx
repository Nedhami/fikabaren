import { Link } from 'react-router-dom'

export default function Hero() {
    return (
        <div className="hero">
            <img
                className="hero-img"
                src="/images/hero.jpg"
                alt=""
                width="1600"
                height="977"
                fetchPriority="high"
            />
            <div className="hero-overlay">
                <h1 className="hero-title">Välkommen till Fikabaren</h1>
                <p className="hero-text">
                    Nybakat, nybryggt och alltid lika mysigt. Slå dig ner för en
                    riktig svensk fika.
                </p>
                <Link to="/meny" className="btn btn-primary">
                    Se menyn
                </Link>
            </div>
        </div>
    )
}
