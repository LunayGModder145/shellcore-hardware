import './Header.css';

/**
 * Cabecera superior de Shellcore Hardware.
 * @param {object} props
 * @param {number} [props.cartCount=0] - Cantidad total de unidades en el carrito.
 * @param {number} [props.wishlistCount=0] - Cantidad de productos en deseados.
 * @param {string} [props.activeView='catalog'] - Vista activa ('catalog' | 'detail' | 'wishlist' | 'cart').
 * @param {() => void} [props.onGoCatalog] - Navega a la vista del catálogo.
 * @param {() => void} [props.onOpenWishlist] - Navega a la vista de deseados.
 * @param {() => void} [props.onOpenCart] - Acción al pulsar el botón del carrito.
 */
export function Header({
  cartCount = 0,
  wishlistCount = 0,
  activeView = 'catalog',
  onGoCatalog,
  onOpenWishlist,
  onOpenCart,
}) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          href="#top"
          className="site-header__brand"
          onClick={(e) => {
            if (onGoCatalog) {
              e.preventDefault();
              onGoCatalog();
            }
          }}
        >
          <span>Shellcore Hardware</span>
          <span className="site-header__badge">Tech Store</span>
        </a>

        <div className="site-header__actions">
          <button
            type="button"
            className={`nav-pill ${activeView === 'catalog' ? 'is-active' : ''}`}
            onClick={onGoCatalog}
            aria-current={activeView === 'catalog' ? 'page' : undefined}
          >
            Catálogo
          </button>

          <button
            type="button"
            className={`nav-pill ${activeView === 'wishlist' ? 'is-active' : ''}`}
            onClick={onOpenWishlist}
            aria-current={activeView === 'wishlist' ? 'page' : undefined}
            aria-label={`Lista de deseados con ${wishlistCount} productos`}
          >
            <span>Deseados</span>
            <span>({wishlistCount})</span>
          </button>

          <button
            type="button"
            className={`cart-pill ${activeView === 'cart' ? 'is-active' : ''}`}
            onClick={onOpenCart}
            aria-current={activeView === 'cart' ? 'page' : undefined}
            aria-label={`Carrito con ${cartCount} artículos`}
          >
            <span>Carrito</span>
            <span>({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}