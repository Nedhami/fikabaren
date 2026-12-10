import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import ReviewList from '../components/ReviewList'
import Newsletter from '../components/Newsletter'
import products from '../data/products'

const homeReviews = [
    {
        id: 1,
        author: 'Johan R.',
        rating: 5,
        date: '2024-09-20T16:43:23.457Z',
        text: 'Fantastisk kanelbulle och riktigt gott kaffe.',
    },
    {
        id: 2,
        author: 'Sara T.',
        rating: 4,
        date: '2025-03-27T04:16:59.559Z',
        text: 'Mysigt ställe, bullarna var färska.',
    },
    {
        id: 3,
        author: 'Leo E.',
        rating: 5,
        date: '2023-06-30T12:25:55.313Z',
        text: 'Bästa fiket i kvarteret.',
    },
]

export default function Home() {
    const favorites = products.filter((p) => p.popular).slice(0, 6)

    return (
        <div>
            <Hero />

            <div className="section intro">
                <h2>Bakat med kärlek sedan 1998</h2>
                <p className="lead">
                    Fikabaren är ett litet hantverksbageri mitt i stan. Vi bakar
                    på riktigt smör, mal vår egen kardemumma och brygger kaffe
                    från ett lokalt rosteri. Varmt välkommen in!
                </p>
            </div>

            <div className="section">
                <h2>Veckans favoriter</h2>
                <p className="muted">
                    Utvalda av våra gäster.
                </p>
                <div className="grid">
                    {favorites.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
                <Link to="/meny" className="read-more">
                    Läs mer
                </Link>
            </div>

            <div className="section split">
                <img
                    src="/images/about/interior.png"
                    className="split-img"
                    alt="Interiören av Fikabaren"
                    loading="lazy"
                    width="800"
                    height="600"
                />
                <div>
                    <h2>Ett vardagsrum för hela kvarteret</h2>
                    <p>
                        Hos oss får du gärna sitta kvar. Med 40 sittplatser,
                        gratis wifi och påtår på bryggkaffet har Fikabaren
                        blivit ett andra vardagsrum för både studenter,
                        barnfamiljer och pensionärer.
                    </p>
                    <Link to="/om-oss">Läs mer</Link>
                </div>
            </div>

            <div className="section">
                <h2>Från vårt Instagram</h2>
                <div className="gallery">
                    {products.slice(0, 8).map((p) => (
                        <img
                            key={p.id}
                            src={p.image}
                            alt={p.name}
                            loading="lazy"
                            width="400"
                            height="300"
                        />
                    ))}
                </div>
            </div>

            <div className="section">
                <h2>Det här säger våra gäster</h2>
                <ReviewList reviews={homeReviews} />
            </div>

            <div className="section">
                <Newsletter />
            </div>
        </div>
    )
}
