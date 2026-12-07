const RAW_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

/**
 * Construye una URL completa hacia el backend con query params opcionales.
 * @param {string} endpoint - Ruta relativa (ej. '/products').
 * @param {Record<string, string|number|undefined|null>} [params]
 * @returns {string}
 */
function buildUrl(endpoint, params = {}) {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = new URL(`${API_BASE_URL}${normalizedEndpoint}`);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      url.searchParams.set(key, String(value).trim());
    }
  });

  return url.toString();
}

/**
 * Realiza una petición HTTP a la API y devuelve el JSON parseado.
 * @param {string} endpoint
 * @param {object} [options]
 * @param {string} [options.method='GET']
 * @param {object} [options.body]
 * @param {Record<string, string|number|undefined|null>} [options.params]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<any>}
 */
export async function apiRequest(endpoint, { method = 'GET', body, params, signal } = {}) {
  const url = buildUrl(endpoint, params);

  const fetchOptions = {
    method,
    headers: {
      Accept: 'application/json',
    },
    signal,
  };

  if (body !== undefined) {
    fetchOptions.headers['Content-Type'] = 'application/json';
    fetchOptions.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(url, fetchOptions);
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err;
    }
    throw new Error('No se pudo conectar con el servidor. Comprueba que el backend esté encendido.', {
      cause: err,
    });
  }

  let payload = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    payload = await response.json();
  }

  if (!response.ok) {
    const message =
      payload?.error ||
      payload?.message ||
      `Error en la petición (${response.status} ${response.statusText})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return payload;
}