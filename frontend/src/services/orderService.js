import { apiRequest } from './apiClient';

/**
 * Crea un pedido en el backend.
 * @param {{
 *   customerName: string,
 *   customerEmail: string,
 *   items: Array<{ productId: number, quantity: number }>
 * }} orderPayload
 * @param {AbortSignal} [signal]
 * @returns {Promise<object>}
 */
export async function createOrder(orderPayload, signal) {
  const response = await apiRequest('/orders', {
    method: 'POST',
    body: orderPayload,
    signal,
  });
  return response?.data ?? response;
}

/**
 * Lista los pedidos registrados.
 * @param {AbortSignal} [signal]
 * @returns {Promise<Array<object>>}
 */
export async function getOrders(signal) {
  const response = await apiRequest('/orders', { signal });
  return Array.isArray(response?.data) ? response.data : [];
}