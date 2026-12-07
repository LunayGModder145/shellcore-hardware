import { useCallback, useMemo, useState } from 'react';
import { createOrder } from '../services/orderService';

/**
 * Gestiona artículos del carrito, totales y envío del pedido al backend.
 */
export function useCart() {
  const [items, setItems] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);

  /** Suma un producto o incrementa su cantidad si ya está en el carrito. */
  const addItem = useCallback((product, quantity = 1) => {
    if (!product?.id || quantity < 1) return;

    setSubmitError(null);
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  /** Cambia la cantidad de un producto o lo elimina si llega a 0 o menos. */
  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, quantity } : entry
      )
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((acc, entry) => acc + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (acc, entry) => acc + Number(entry.product.price || 0) * entry.quantity,
        0
      ),
    [items]
  );

  /** Envía el pedido actual a la API y limpia el carrito si todo sale bien. */
  const submitOrder = useCallback(
    async ({ customerName, customerEmail, userId = 1 }) => {
      if (items.length === 0) {
        setSubmitError('El carrito está vacío.');
        return null;
      }

      setSubmitting(true);
      setSubmitError(null);

      try {
        const orderPayload = {
          userId,
          customerName,
          customerEmail,
          items: items.map((entry) => ({
            productId: entry.product.id,
            quantity: entry.quantity,
          })),
        };

        const created = await createOrder(orderPayload);
        setLastOrder(created);
        setItems([]);
        return created;
      } catch (err) {
        setSubmitError(err?.message || 'No se pudo procesar el pedido');
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    [items]
  );

  return {
    items,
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
  };
}