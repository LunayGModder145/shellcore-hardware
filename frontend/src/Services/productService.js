import { apiRequest } from './apiClient';

/**
 * Obtiene el listado paginado, filtrado y ordenado de productos.
 * @param {object} [filters]
 * @param {number} [filters.page=1]
 * @param {'relevance'|'price'|'name'} [filters.sortBy='relevance']
 * @param {'ASC'|'DESC'} [filters.order='DESC']
 * @param {string} [filters.q='']
 * @param {AbortSignal} [signal]
 * @returns {Promise<{
 *   data: Array<object>,
 *   pagination: {
 *     page: number,
 *     pageSize: number,
 *     totalItems: number,
 *     totalPages: number,
 *     hasPrevPage: boolean,
 *     hasNextPage: boolean
 *   },
 *   sort: { sortBy: string, order: string },
 *   query: string
 * }>}
 */
export async function getProducts({ page = 1, sortBy = 'relevance', order = 'DESC', q = '' } = {}, signal) {
  return apiRequest('/products', {
    params: { page, sortBy, order, q },
    signal,
  });
}

/**
 * Obtiene el detalle de un producto por su ID.
 * @param {number|string} id
 * @param {AbortSignal} [signal]
 * @returns {Promise<object>}
 */
export async function getProductById(id, signal) {
  const response = await apiRequest(`/products/${id}`, { signal });
  return response?.data ?? response;
}