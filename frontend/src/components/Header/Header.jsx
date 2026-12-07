import { Link, NavLink } from 'react-router-dom';
import './Header.css';

/**
 * Cabecera con marca y enlaces a inicio, catálogo, deseados y carrito.
 * @param {object} props
 * @param {number} [props.cartCount=0]
 * @param {number} [props.wishlistCount=0]
 * @param {() => void} [props.onGoHome]
 * @param {() => void} [props.onGoCatalog]
 * @param {() => void} [props.onOpenWishlist]
 * @param {() => void} [props.onOpenCart]
 */
export function Header({
  cartCount = 0,
  wishlistCount = 0,
  onGoHome,
  onGoCatalog,
  onOpenWishlist,
  onOpenCart,
}) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          to="/home"
          className="site-header__brand"
          onClick={() => onGoHome?.()}
        >
          <span>Shellcore Hardware</span>
          <span className="site-header__badge">Tech Store</span>
        </Link>

        <nav className="site-header__actions" aria-label="Navegación principal">
          <NavLink
            to="/home"
            end
            onClick={() => onGoHome?.()}
            className={({ isActive }) => `nav-pill ${isActive ? 'is-active' : ''}`}
          >
            Inicio
          </NavLink>

          <NavLink
            to="/catalog"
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