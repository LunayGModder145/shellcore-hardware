/**
 * Convierte un importe a texto formateado en euros (es-ES), cayendo a 0 € si no es un número válido.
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