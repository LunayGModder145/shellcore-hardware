import { useState } from 'react';
import { formatEur } from '../../utils/formatCurrency';
import { isValidCustomerName, isValidEmail } from '../../utils/validators';
import './CartView.css';

const SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Envío Estándar (entre 48 y 72h)', seconds: 15, fee: 0 },
  { id: 'express', label: 'Envío Express (24h o menos)', seconds: 8, fee: 5.99 },
];

/**
 * Carrito de compra con cantidades, tipo de envío simulado y formulario de checkout.
 * @param {object} props
 * @param {Array<{ product: object, quantity: number }>} [props.items=[]]
 * @param {number} [props.totalItems=0]
 * @param {number} [props.subtotal=0]
 * @param {boolean} [props.submitting=false]
 * @param {string|null} [props.submitError=null]
 * @param {(productId: number|string, quantity: number) => void} [props.onUpdateQuantity]
 * @param {(productId: number|string) => void} [props.onRemoveItem]
 * @param {() => void} [props.onClearCart]
 * @param {(created: object, receiptSnapshot: object) => void} [props.onOrderCreated]
 * @param {(payload: { customerName: string, customerEmail: string }) => Promise<object|null>} [props.onSubmitOrder]
 * @param {(productId: number|string) => void} [props.onSelectProduct]
 * @param {() => void} [props.onBackToCatalog]
 */
export function CartView({
  items = [],
  totalItems = 0,
  subtotal = 0,
  submitting = false,
  submitError = null,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  onSubmitOrder,
  onSelectProduct,
  onBackToCatalog,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [validationError, setValidationError] = useState(null);
  const [shippingId, setShippingId] = useState('standard');

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) || SHIPPING_OPTIONS[0];

  const estimatedTotal = Number(subtotal || 0) + selectedShipping.fee;

  // Valida campos del formulario antes de enviar el pedido simulado
  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();
    const cleanCard = cardNumber.replace(/\s+/g, '');
    const cleanExpiry = cardExpiry.trim();
    const cleanCvv = cardCvv.trim();

    if (!trimmedName || !trimmedEmail) {
      setValidationError('Introduce tu nombre y correo electrónico para simular el pedido.');
      return;
    }

    if (!isValidCustomerName(trimmedName)) {
      setValidationError(
        'El nombre debe tener entre 2 y 80 caracteres y solo puede incluir letras, espacios, guiones o apóstrofos.'
      );
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setValidationError('Introduce un correo electrónico válido (ejemplo: usuario@dominio.com).');
      return;
    }

    if (!/^\d{13,19}$/.test(cleanCard)) {
      setValidationError('Introduce un número de tarjeta de entre 13 y 19 dígitos.');
      return;
    }

    if (!/^\d{2}\/\d{2}$/.test(cleanExpiry)) {
      setValidationError('Introduce la caducidad en formato MM/AA (ej. 12/28).');
      return;
    }

    if (!/^\d{3,4}$/.test(cleanCvv)) {
      setValidationError('Introduce un CVV de 3 o 4 dígitos.');
      return;
    }

    // Guarda una copia de los datos del pedido porque el carrito se limpia al confirmar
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
      shippingSeconds: selectedShipping.seconds,
      shippingFee: selectedShipping.fee,
      total: estimatedTotal,
    };

    const created = await onSubmitOrder?.({
      customerName: trimmedName,
      customerEmail: trimmedEmail,
    });

    if (created) {
      setCustomerName('');
      setCustomerEmail('');
      setCardNumber('');
      setCardExpiry('');
      setCardCvv('');
      onOrderCreated?.(created, receiptSnapshot);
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

      {items.length === 0 && (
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

              <div className="cart-field">
                <label htmlFor="checkout-card">Tarjeta de crédito o débito</label>
                <input
                  id="checkout-card"
                  type="text"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4532015112830001"
                  disabled={submitting}
                  required
                />
              </div>

              <div className="cart-field">
                <label htmlFor="checkout-expiry">Fecha de caducidad (MM/AA)</label>
                <input
                  id="checkout-expiry"
                  type="text"
                  maxLength={5}
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="12/28"
                  disabled={submitting}
                  required
                />
              </div>

              <div className="cart-field">
                <label htmlFor="checkout-cvv">CVV</label>
                <input
                  id="checkout-cvv"
                  type="text"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  placeholder="123"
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