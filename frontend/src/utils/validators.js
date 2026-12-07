const CUSTOMER_NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,80}$/;
const CUSTOMER_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Comprueba que el nombre tenga entre 2 y 80 caracteres válidos (letras, espacios, guiones o apóstrofos).
 * @param {string} name
 * @returns {boolean}
 */
export function isValidCustomerName(name) {
  return CUSTOMER_NAME_REGEX.test(String(name || '').trim());
}

/**
 * Comprueba si el correo tiene un formato básico válido.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return CUSTOMER_EMAIL_REGEX.test(String(email || '').trim());
}