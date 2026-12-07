import { apiRequest } from './apiClient';

/**
 * Envía un pedido nuevo al backend.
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
 * Trae la lista de pedidos guardados.
 * @param {AbortSignal} [signal]
 * @returns {Promise<Array<object>>}
 */
export async function getOrders(signal) {
  const response = await apiRequest('/orders', { signal });
  return Array.isArray(response?.data) ? response.data : [];
}