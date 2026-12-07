import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useMatch, useNavigate } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { Main } from './components/Main/Main';
import { Footer } from './components/Footer/Footer';
import { HomeView } from './views/HomeView/HomeView';
import { CatalogView } from './views/CatalogView/CatalogView';
import { ProductDetailView } from './views/ProductDetailView/ProductDetailView';
import { WishlistView } from './views/WishlistView/WishlistView';
import { CartView } from './views/CartView/CartView';
import { OrderReceiptView } from './views/OrderReceiptView/OrderReceiptView';
import { useProducts } from './hooks/useProducts';
import { useWishlist } from './hooks/useWishlist';
import { useCart } from './hooks/useCart';
import { useProductDetail } from './hooks/useProductDetail';

const RECEIPT_STORAGE_KEY = 'shellcore_last_receipt';

/**
 * Recupera el último recibo guardado en sessionStorage para sobrevivir a recargas en /receipt.
 * @returns {object|null}
 */
function loadStoredReceipt() {
  try {
    const raw = sessionStorage.getItem(RECEIPT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Componente raíz de la SPA: conecta hooks globales, rutas y navegación principal.
 */
export function App() {
  const navigate = useNavigate();
  const productMatch = useMatch('/products/:id');
  const detailProductId = productMatch?.params?.id ?? null;

  const [lastReceipt, setLastReceipt] = useState(loadStoredReceipt);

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
  } = useProductDetail(detailProductId);

  useEffect(() => {
    try {
      if (lastReceipt) {
        sessionStorage.setItem(RECEIPT_STORAGE_KEY, JSON.stringify(lastReceipt));
      }
    } catch {
      // Ignorar errores de almacenamiento en modos restringidos
    }
  }, [lastReceipt]);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleGoHome = () => {
    navigate('/home');
    scrollTop();
  };

  const handleGoCatalog = () => {
    resetFilters?.();
    navigate('/catalog');
    scrollTop();
  };

  const handleFilterCatalog = (query) => {
    setSearchQuery(query || '');
    navigate('/catalog');
    scrollTop();
  };

  const handleSelectProduct = (productId) => {
    navigate(`/products/${productId}`);
    scrollTop();
  };

  const handleOpenWishlist = () => {
    navigate('/wishlist');
    scrollTop();
  };

  const handleOpenCart = () => {
    navigate('/cart');
    scrollTop();
  };

  /** Combina la respuesta del pedido con el snapshot del carrito y navega al recibo. */
  const handleOrderCreated = (createdOrder, receiptSnapshot) => {
    const enrichedReceipt = {
      ...receiptSnapshot,
      orderId: createdOrder?.id ?? receiptSnapshot?.orderId ?? null,
      customerName:
        createdOrder?.customerName ||
        createdOrder?.user?.fullName ||
        receiptSnapshot?.customerName ||
        'Cliente',
      customerEmail:
        createdOrder?.customerEmail ||
        createdOrder?.user?.email ||
        receiptSnapshot?.customerEmail ||
        'tu correo',
    };
    setLastReceipt(enrichedReceipt);
    navigate('/receipt');
    scrollTop();
  };

  // Permite mostrar el recibo aunque se haya recargado la vista tras crear el pedido
  const effectiveOrder =
    lastOrder ||
    (lastReceipt?.orderId
      ? {
          id: lastReceipt.orderId,
          customerName: lastReceipt.customerName,
          customerEmail: lastReceipt.customerEmail,
          total: lastReceipt.total,
        }
      : null);

  return (
    <div id="top" className="app-shell">
      <Header
        cartCount={totalItems}
        wishlistCount={wishlistCount}
        onGoHome={handleGoHome}
        onGoCatalog={handleGoCatalog}
        onOpenWishlist={handleOpenWishlist}
        onOpenCart={handleOpenCart}
      />

      <Main>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route
            path="/home"
            element={
              <HomeView
                products={products}
                loading={loading}
                onNavigateCatalog={handleGoCatalog}
                onFilterCatalog={handleFilterCatalog}
                onSelectProduct={handleSelectProduct}
                isWishlisted={isWishlisted}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addItem}
              />
            }
          />

          <Route
            path="/catalog"
            element={
              <CatalogView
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
            }
          />

          <Route
            path="/products/:id"
            element={
              <ProductDetailView
                product={detailProduct}
                manufacturer={detailManufacturer}
                loading={detailLoading}
                error={detailError}
                isWishlisted={detailProduct ? isWishlisted(detailProduct.id) : false}
                onBackToCatalog={handleGoCatalog}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addItem}
              />
            }
          />

          <Route
            path="/wishlist"
            element={
              <WishlistView
                wishlistIds={wishlistIds}
                isWishlisted={isWishlisted}
                onToggleWishlist={toggleWishlist}
                onClearWishlist={clearWishlist}
                onAddToCart={addItem}
                onSelectProduct={handleSelectProduct}
                onBackToCatalog={handleGoCatalog}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <CartView
                items={cartItems}
                totalItems={totalItems}
                subtotal={subtotal}
                submitting={submitting}
                submitError={submitError}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onClearCart={clearCart}
                onOrderCreated={handleOrderCreated}
                onSubmitOrder={submitOrder}
                onSelectProduct={handleSelectProduct}
                onBackToCatalog={handleGoCatalog}
              />
            }
          />

          <Route
            path="/receipt"
            element={
              <OrderReceiptView
                order={effectiveOrder}
                receipt={lastReceipt}
                onBackToCatalog={handleGoCatalog}
              />
            }
          />

          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Main>

      <Footer />
    </div>
  );
}

export default App;