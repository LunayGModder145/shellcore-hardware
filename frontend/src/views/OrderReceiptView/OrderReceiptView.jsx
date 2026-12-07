import { useEffect, useState } from 'react';
import { formatEur } from '../../utils/formatCurrency';
import './OrderReceiptView.css';

/**
 * Recibo del pedido con desglose, cuenta atrás de despacho y modal al completarse.
 * @param {object} props
 * @param {object|null} [props.order=null]
 * @param {object|null} [props.receipt=null]
 * @param {() => void} [props.onBackToCatalog]
 */
export function OrderReceiptView({
  order = null,
  receipt = null,
  onBackToCatalog,
}) {
  const shippingSeconds = Number(receipt?.shippingSeconds || 15);
  const [countdownOffset, setCountdownOffset] = useState(0);
  const [showThankYouModal, setShowThankYouModal] = useState(false);

  // Avanza el contador cada segundo hasta llegar al tiempo de envío simulado
  useEffect(() => {
    if (!order && !receipt) {
      return undefined;
    }

    if (countdownOffset >= shippingSeconds) {
      return undefined;
    }

    const interval = setInterval(() => {
      setCountdownOffset((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [order, receipt, countdownOffset, shippingSeconds]);

  if (!order && !receipt) {
    return (
      <section className="cart-page">
        <div className="card cart-empty">
          <p>No hay ningún recibo reciente para mostrar.</p>
          <button type="button" className="btn cart-primary-btn" onClick={onBackToCatalog}>
            Volver al catálogo
          </button>
        </div>
      </section>
    );
  }

  const countdownSeconds = Math.max(0, shippingSeconds - countdownOffset);
  const total = Number(receipt?.total ?? order?.total ?? 0);
  const baseImponible = total / 1.21;
  const ivaAmount = total - baseImponible;
  const progressPercent =
    shippingSeconds > 0
      ? Math.min(100, Math.round(((shippingSeconds - countdownSeconds) / shippingSeconds) * 100))
      : 100;
  const isOrderLineCompleted = progressPercent >= 100;

  return (
    <section className="cart-page" aria-labelledby="receipt-heading">
      <div className="cart-receipt-wrapper" role="status">
        <div className="cart-receipt-hero">
          <span className="cart-confirmation__badge">
            Pedido #{order?.id || 'Confirmado'}
          </span>
          <h2 id="receipt-heading" className="cart-receipt-hero__title">
            {order?.customerName ||
              order?.user?.fullName ||
              receipt?.customerName ||
              'Cliente'}
            , tu pedido está en marcha
          </h2>
          <p className="cart-receipt-hero__subtitle">
            A continuación encontrarás el recibo de <strong>Shellcore Hardware</strong> enviado a{' '}
            {order?.customerEmail ||
              order?.user?.email ||
              receipt?.customerEmail ||
              'tu correo'}
          </p>
        </div>

        <div className="card cart-ticket">
          <div className="cart-confirmation__tracker-head">
            <span>Estado de despacho: {receipt?.shippingLabel || 'Envío Estándar'}:</span>
            <strong>
              {countdownSeconds > 0
                ? `${countdownSeconds}s restantes`
                : 'Listo para entrega'}
            </strong>
          </div>

          <div className="cart-confirmation__bar">
            <div
              className="cart-confirmation__bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {receipt?.items?.length > 0 && (
            <>
              <h3 className="cart-ticket__section-title">Productos</h3>
              <ul className="cart-ticket__list">
                {receipt.items.map((item) => (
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
                  <span>{formatEur(receipt.subtotal)}</span>
                </div>
                <div className="cart-ticket__row">
                  <span>Envío ({receipt.shippingLabel})</span>
                  <span>
                    {receipt.shippingFee === 0 ? 'Gratis' : formatEur(receipt.shippingFee)}
                  </span>
                </div>
                <p className="cart-ticket__tax-note">
                  Base imponible {formatEur(baseImponible)} más IVA (21%){' '}
                  {formatEur(ivaAmount)}
                </p>
              </div>

              <div className="cart-ticket__divider" aria-hidden="true" />

              <div className="cart-ticket__total-row">
                <span>Total</span>
                <strong>{formatEur(total)}</strong>
              </div>

              <p className="cart-ticket__payment-note">
                Pago simulado verificado · Garantía oficial Shellcore
              </p>
            </>
          )}

          {isOrderLineCompleted && (
            <button
              type="button"
              className="btn cart-primary-btn receipt-claim-btn"
              onClick={() => setShowThankYouModal(true)}
            >
              Obtener pedido
            </button>
          )}

          <button type="button" className="btn cart-primary-btn cart-ticket__cta" onClick={onBackToCatalog}>
            Volver al catálogo
          </button>
        </div>
      </div>

      {showThankYouModal && (
        <div
          className="receipt-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-thankyou-title"
          onClick={() => setShowThankYouModal(false)}
        >
          <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
            <span className="receipt-modal__badge">Shellcore Hardware</span>
            <h3 id="receipt-thankyou-title" className="receipt-modal__title">
              ¡Muchas gracias por darle atención mi proyecto!
            </h3>
            <p className="receipt-modal__text">
              De verdad, gradezco de corazón que hayas entrado y dedicado tu
              tiempo a revisar este proyecto. Lo desarrollé con mucha paciencia para que se sintiera
              lo más cercano posible a una tienda real de hardware y audio, jeje.
            </p>
            <p className="receipt-modal__signature">—Atte: Leonardo Delgado / LunayGModder15 en Github</p>
            <button
              type="button"
              className="btn cart-primary-btn receipt-modal__close"
              onClick={() => setShowThankYouModal(false)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default OrderReceiptView;