/**
 * ARCHIVO DE EXPORTACIÓN DE SERVICIOS DE API (index.js)
 * 
 * Este archivo centraliza todas las exportaciones de los servicios de API
 * para facilitar las importaciones en otros archivos.
 * 
 * SERVICIOS EXPORTADOS:
 * - productService: Servicio de productos
 * - categoryService: Servicio de categorías
 * - clientService: Servicio de clientes
 * 
 * USO:
 * ```javascript
 * import { productService, categoryService, clientService } from '@/services/api';
 * ```
 */

/**
 * Exportar todos los servicios de API
 */
export { default as productService } from './productService';
export { default as categoryService } from './categoryService';
export { default as clientService } from './clientService';

