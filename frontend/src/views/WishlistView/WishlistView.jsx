import { useEffect, useState } from 'react';
import { getProductById } from '../../services/productService';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import './WishlistView.css';

/**
 * Vista de lista de deseados: consulta los productos guardados por id y permite gestionarlos.
 * @param {object} props
 * @param {Array<number|string>} [props.wishlistIds=[]]
 * @param {(productId: number|string) => boolean} [props.isWishlisted]
 * @param {(productId: number|string) => void} [props.onToggleWishlist]
 * @param {() => void} [props.onClearWishlist]
 * @param {(product: object) => void} [props.onAddToCart]
 * @param {(productId: number|string) => void} [props.onSelectProduct]
 * @param {() => void} [props.onBackToCatalog]
 */
export function WishlistView({
  wishlistIds = [],
  isWishlisted,
  onToggleWishlist,
  onClearWishlist,
  onAddToCart,
  onSelectProduct,
  onBackToCatalog,
}) {
  const idsKey = wishlistIds.join(',');
  const [fetchState, setFetchState] = useState({
    key: '',
    products: [],
    error: null,
  });

  useEffect(() => {
    if (wishlistIds.length === 0) {
      return undefined;
    }

    const controller = new AbortController();
    let isActive = true;
    const currentKey = wishlistIds.join(',');

    async function loadWishlistProducts() {
      try {
        // Ignora fallos puntuales de un id para no tumbar toda la lista
        const results = await Promise.all(
          wishlistIds.map((id) =>
            getProductById(id, controller.signal).catch(() => null)
          )
        );
        if (!isActive) return;

        setFetchState({
          key: currentKey,
          products: results.filter(Boolean),
          error: null,
        });
      } catch (err) {
        if (err?.name === 'AbortError' || !isActive) return;
        setFetchState({
          key: currentKey,
          products: [],
          error: err?.message || 'No se pudo cargar tu lista de deseados',
        });
      }
    }

    loadWishlistProducts();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [wishlistIds, idsKey]);

  const hasIds = wishlistIds.length > 0;
  const isCurrentKeyLoaded = fetchState.key === idsKey;
  const loading = hasIds && !isCurrentKeyLoaded;
  const error = hasIds && isCurrentKeyLoaded ? fetchState.error : null;
  const wishlistProducts = !hasIds
    ? []
    : isCurrentKeyLoaded
      ? fetchState.products
      : [];

  return (
    <section className="wishlist-page" aria-labelledby="wishlist-heading">
      <header className="card wishlist-header">
        <div>
          <h1 id="wishlist-heading" className="wishlist-header__title">
            Lista de Deseados
          </h1>
          <p className="wishlist-header__subtitle">
            {wishlistIds.length}{' '}
            {wishlistIds.length === 1 ? 'producto guardado' : 'productos guardados'}
          </p>
        </div>

        <div className="wishlist-header__actions">
          <button type="button" className="btn" onClick={onBackToCatalog}>
            ← Seguir explorando
          </button>

          {wishlistIds.length > 0 && (
            <button
              type="button"
              className="btn wishlist-clear-btn"
              onClick={onClearWishlist}
            >
              Vaciar lista
            </button>
          )}
        </div>
      </header>

      {loading && (
        <div className="card wishlist-state" role="status">
          Cargando tus productos guardados...
        </div>
      )}

      {!loading && error && (
        <div className="card wishlist-state wishlist-state--error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && wishlistProducts.length === 0 && (
        <div className="card wishlist-state">
          <p>Aún no has guardado ningún artículo en tu lista de deseados.</p>
          <button type="button" className="btn wishlist-cta-btn" onClick={onBackToCatalog}>
            Ir al catálogo
          </button>
        </div>
      )}

      {!loading && !error && wishlistProducts.length > 0 && (
        <div className="catalog-grid">
          {wishlistProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={isWishlisted ? isWishlisted(product.id) : true}
              onSelectProduct={onSelectProduct}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}