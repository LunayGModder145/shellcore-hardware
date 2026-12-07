import { ProductCard } from '../../components/ProductCard/ProductCard';
import './HomeView.css';

const CAMPAIGNS = [
  {
    id: 'gpus',
    badge: 'Especial GPUs',
    title: 'GPUs NVIDIA RTX Serie 40 y 50',
    description:
      'Renderizado 3D, entrenamiento local y gaming en alta resolución con las gráficas más potentes.',
    image: '/images/products/rtx-5090.jpg',
    query: 'RTX',
    cta: 'Ver ofertas',
  },
  {
    id: 'audio',
    badge: 'Estudio & grabación',
    title: 'Audio profesional Rode y Focusrite',
    description:
      'Interfaces USB y micrófonos de condensador o broadcast para capturar voz e instrumentos con limpieza.',
    image: '/images/products/rode-nt1.jpg',
    query: 'Scarlett',
    cta: 'Ver ofertas',
  },
  {
    id: 'laptops',
    badge: 'Portátiles & estaciones',
    title: 'Equipos Lenovo para desarrollo y creación',
    description:
      'Portátiles de alto rendimiento y estaciones de trabajo listas para compilar, editar y rendir.',
    image: '/images/products/legion-pro-7i.jpg',
    query: 'Lenovo',
    cta: 'Ver ofertas',
  },
];

const CATEGORIES = [
  { label: 'GPUs', query: 'RTX', image: '/images/products/rtx-5090.jpg' },
  { label: 'Audio', query: 'Rode', image: '/images/products/rode-nt1.jpg' },
  { label: 'Portátiles', query: 'Legion', image: '/images/products/legion-pro-7i.jpg' },
  { label: 'Workstations', query: 'ThinkStation', image: '/images/products/thinkstation-p3-ultra.jpg' },
  { label: 'Monitores', query: 'OLED', image: '/images/products/rog-swift-oled.jpg' },
  { label: 'Placas base', query: 'X670E', image: '/images/products/rog-x670e-e.jpg' },
  { label: 'Periféricos', query: 'Azoth', image: '/images/products/rog-azoth.jpg' },
];

/**
 * Portada con campañas, accesos rápidos por categoría y productos destacados.
 * @param {object} props
 * @param {Array<object>} [props.products=[]]
 * @param {boolean} [props.loading=false]
 * @param {() => void} [props.onNavigateCatalog]
 * @param {(query: string) => void} [props.onFilterCatalog]
 * @param {(productId: number|string) => void} [props.onSelectProduct]
 * @param {(productId: number|string) => boolean} [props.isWishlisted]
 * @param {(productId: number|string) => void} [props.onToggleWishlist]
 * @param {(product: object) => void} [props.onAddToCart]
 */
export function HomeView({
  products = [],
  loading = false,
  onNavigateCatalog,
  onFilterCatalog,
  onSelectProduct,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}) {
  // Muestra una selección corta en portada antes de ir al catálogo completo
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-page">
      {/* Campañas destacadas */}
      <section className="home-section" aria-labelledby="home-campaigns-title">
        <div className="home-section__head">
          <h1 id="home-campaigns-title" className="home-section__title">
            Campañas destacadas
          </h1>
          <button
            type="button"
            className="btn"
            onClick={() => onNavigateCatalog?.()}
          >
            Ver todo el catálogo
          </button>
        </div>

        <div className="home-campaigns">
          {CAMPAIGNS.map((campaign) => (
            <article key={campaign.id} className="card home-campaign-card">
              <div className="home-campaign-card__banner">
                <span className="home-campaign-card__tag">{campaign.badge}</span>
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="home-campaign-card__img"
                  loading="lazy"
                />
              </div>

              <div className="home-campaign-card__body">
                <h2 className="home-campaign-card__title">{campaign.title}</h2>
                <p className="home-campaign-card__desc">{campaign.description}</p>
                <button
                  type="button"
                  className="btn home-campaign-card__cta"
                  onClick={() => onFilterCatalog?.(campaign.query)}
                >
                  {campaign.cta} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Categorías destacadas */}
      <section className="home-section" aria-labelledby="home-categories-title">
        <div className="home-section__head">
          <h2 id="home-categories-title" className="home-section__title">
            Categorías destacadas
          </h2>
        </div>

        <div className="home-categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              type="button"
              className="card home-category-tile"
              onClick={() => onFilterCatalog?.(cat.query)}
            >
              <div className="home-category-tile__thumb">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="home-category-tile__img"
                  loading="lazy"
                />
              </div>
              <span className="home-category-tile__label">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Destacados de la tienda */}
      <section className="home-section" aria-labelledby="home-featured-title">
        <div className="home-section__head">
          <h2 id="home-featured-title" className="home-section__title">
            Destacados en Shellcore
          </h2>
          <button
            type="button"
            className="btn"
            onClick={() => onNavigateCatalog?.()}
          >
            Ir al catálogo completo →
          </button>
        </div>

        {loading && featuredProducts.length === 0 ? (
          <div className="card">Cargando destacados...</div>
        ) : (
          <div className="home-featured-grid">
            {featuredProducts.map((product) => (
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
        )}
      </section>
    </div>
  );
}

export default HomeView;