import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Main } from './components/Main/Main';
import { Footer } from './components/Footer/Footer';
import { CatalogPage } from './Pages/CatalogPage/CatalogPage';
import { ProductDetailPage } from './Pages/ProductDetailPage/ProductDetailPage';
import { WishlistPage } from './Pages/WishlistPage/WishlistPage';
import { CartPage } from './Pages/CartPage/CartPage';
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
    submitting,
    submitError,
    lastOrder,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    submitOrder,
  } = useCart();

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

  const handleOpenWishlist = () => {
    setActiveView('wishlist');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCart = () => {
    setActiveView('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="app-shell">
      <Header
        cartCount={totalItems}
        wishlistCount={wishlistCount}
        activeView={activeView}
        onGoCatalog={handleGoCatalog}
        onOpenWishlist={handleOpenWishlist}
        onOpenCart={handleOpenCart}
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

        {activeView === 'wishlist' && (
          <WishlistPage
            wishlistIds={wishlistIds}
            isWishlisted={isWishlisted}
            onToggleWishlist={toggleWishlist}
            onClearWishlist={clearWishlist}
            onAddToCart={addItem}
            onSelectProduct={handleSelectProduct}
            onBackToCatalog={handleGoCatalog}
          />
        )}

        {activeView === 'cart' && (
          <CartPage
            items={cartItems}
            totalItems={totalItems}
            subtotal={subtotal}
            submitting={submitting}
            submitError={submitError}
            lastOrder={lastOrder}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onClearCart={clearCart}
            onSubmitOrder={submitOrder}
            onSelectProduct={handleSelectProduct}
            onBackToCatalog={handleGoCatalog}
          />
        )}
      </Main>

      <Footer />
    </div>
  );
}

export default App;