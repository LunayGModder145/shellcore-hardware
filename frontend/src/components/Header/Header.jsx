import { Link, NavLink } from 'react-router-dom';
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
  onGoCatalog,
  onOpenWishlist,
  onOpenCart,
}) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          to="/"
          className="site-header__brand"
          onClick={() => onGoCatalog?.()}
        >
          <span>Shellcore Hardware</span>
          <span className="site-header__badge">Tech Store</span>
        </Link>

        <nav className="site-header__actions" aria-label="Navegación principal">
          <NavLink
            to="/"
            end
            onClick={() => onGoCatalog?.()}
            className={({ isActive }) => `nav-pill ${isActive ? 'is-active' : ''}`}
          >
            Catálogo
          </NavLink>

          <NavLink
            to="/wishlist"
            onClick={() => onOpenWishlist?.()}
            className={({ isActive }) => `nav-pill ${isActive ? 'is-active' : ''}`}
            aria-label={`Lista de deseados con ${wishlistCount} productos`}
          >
            <span>Deseados</span>
            <span>({wishlistCount})</span>
          </NavLink>

          <NavLink
            to="/cart"
            onClick={() => onOpenCart?.()}
            className={({ isActive }) => `cart-pill ${isActive ? 'is-active' : ''}`}
            aria-label={`Carrito con ${cartCount} artículos`}
          >
            <span>Carrito</span>
            <span>({cartCount})</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}