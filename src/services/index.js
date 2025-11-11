/**
 * ARCHIVO DE EXPORTACIÓN DE SERVICIOS (index.js)
 * 
 * Este archivo centraliza todas las exportaciones de los servicios
 * para facilitar las importaciones en otros archivos.
 * 
 * SERVICIOS EXPORTADOS:
 * - authService: Servicio de autenticación
 * - productService: Servicio de productos (desde ./api)
 * - categoryService: Servicio de categorías (desde ./api)
 * - clientService: Servicio de clientes (desde ./api)
 * 
 * USO:
 * ```javascript
 * import { authService, productService } from '@/services';
 * ```
 */

/**
 * Exportar todos los servicios
 */
export { default as authService } from './authService';
export * from './api';

