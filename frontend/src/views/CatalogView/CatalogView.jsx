import { ProductCard } from '../../components/ProductCard/ProductCard';
import { useManufacturers } from '../../hooks/useManufacturers';
import './CatalogView.css';

const SORT_OPTIONS = [
  { key: 'relevance', label: 'Relevancia', defaultOrder: 'DESC' },
  { key: 'price', label: 'Precio', defaultOrder: 'ASC' },
  { key: 'name', label: 'Nombre', defaultOrder: 'ASC' },
];

/**
 * Catálogo con búsqueda, ordenación alternante, filtro por fabricante y paginación.
 * @param {object} props
 * @param {Array<object>} [props.products=[]]
 * @param {{ page: number, totalPages: number, totalItems: number }} [props.pagination]
 * @param {{ q?: string, sortBy?: string, order?: string }} [props.filters]
 * @param {boolean} [props.loading=false]
 * @param {string|null} [props.error=null]
 * @param {(query: string) => void} [props.onSearchChange]
 * @param {(sortBy: string, order: string) => void} [props.onSortChange]
 * @param {(page: number) => void} [props.onPageChange]
 * @param {(productId: number|string) => void} [props.onSelectProduct]
 * @param {(productId: number|string) => boolean} [props.isWishlisted]
 * @param {(productId: number|string) => void} [props.onToggleWishlist]
 * @param {(product: object) => void} [props.onAddToCart]
 */
export function CatalogView({
  products = [],
  pagination = { page: 1, totalPages: 1, totalItems: 0 },
  filters = { q: '', sortBy: 'relevance', order: 'DESC' },
  loading = false,
  error = null,
  onSearchChange,
  onSortChange,
  onPageChange,
  onSelectProduct,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}) {
  const { manufacturers } = useManufacturers();

  // Si ya está ordenado por ese campo, invierte la dirección; si no, usa la por defecto
  const handleSortClick = (sortKey, defaultOrder) => {
    if (filters.sortBy === sortKey) {
      const nextOrder = filters.order === 'ASC' ? 'DESC' : 'ASC';
      onSortChange?.(sortKey, nextOrder);
    } else {
      onSortChange?.(sortKey, defaultOrder);
    }
  };

  const activeQuery = (filters.q || '').trim().toLowerCase();

  // Pulsar de nuevo el mismo fabricante limpia el filtro
  const handleManufacturerSelect = (manufacturerName) => {
    if (!manufacturerName) {
      onSearchChange?.('');
      return;
    }

    const isSameManufacturer = activeQuery === manufacturerName.trim().toLowerCase();
    onSearchChange?.(isSameManufacturer ? '' : manufacturerName);
  };

  return (
    <section className="catalog-page" aria-labelledby="catalog-heading">
      {/* Cabecera y barra de búsqueda */}
      <header className="card catalog-toolbar">
        <div className="catalog-toolbar__top">
          <div>
            <h1 id="catalog-heading" className="catalog-toolbar__title">
              Catálogo de Hardware y Audio
            </h1>
            <p className="catalog-toolbar__subtitle">
              {pagination.totalItems} productos disponibles
            </p>
          </div>

          <div className="catalog-search">
            <label htmlFor="catalog-search-input" className="sr-only">
              Buscar por producto o fabricante
            </label>
            <input
              id="catalog-search-input"
              type="search"
              className="catalog-search__input"
              placeholder="Buscar producto o fabricante (ej. RTX, Rode, Lenovo)..."
              value={filters.q || ''}
              onChange={(e) => onSearchChange?.(e.target.value)}
            />
            {filters.q && (
              <button
                type="button"
                className="btn catalog-search__clear"
                onClick={() => onSearchChange?.('')}
              >
                Limpiar
              </button>
            )}
          </div>
        </div>

        {/* Controles de ordenación alternante */}
        <div className="catalog-sort" role="group" aria-label="Ordenar productos">
          <span className="catalog-sort__label">Ordenar por:</span>
          <div className="catalog-sort__buttons">
            {SORT_OPTIONS.map((option) => {
              const isActive = filters.sortBy === option.key;
              const directionIndicator = isActive
                ? filters.order === 'ASC'
                  ? ' ↑'
                  : ' ↓'
                : '';

              return (
                <button
                  key={option.key}
                  type="button"
                  className={`btn catalog-sort__btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSortClick(option.key, option.defaultOrder)}
                  aria-pressed={isActive}
                >
                  {option.label}
                  {directionIndicator}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtro rápido por fabricante */}
        {manufacturers.length > 0 && (
          <div className="catalog-manufacturers" role="group" aria-label="Filtrar por fabricante">
            <span className="catalog-sort__label">Fabricante:</span>
            <div className="catalog-sort__buttons">
              <button
                type="button"
                className={`btn catalog-mfr-btn ${activeQuery === '' ? 'is-active' : ''}`}
                onClick={() => handleManufacturerSelect('')}
                aria-pressed={activeQuery === ''}
              >
                Todos
              </button>

              {manufacturers.map((mfr) => {
                const name = mfr?.name || '';
                if (!name) return null;
                const isSelected = activeQuery === name.trim().toLowerCase();

                return (
                  <button
                    key={mfr.id ?? name}
                    type="button"
                    className={`btn catalog-mfr-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => handleManufacturerSelect(name)}
                    aria-pressed={isSelected}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Estados de carga, error o vacío */}
      {loading && (
        <div className="card catalog-state" role="status">
          Cargando catálogo...
        </div>
      )}

      {!loading && error && (
        <div className="card catalog-state catalog-state--error" role="alert">
          Error al cargar los productos: {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="card catalog-state">
          <p>No encontramos productos que coincidan con tu búsqueda.</p>
          {filters.q && (
            <button
              type="button"
              className="btn"
              onClick={() => onSearchChange?.('')}
            >
              Ver todos los productos
            </button>
          )}
        </div>
      )}

      {/* Grilla mobile-first de productos */}
      {!loading && !error && products.length > 0 && (
        <>
          <div className="catalog-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={isWishlisted ? isWishlisted(product.id) : false}
                onSelectProduct={onSelectProduct}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          {/* Paginación de 10 en 10 */}
          <nav className="card catalog-pagination" aria-label="Paginación del catálogo">
            <button
              type="button"
              className="btn"
              disabled={pagination.page <= 1}
              onClick={() => onPageChange?.(pagination.page - 1)}
            >
              Anterior
            </button>

            <span className="catalog-pagination__info">
              Página <strong>{pagination.page}</strong> de{' '}
              <strong>{Math.max(1, pagination.totalPages)}</strong>
            </span>

            <button
              type="button"
              className="btn"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => onPageChange?.(pagination.page + 1)}
            >
              Siguiente
            </button>
          </nav>
        </>
      )}
    </section>
  );
}

