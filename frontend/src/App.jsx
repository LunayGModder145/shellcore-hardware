import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Main } from './components/Main/Main';
import { Footer } from './components/Footer/Footer';
import { CatalogPage } from './Pages/CatalogPage/CatalogPage';
import { useProducts } from './Hooks/useProducts';
import { useWishlist } from './Hooks/useWishlist';
import { useCart } from './Hooks/useCart';
import { useProductDetail } from './Hooks/useProductDetail';

export function App() {
  const {
    products,
    pagination,
    filters,
    loading,
    error,
    setPage,
    setSearchQuery,
    setSorting,
    resetFilters,
  } = useProducts();

  const {
    wishlistIds,
    wishlistCount,
    isWishlisted,
    toggleWishlist,
    clearWishlist,
  } = useWishlist();

  const {
    items: cartItems,
    totalItems,
    subtotal,
    addItem,
    clearCart,
  } = useCart();

  const [inspectedProductId, setInspectedProductId] = useState(null);
  const { product: inspectedProduct, manufacturer: inspectedManufacturer } =
    useProductDetail(inspectedProductId);

  const formattedSubtotal = Number(subtotal || 0).toLocaleString('es-ES', {
    style: 'currency',
    currency: 'EUR',
  });

  return (
    <div id="top" className="app-shell">
      <Header cartCount={totalItems} />

      <Main>
        {/* Barra temporal de comprobación de hooks */}
        <section
          className="card"
          style={{
            padding: '0.9rem 1rem',
            marginBottom: '1rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.9rem',
          }}
        >
          <div>
            <strong>Pruebas de hooks:</strong>{' '}
            <span>Deseados: {wishlistCount}</span> ·{' '}
            <span>
              Carrito: {totalItems} ud. ({formattedSubtotal})
            </span>
            {inspectedProduct && (
              <>
                {' '}
                ·{' '}
                <span>
                  Último clic: <strong>{inspectedProduct.name}</strong>
                  {inspectedManufacturer?.name
                    ? ` (${inspectedManufacturer.name})`
                    : ''}
                </span>
              </>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button type="button" className="btn" onClick={resetFilters}>
              Reset filtros
            </button>
            {wishlistIds.length > 0 && (
              <button type="button" className="btn" onClick={clearWishlist}>
                Limpiar deseados
              </button>
            )}
            {cartItems.length > 0 && (
              <button type="button" className="btn" onClick={clearCart}>
                Vaciar carrito
              </button>
            )}
          </div>
        </section>

        <CatalogPage
          products={products}
          pagination={pagination}
          filters={filters}
          loading={loading}
          error={error}
          onSearchChange={setSearchQuery}
          onSortChange={setSorting}
          onPageChange={setPage}
          onSelectProduct={(id) => setInspectedProductId(id)}
          isWishlisted={isWishlisted}
          onToggleWishlist={toggleWishlist}
          onAddToCart={addItem}
        />
      </Main>

      <Footer />
    </div>
  );
}

export default App;