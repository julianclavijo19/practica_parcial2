/**
 * ARCHIVO DE EXPORTACIÓN DE UTILIDADES (index.js)
 * 
 * Este archivo centraliza todas las exportaciones de las utilidades
 * para facilitar las importaciones en otros archivos.
 * 
 * UTILIDADES EXPORTADAS:
 * - Formateadores: formatCurrency, formatDate, formatNumber, etc. (desde ./formatters)
 * - Validadores: isValidEmail, isValidPhone, isValidUrl, etc. (desde ./validators)
 * - Helpers: generateId, debounce, sleep, getGreeting, etc. (desde ./helpers)
 * 
 * USO:
 * ```javascript
 * import { formatCurrency, isValidEmail, getGreeting } from '@/utils';
 * ```
 */

/**
 * Exportar todas las utilidades
 */
export * from './formatters';
export * from './validators';
export * from './helpers';

