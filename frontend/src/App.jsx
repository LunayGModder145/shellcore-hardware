import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Main } from './components/Main/Main';
import { Footer } from './components/Footer/Footer';
import { useProducts } from './Hooks/useProducts';
import { useProductDetail } from './Hooks/useProductDetail';
import { useWishlist } from './Hooks/useWishList';
import { useCart } from './Hooks/useCart';

export function App() {
  const { products, pagination, filters, loading, error, setSearchQuery, setSorting, setPage } = useProducts();
  const [selectedId, setSelectedId] = useState(null);
  const { product: detailProduct, manufacturer, loading: detailLoading } = useProductDetail(selectedId);
  const { wishlistIds, wishlistCount, isWishlisted, toggleWishlist } = useWishlist();
  const { totalItems, subtotal, addItem, clearCart } = useCart();

  return (
    <div id="top" className="app-shell">
      <Header cartCount={totalItems} />

      <Main>
        <section className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
          <h1 style={{ marginTop: 0, fontSize: '1.3rem' }}>
            Panel de Prueba de Hooks & API
          </h1>

          {/* Controles rápidos de búsqueda y ordenación */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <input
              type="search"
              placeholder="Buscar componente (ej. RTX, Ryzen)..."
              value={filters.q}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--color-border)', flex: '1 1 220px' }}
            />
            <select
              value={`${filters.sortBy}-${filters.order}`}
              onChange={(e) => {
                const [sortBy, order] = e.target.value.split('-');
                setSorting(sortBy, order);
              }}
              style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
            >
              <option value="relevance-DESC">Más relevantes</option>
              <option value="price-ASC">Precio: menor a mayor</option>
              <option value="price-DESC">Precio: mayor a menor</option>
              <option value="name-ASC">Nombre: A - Z</option>
            </select>
          </div>

          {/* Resumen de estado en tiempo real */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            <span>📦 Total productos BD: <strong>{pagination.totalItems}</strong></span>
            <span>❤️ Deseados: <strong>{wishlistCount}</strong> ({wishlistIds.join(', ') || 'ninguno'})</span>
            <span>🛒 Carrito: <strong>{totalItems}</strong> uds — <strong>{subtotal.toFixed(2)} €</strong></span>
            {totalItems > 0 && (
              <button type="button" className="btn btn-secondary" onClick={clearCart} style={{ minHeight: '28px', padding: '0.2rem 0.6rem', fontSize: '0.8rem' }}>
                Vaciar carrito
              </button>
            )}
          </div>
        </section>

        {/* Estado de carga o error */}
        {loading && <p>Cargando productos desde PostgreSQL...</p>}
        {error && <p style={{ color: 'var(--color-error)', fontWeight: 'bold' }}>Error: {error}</p>}

        {/* Listado crudo para verificar datos */}
        {!loading && !error && (
          <div className="catalog-grid">
            {products.map((prod) => (
              <article key={prod.id} className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                  {prod.category}
                </span>
                <h2 style={{ margin: 0, fontSize: '1rem' }}>{prod.name}</h2>
                <span className="price-tag">{Number(prod.price).toFixed(2)} €</span>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <button type="button" className="btn btn-primary" onClick={() => addItem(prod, 1)} style={{ flex: 1, fontSize: '0.82rem' }}>
                    + Carrito
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => toggleWishlist(prod.id)}
                    style={{ fontSize: '0.82rem' }}
                  >
                    {isWishlisted(prod.id) ? '❤️' : '🤍'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSelectedId(prod.id)}
                    style={{ fontSize: '0.82rem' }}
                  >
                    Ver detalle
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Paginación rápida */}
        {pagination.totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={!pagination.hasPrevPage}
              onClick={() => setPage(pagination.page - 1)}
            >
              Anterior
            </button>
            <span style={{ alignSelf: 'center' }}>
              Página {pagination.page} de {pagination.totalPages}
            </span>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={!pagination.hasNextPage}
              onClick={() => setPage(pagination.page + 1)}
            >
              Siguiente
            </button>
          </div>
        )}

        {/* Caja de prueba para useProductDetail */}
        {selectedId && (
          <section className="card" style={{ padding: '1rem', marginTop: '1.5rem', borderColor: 'var(--color-brand-green)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Detalle cargado (ID: {selectedId})</h3>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedId(null)}>Cerrar</button>
            </div>
            {detailLoading ? (
              <p>Cargando fabricante...</p>
            ) : (
              <p style={{ marginBottom: 0 }}>
                <strong>Producto:</strong> {detailProduct?.name} | <strong>Fabricante:</strong> {manufacturer?.name || 'Sin fabricante'}
              </p>
            )}
          </section>
        )}
      </Main>

      <Footer />
    </div>
  );
}

export default App;