const CUSTOMER_NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,80}$/;
const CUSTOMER_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Valida si un nombre de cliente tiene un formato legible y sin caracteres inválidos.
 * @param {string} name
 * @returns {boolean}
 */
export function isValidCustomerName(name) {
  return CUSTOMER_NAME_REGEX.test(String(name || '').trim());
}

/**
 * Valida el formato estándar de un correo electrónico.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return CUSTOMER_EMAIL_REGEX.test(String(email || '').trim());
}