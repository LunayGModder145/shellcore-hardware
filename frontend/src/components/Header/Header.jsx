import './Header.css';

/**
 * Cabecera superior de Shellcore Hardware.
 * @param {object} props
 * @param {number} [props.cartCount=0] - Cantidad total de unidades en el carrito.
 * @param {() => void} [props.onOpenCart] - Acción al pulsar el botón del carrito.
 */
export function Header({
  cartCount = 0,
  activeView = 'catalog',
  onGoCatalog,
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
          {activeView !== 'catalog' && (
            <button
              type="button"
              className="nav-pill"
              onClick={onGoCatalog}
            >
              Catálogo
            </button>
          )}

          <button
            type="button"
            className="cart-pill"
            onClick={onOpenCart}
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