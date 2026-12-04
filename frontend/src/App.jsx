import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Main } from './components/Main/Main';
import { Footer } from './components/Footer/Footer';
import { CatalogPage } from './Pages/CatalogPage/CatalogPage';
import { ProductDetailPage } from './Pages/ProductDetailPage/ProductDetailPage';
import { useProducts } from './Hooks/useProducts';
import { useWishlist } from './Hooks/useWishlist';
import { useCart } from './Hooks/useCart';
import { useProductDetail } from './Hooks/useProductDetail';

export function App() {
  const [activeView, setActiveView] = useState('catalog');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const {
    products,
    pagination,
    filters,
    loading,
    error,
    setPage,
    setSearchQuery,
    setSorting,
  } = useProducts();

  const { isWishlisted, toggleWishlist } = useWishlist();
  const { totalItems, addItem } = useCart();

  const {
    product: detailProduct,
    manufacturer: detailManufacturer,
    loading: detailLoading,
    error: detailError,
  } = useProductDetail(activeView === 'detail' ? selectedProductId : null);

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
    setActiveView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoCatalog = () => {
    setActiveView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="app-shell">
      <Header
        cartCount={totalItems}
        activeView={activeView}
        onGoCatalog={handleGoCatalog}
        onOpenCart={() => console.log('Abrir carrito (siguiente tarjeta)')}
      />

      <Main>
        {activeView === 'catalog' && (
          <CatalogPage
            products={products}
            pagination={pagination}
            filters={filters}
            loading={loading}
            error={error}
            onSearchChange={setSearchQuery}
            onSortChange={setSorting}
            onPageChange={setPage}
            onSelectProduct={handleSelectProduct}
            isWishlisted={isWishlisted}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addItem}
          />
        )}

        {activeView === 'detail' && (
          <ProductDetailPage
            product={detailProduct}
            manufacturer={detailManufacturer}
            loading={detailLoading}
            error={detailError}
            isWishlisted={detailProduct ? isWishlisted(detailProduct.id) : false}
            onBackToCatalog={handleGoCatalog}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addItem}
          />
        )}
      </Main>

      <Footer />
    </div>
  );
}

export default App;