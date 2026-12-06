import { useEffect, useState } from 'react';
import './CartPage.css';

const SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Envío Estándar (entre 48 y 72h)', seconds: 15, fee: 0 },
  { id: 'express', label: 'Envío Express (24h o menos)', seconds: 8, fee: 5.99 },
];

function formatEur(amount) {
  return Number(amount || 0).toLocaleString('es-ES', {
    style: 'currency',
    currency: 'EUR',
  });
}

export function CartPage({
  items = [],
  totalItems = 0,
  subtotal = 0,
  submitting = false,
  submitError = null,
  lastOrder = null,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSubmitOrder,
  onSelectProduct,
  onBackToCatalog,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [validationError, setValidationError] = useState(null);
  const [shippingId, setShippingId] = useState('standard');
  const [countdownOffset, setCountdownOffset] = useState(0);
  const [countdownRunId, setCountdownRunId] = useState(0);
  const [lastReceipt, setLastReceipt] = useState(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) || SHIPPING_OPTIONS[0];

  const estimatedTotal = Number(subtotal || 0) + selectedShipping.fee;

  useEffect(() => {
    if (!lastOrder || countdownRunId === 0) {
      return undefined;
    }

    const interval = setInterval(() => {
      setCountdownOffset((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [lastOrder, countdownRunId]);

  const countdownSeconds =
    lastOrder && countdownRunId > 0
      ? Math.max(0, selectedShipping.seconds - countdownOffset)
      : null;

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();

    if (!trimmedName || !trimmedEmail) {
      setValidationError('Introduce tu nombre y correo electrónico para simular el pedido.');
      return;
    }

    const receiptSnapshot = {
      customerName: trimmedName,
      customerEmail: trimmedEmail,
      items: items.map((entry) => ({
        id: entry.product.id,
        name: entry.product.name,
        quantity: entry.quantity,
        unitPrice: Number(entry.product.price || 0),
      })),
      subtotal: Number(subtotal || 0),
      shippingLabel: selectedShipping.label,
      shippingFee: selectedShipping.fee,
      total: estimatedTotal,
    };

    const created = await onSubmitOrder?.({
      customerName: trimmedName,
      customerEmail: trimmedEmail,
    });

    if (created) {
      setLastReceipt(receiptSnapshot);
      setCountdownOffset(0);
      setCountdownRunId((prev) => prev + 1);
      setCustomerName('');
      setCustomerEmail('');
    }
  };

  return (
    <section className="cart-page" aria-labelledby="cart-heading">
      <header className="card cart-header">
        <div>
          <h1 id="cart-heading" className="cart-header__title">
            Carrito y Checkout
          </h1>
          <p className="cart-header__subtitle">
            {totalItems} {totalItems === 1 ? 'unidad seleccionada' : 'unidades seleccionadas'}
          </p>
        </div>

        <div className="cart-header__actions">
          <button type="button" className="btn" onClick={onBackToCatalog}>
            ← Seguir comprando
          </button>

          {items.length > 0 && (
            <button
              type="button"
              className="btn cart-clear-btn"
              onClick={onClearCart}
              disabled={submitting}
            >
              Vaciar carrito
            </button>
          )}
        </div>
      </header>

      {lastOrder && (
        <div className="cart-receipt-wrapper" role="status">
          <div className="cart-receipt-hero">
            <span className="cart-confirmation__badge">
              Pedido #{lastOrder.id || 'Confirmado'}
            </span>
            <h2 className="cart-receipt-hero__title">
              {lastOrder.customerName ||
                lastOrder.user?.fullName ||
                lastReceipt?.customerName ||
                'Cliente'}
              , tu pedido está en marcha
            </h2>
            <p className="cart-receipt-hero__subtitle">
              A continuación encontrarás el recibo de <strong>Shellcore Hardware</strong> enviado a{' '}
              {lastOrder.customerEmail ||
                lastOrder.user?.email ||
                lastReceipt?.customerEmail ||
                'tu correo'}
            </p>
          </div>

          <div className="card cart-ticket">
            <div className="cart-confirmation__tracker-head">
              <span>Estado de despacho: {lastReceipt?.shippingLabel || selectedShipping.label}:</span>
              <strong>
                {countdownSeconds !== null && countdownSeconds > 0
                  ? `${countdownSeconds}s restantes`
                  : 'Listo para entrega'}
              </strong>
            </div>

            <div className="cart-confirmation__bar">
              <div
                className="cart-confirmation__bar-fill"
                style={{
                  width: `${
                    countdownSeconds === null
                      ? 100
                      : Math.min(
                          100,
                          Math.round(
                            ((selectedShipping.seconds - countdownSeconds) /
                              selectedShipping.seconds) *
                              100
                          )
                        )
                  }%`,
                }}
              />
            </div>

            {lastReceipt?.items?.length > 0 && (
              <>
                <h3 className="cart-ticket__section-title">Productos</h3>
                <ul className="cart-ticket__list">
                  {lastReceipt.items.map((item) => (
                    <li key={item.id} className="cart-ticket__row">
                      <span>
                        <strong>{item.quantity}x</strong> {item.name}
                      </span>
                      <strong>{formatEur(item.unitPrice * item.quantity)}</strong>
                    </li>
                  ))}
                </ul>

                <div className="cart-ticket__breakdown">
                  <div className="cart-ticket__row">
                    <span>Productos</span>
                    <span>{formatEur(lastReceipt.subtotal)}</span>
                  </div>
                  <div className="cart-ticket__row">
                    <span>Envío ({lastReceipt.shippingLabel})</span>
                    <span>
                      {lastReceipt.shippingFee === 0 ? 'Gratis' : formatEur(lastReceipt.shippingFee)}
                    </span>
                  </div>
                  <p className="cart-ticket__tax-note">
                    Base imponible {formatEur(lastReceipt.total / 1.21)} más IVA (21%){' '}
                    {formatEur(lastReceipt.total - lastReceipt.total / 1.21)}
                  </p>
                </div>

                <div className="cart-ticket__divider" aria-hidden="true" />

                <div className="cart-ticket__total-row">
                  <span>Total</span>
                  <strong>{formatEur(lastReceipt.total)}</strong>
                </div>

                <p className="cart-ticket__payment-note">
                  Pago simulado verificado · Garantía oficial Shellcore
                </p>
              </>
            )}

            <button type="button" className="btn cart-primary-btn cart-ticket__cta" onClick={onBackToCatalog}>
              Volver al catálogo
            </button>
          </div>
        </div>
      )}

      {items.length === 0 && !lastOrder && (
        <div className="card cart-empty">
          <p>Tu carrito está vacío por ahora.</p>
          <button type="button" className="btn cart-primary-btn" onClick={onBackToCatalog}>
            Explorar productos
          </button>
        </div>
      )}

      {items.length > 0 && (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(({ product, quantity }) => {
              const unitPrice = Number(product.price || 0);
              const lineTotal = unitPrice * quantity;

              return (
                <article key={product.id} className="card cart-item">
                  <div className="cart-item__info">
                    <span className="cart-item__category">
                      {product.category || 'Hardware'}
                    </span>
                    <button
                      type="button"
                      className="cart-item__title-btn"
                      onClick={() => onSelectProduct?.(product.id)}
                    >
                      {product.name}
                    </button>
                    <p className="cart-item__unit">
                      Precio unitario: {formatEur(unitPrice)}
                    </p>
                  </div>

                  <div className="cart-item__controls">
                    <div className="cart-qty" role="group" aria-label={`Cantidad de ${product.name}`}>
                      <button
                        type="button"
                        className="btn cart-qty__btn"
                        onClick={() => onUpdateQuantity?.(product.id, quantity - 1)}
                        disabled={submitting}
                        aria-label="Restar unidad"
                      >
                        -
                      </button>
                      <span className="cart-qty__value">{quantity}</span>
                      <button
                        type="button"
                        className="btn cart-qty__btn"
                        onClick={() => onUpdateQuantity?.(product.id, quantity + 1)}
                        disabled={submitting}
                        aria-label="Sumar unidad"
                      >
                        +
                      </button>
                    </div>

                    <strong className="cart-item__total">{formatEur(lineTotal)}</strong>

                    <button
                      type="button"
                      className="btn cart-item__remove"
                      onClick={() => onRemoveItem?.(product.id)}
                      disabled={submitting}
                    >
                      Quitar
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="card cart-summary">
            <h2 className="cart-summary__title">Resumen y Checkout</h2>

            <div className="cart-shipping">
              <span className="cart-shipping__label">Tipo de entrega simulada</span>
              <div className="cart-shipping__options">
                {SHIPPING_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`btn cart-shipping__btn ${shippingId === opt.id ? 'is-active' : ''}`}
                    onClick={() => setShippingId(opt.id)}
                    disabled={submitting}
                  >
                    <span>{opt.label}</span>
                    <span>{opt.fee === 0 ? 'Gratis' : formatEur(opt.fee)}</span>
                  </button>
                ))}
              </div>
              <p className="cart-shipping__timer">
                Temporizador de simulación al confirmar: <strong>{selectedShipping.seconds}s</strong>
              </p>
            </div>

            <div className="cart-totals">
              <div className="cart-totals__row">
                <span>Subtotal</span>
                <span>{formatEur(subtotal)}</span>
              </div>
              <div className="cart-totals__row">
                <span>Envío</span>
                <span>{selectedShipping.fee === 0 ? 'Gratis' : formatEur(selectedShipping.fee)}</span>
              </div>
              <div className="cart-totals__row cart-totals__row--final">
                <span>Total estimado</span>
                <span>{formatEur(estimatedTotal)}</span>
              </div>
            </div>

            <form className="cart-form" onSubmit={handleCheckoutSubmit} noValidate>
              <div className="cart-field">
                <label htmlFor="checkout-name">Nombre completo</label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Leonardo Delgado"
                  disabled={submitting}
                  required
                />
              </div>

              <div className="cart-field">
                <label htmlFor="checkout-email">Correo electrónico</label>
                <input
                  id="checkout-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="leo@ejemplo.com"
                  disabled={submitting}
                  required
                />
              </div>

              {(validationError || submitError) && (
                <p className="cart-error" role="alert">
                  {validationError || submitError}
                </p>
              )}

              <button
                type="submit"
                className="btn cart-primary-btn cart-submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Procesando pedido...' : 'Confirmar pedido'}
              </button>
            </form>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;