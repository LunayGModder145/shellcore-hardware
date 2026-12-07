import { formatEur } from '../../utils/formatCurrency';
import './ProductDetailView.css';

/**
 * Convierte el campo specs (JSONB o string/array) en pares etiqueta/valor para mostrar.
 * @param {unknown} specs
 * @returns {Array<{ label: string, value: string }>}
 */
function formatSpecsEntries(specs) {
  if (!specs) return [];

  if (typeof specs === 'string') {
    try {
      const parsed = JSON.parse(specs);
      return formatSpecsEntries(parsed);
    } catch {
      return [{ label: 'Especificación', value: specs }];
    }
  }

  if (Array.isArray(specs)) {
    return specs.map((item, idx) => ({
      label: `Especificación ${idx + 1}`,
      value: typeof item === 'object' ? JSON.stringify(item) : String(item),
    }));
  }

  if (typeof specs === 'object') {
    return Object.entries(specs).map(([key, val]) => ({
      label: key.replaceAll('_', ' '),
      value: typeof val === 'object' && val !== null ? JSON.stringify(val) : String(val),
    }));
  }

  return [];
}

/**
 * Ficha de producto con especificaciones técnicas, acciones y datos del fabricante.
 * @param {object} props
 * @param {object|null} props.product
 * @param {object|null} props.manufacturer
 * @param {boolean} [props.loading=false]
 * @param {string|null} [props.error=null]
 * @param {boolean} [props.isWishlisted=false]
 * @param {() => void} [props.onBackToCatalog]
 * @param {(productId: number|string) => void} [props.onToggleWishlist]
 * @param {(product: object) => void} [props.onAddToCart]
 */
export function ProductDetailView({
  product,
  manufacturer,
  loading = false,
  error = null,
  isWishlisted = false,
  onBackToCatalog,
  onToggleWishlist,
  onAddToCart,
}) {
  if (loading) {
    return (
      <section className="detail-page">
        <div className="card detail-state" role="status">
          Cargando ficha del producto...
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="detail-page">
        <div className="card detail-state detail-state--error" role="alert">
          <p>{error || 'No se encontró el producto solicitado.'}</p>
          <button type="button" className="btn" onClick={onBackToCatalog}>
            Volver al catálogo
          </button>
        </div>
      </section>
    );
  }

  const formattedPrice = formatEur(product.price);
  const specsList = formatSpecsEntries(product.specs);
  const mfrName = manufacturer?.name || product.manufacturer?.name || 'No disponible';
  const mfrCif = manufacturer?.cif || product.manufacturer?.cif || 'No disponible';
  const mfrAddress = manufacturer?.address || product.manufacturer?.address || 'No disponible';

  return (
    <section className="detail-page" aria-labelledby="detail-title">
      <div className="detail-topbar">
        <button type="button" className="btn" onClick={onBackToCatalog}>
          ← Volver al catálogo
        </button>
        <span className="detail-breadcrumb">
          {product.category || 'Hardware'} · {mfrName}
        </span>
      </div>

      <div className="detail-grid">
        <div className="detail-main-col">
          <div className="card detail-media-card">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="detail-image"
              />
            ) : (
              <div className="detail-image-placeholder">
                <span>{product.name}</span>
              </div>
            )}
          </div>

          <div className="card detail-specs-card">
            <h2 className="detail-section-title">Especificaciones técnicas</h2>
            {specsList.length > 0 ? (
              <dl className="detail-specs-list">
                {specsList.map(({ label, value }) => (
                  <div key={label} className="detail-specs-row">
                    <dt className="detail-specs-key">{label}</dt>
                    <dd className="detail-specs-val">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="detail-muted">
                No hay especificaciones técnicas detalladas registradas para este artículo.
              </p>
            )}
          </div>
        </div>

        <aside className="detail-side-col">
          <div className="card detail-buy-card">
            <span className="detail-category-pill">
              {product.category || 'Hardware'}
            </span>
            <h1 id="detail-title" className="detail-title">
              {product.name}
            </h1>

            <p className="detail-price">{formattedPrice}</p>

            <p className="detail-perks">
              Envío estándar disponible · Garantía oficial del fabricante
            </p>

            {product.description && (
              <p className="detail-description">{product.description}</p>
            )}

            <div className="detail-actions">
              <button
                type="button"
                className="btn detail-buy-btn"
                onClick={() => onAddToCart?.(product)}
              >
                Añadir al carrito
              </button>

              <button
                type="button"
                className={`btn detail-wish-btn ${isWishlisted ? 'is-active' : ''}`}
                onClick={() => onToggleWishlist?.(product.id)}
                aria-pressed={isWishlisted}
              >
                {isWishlisted ? 'Guardado en deseados' : 'Añadir a deseados'}
              </button>
            </div>
          </div>

          <div className="card detail-mfr-card">
            <h2 className="detail-section-title">Datos del fabricante</h2>
            <dl className="detail-mfr-list">
              <div>
                <dt>Fabricante</dt>
                <dd><strong>{mfrName}</strong></dd>
              </div>
              <div>
                <dt>CIF</dt>
                <dd>{mfrCif}</dd>
              </div>
              <div>
                <dt>Dirección</dt>
                <dd>{mfrAddress}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}