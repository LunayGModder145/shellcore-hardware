import { formatEur } from '../../utils/formatCurrency';
import './ProductCard.css';

/**
 * Tarjeta de producto con acceso al detalle, deseados y carrito.
 * @param {object} props
 * @param {object} props.product
 * @param {boolean} [props.isWishlisted=false]
 * @param {(productId: number|string) => void} [props.onSelectProduct]
 * @param {(productId: number|string) => void} [props.onToggleWishlist]
 * @param {(product: object) => void} [props.onAddToCart]
 */
export function ProductCard({
  product,
  isWishlisted = false,
  onSelectProduct,
  onToggleWishlist,
  onAddToCart,
}) {
  const manufacturerName = product.manufacturer?.name || 'Fabricante no especificado';
  const formattedPrice = formatEur(product.price);

  return (
    <article className="card product-card">
      <button
        type="button"
        className="product-card__media"
        onClick={() => onSelectProduct?.(product.id)}
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="product-card__image"
            loading="lazy"
          />
        ) : (
          <span className="product-card__placeholder">Sin imagen</span>
        )}
      </button>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{product.category || 'Hardware'}</span>
          <span className="product-card__manufacturer">{manufacturerName}</span>
        </div>

        <h2 className="product-card__title">
          <button
            type="button"
            className="product-card__title-btn"
            onClick={() => onSelectProduct?.(product.id)}
          >
            {product.name}
          </button>
        </h2>

        {product.description && (
          <p className="product-card__description">{product.description}</p>
        )}

        <div className="product-card__footer">
          <strong className="product-card__price">{formattedPrice}</strong>

          <div className="product-card__actions">
            <button
              type="button"
              className={`btn product-card__wish-btn ${isWishlisted ? 'is-active' : ''}`}
              onClick={() => onToggleWishlist?.(product.id)}
              aria-pressed={isWishlisted}
            >
              {isWishlisted ? 'En deseados' : 'Deseado'}
            </button>

            <button
              type="button"
              className="btn product-card__cart-btn"
              onClick={() => onAddToCart?.(product)}
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;