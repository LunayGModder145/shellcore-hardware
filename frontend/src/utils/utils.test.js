import { describe, expect, test } from 'vitest';
import { formatEur } from './formatCurrency';
import { isValidCustomerName, isValidEmail } from './validators';

describe('Utilidades de Frontend - formatCurrency y validators', () => {
  test('formatEur formatea números en euros y devuelve 0,00 € si recibe valores inválidos', () => {
    // Normalizamos espacios finos/no separables de Intl para comparar fácil
    const normalize = (str) => str.replace(/\s/g, ' ');

    expect(normalize(formatEur(1499.9))).toBe('1499,90 €');
    expect(normalize(formatEur('250'))).toBe('250,00 €');
    expect(normalize(formatEur(null))).toBe('0,00 €');
    expect(normalize(formatEur('no-es-numero'))).toBe('0,00 €');
  });

  test('isValidCustomerName acepta nombres reales con tildes/guiones y rechaza símbolos o textos cortos', () => {
    expect(isValidCustomerName('Leonardo Delgado')).toBe(true);
    expect(isValidCustomerName("María-José O'Connor")).toBe(true);

    expect(isValidCustomerName('A')).toBe(false); // Muy corto (< 2)
    expect(isValidCustomerName('Leo123')).toBe(false); // Contiene números
    expect(isValidCustomerName('   ')).toBe(false); // Solo espacios
  });

  test('isValidEmail valida correos estándar y rechaza formatos rotos', () => {
    expect(isValidEmail('leo@ejemplo.com')).toBe(true);
    expect(isValidEmail('  usuario.dev@shellcore.es  ')).toBe(true);

    expect(isValidEmail('sin-arroba.com')).toBe(false);
    expect(isValidEmail('leo@dominio')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
});