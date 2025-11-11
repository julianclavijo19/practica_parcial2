/**
 * ARCHIVO DE VALIDADORES (validators.js)
 * 
 * Este archivo contiene funciones para validar diferentes tipos de datos.
 * Estas funciones se usan para validar formularios y datos de entrada.
 * 
 * FUNCIONES DISPONIBLES:
 * - isValidEmail(): Validar formato de email
 * - isValidPhone(): Validar formato de teléfono
 * - isValidUrl(): Validar formato de URL
 * - isNotEmpty(): Validar que un campo no esté vacío
 * - isValidNumber(): Validar que un valor sea un número
 * - isInRange(): Validar que un valor esté en un rango
 */

/**
 * FUNCIÓN: isValidEmail
 * 
 * Valida si un string tiene el formato de un email válido.
 * Usa una expresión regular para verificar el formato.
 * 
 * FORMATO VÁLIDO:
 * - Debe tener al menos un carácter antes del @
 * - Debe tener un @
 * - Debe tener al menos un carácter después del @
 * - Debe tener un punto (.)
 * - Debe tener al menos un carácter después del punto
 * 
 * @param {string} email - Email a validar
 * @returns {boolean} true si el email es válido, false en caso contrario
 * 
 * @example
 * isValidEmail('usuario@example.com');  // true
 * isValidEmail('usuario@example');      // false
 * isValidEmail('usuario.example.com');  // false
 */
export function isValidEmail(email) {
  // Expresión regular para validar email
  // ^[^\s@]+: Al menos un carácter que no sea espacio ni @
  // @: Signo @
  // [^\s@]+: Al menos un carácter que no sea espacio ni @
  // \.: Punto literal
  // [^\s@]+$: Al menos un carácter que no sea espacio ni @ hasta el final
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * FUNCIÓN: isValidPhone
 * 
 * Valida si un string tiene el formato de un teléfono válido.
 * Permite números, espacios, +, -, ( y ).
 * Debe tener al menos 10 dígitos.
 * 
 * @param {string} phone - Teléfono a validar
 * @returns {boolean} true si el teléfono es válido, false en caso contrario
 * 
 * @example
 * isValidPhone('+1 234 567 8900');  // true
 * isValidPhone('1234567890');       // true
 * isValidPhone('123');              // false (menos de 10 dígitos)
 */
export function isValidPhone(phone) {
  // Expresión regular para validar teléfono
  // Permite: dígitos, espacios, +, -, ( y )
  const phoneRegex = /^[\d\s\+\-\(\)]+$/;
  // Verificar formato y que tenga al menos 10 dígitos
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

/**
 * FUNCIÓN: isValidUrl
 * 
 * Valida si un string es una URL válida.
 * Usa el constructor URL de JavaScript para validar.
 * 
 * @param {string} url - URL a validar
 * @returns {boolean} true si la URL es válida, false en caso contrario
 * 
 * @example
 * isValidUrl('https://example.com');  // true
 * isValidUrl('http://example.com');   // true
 * isValidUrl('not-a-url');            // false
 */
export function isValidUrl(url) {
  try {
    // Intentar crear un objeto URL
    // Si es válida, no lanzará error
    new URL(url);
    return true;
  } catch {
    // Si lanza error, la URL no es válida
    return false;
  }
}

/**
 * FUNCIÓN: isNotEmpty
 * 
 * Valida que un valor no esté vacío.
 * Considera vacío: null, undefined, string vacío, string con solo espacios.
 * 
 * @param {string|number|any} value - Valor a validar
 * @returns {boolean} true si el valor no está vacío, false en caso contrario
 * 
 * @example
 * isNotEmpty('texto');     // true
 * isNotEmpty('   ');       // false (solo espacios)
 * isNotEmpty('');          // false
 * isNotEmpty(null);        // false
 * isNotEmpty(undefined);   // false
 */
export function isNotEmpty(value) {
  // Verificar que no sea null, undefined, y que al hacer trim no esté vacío
  return value !== null && value !== undefined && value.toString().trim() !== '';
}

/**
 * FUNCIÓN: isValidNumber
 * 
 * Valida que un valor sea un número válido.
 * Acepta números y strings que representan números.
 * 
 * @param {string|number} value - Valor a validar
 * @returns {boolean} true si es un número válido, false en caso contrario
 * 
 * @example
 * isValidNumber(123);        // true
 * isValidNumber('123');      // true
 * isValidNumber('123.45');   // true
 * isValidNumber('abc');      // false
 * isValidNumber(NaN);        // false
 */
export function isValidNumber(value) {
  // Verificar que no sea NaN y que se pueda parsear como número
  return !isNaN(value) && !isNaN(parseFloat(value));
}

/**
 * FUNCIÓN: isInRange
 * 
 * Valida que un valor numérico esté dentro de un rango específico (inclusive).
 * 
 * @param {number|string} value - Valor a validar
 * @param {number} min - Valor mínimo del rango (inclusive)
 * @param {number} max - Valor máximo del rango (inclusive)
 * @returns {boolean} true si está en el rango, false en caso contrario
 * 
 * @example
 * isInRange(5, 1, 10);   // true
 * isInRange(15, 1, 10);  // false
 * isInRange(1, 1, 10);   // true (incluye mínimo)
 * isInRange(10, 1, 10);  // true (incluye máximo)
 */
export function isInRange(value, min, max) {
  // Convertir a número y verificar que esté en el rango
  const numValue = parseFloat(value);
  return numValue >= min && numValue <= max;
}

