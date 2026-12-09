import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from './Icon'

export default function ProductCard({ product }) {
    const { add } = useCart()

    return (
        <div className="card">
            <Link to={`/meny/${product.id}`} className="card-media">
                <img
                    src={product.image}
                    alt={product.name}
                    className="card-img"
                    loading="lazy"
                    width="400"
                    height="300"
                />
            </Link>
            <div className="card-body">
                <h3 className="card-title">{product.name}</h3>
                <p className="card-desc">{product.description}</p>
                <div className="card-footer">
                    <span className="price">{formatPrice(product.price)}</span>
                    <button
                        className="btn btn-icon"
                        onClick={() => add(product.id)}
                        aria-label={`Lägg till ${product.name} i varukorg`}
                    >
                        <Icon name="Plus" size={18} />
                    </button>
                </div>
                <Link to={`/meny/${product.id}`} className="read-more">
                    Läs mer
                </Link>
            </div>
        </div>
    )
}
