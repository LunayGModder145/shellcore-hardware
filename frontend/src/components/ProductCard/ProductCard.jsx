import './ProductCard.css';

export function ProductCard({
  product,
  isWishlisted = false,
  onSelectProduct,
  onToggleWishlist,
  onAddToCart,
}) {
  const manufacturerName = product.manufacturer?.name || 'Fabricante no especificado';
  const formattedPrice = Number(product.price || 0).toLocaleString('es-ES', {
    style: 'currency',
    currency: 'EUR',
  });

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