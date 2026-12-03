import { apiRequest } from './apiClient';

/**
 * Obtiene todos los fabricantes disponibles.
 * @param {AbortSignal} [signal]
 * @returns {Promise<Array<object>>}
 */
export async function getManufacturers(signal) {
  const response = await apiRequest('/manufacturers', { signal });
  return Array.isArray(response?.data) ? response.data : [];
}

/**
 * Obtiene un fabricante por su ID.
 * @param {number|string} id
 * @param {AbortSignal} [signal]
 * @returns {Promise<object>}
 */
export async function getManufacturerById(id, signal) {
  const response = await apiRequest(`/manufacturers/${id}`, { signal });
  return response?.data ?? response;
}