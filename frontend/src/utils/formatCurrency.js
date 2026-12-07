/**
 * Formatea un valor numérico como moneda en euros (`es-ES`).
 * @param {number|string|null|undefined} amount
 * @returns {string}
 */
export function formatEur(amount) {
  const numericAmount = Number(amount);
  const safeAmount = Number.isFinite(numericAmount) ? numericAmount : 0;

  return safeAmount.toLocaleString('es-ES', {
    style: 'currency',
    currency: 'EUR',
  });
}