/**
 * ARCHIVO DE CONSTANTES (constants.js)
 * 
 * Este archivo contiene todas las constantes utilizadas en la aplicación.
 * Centraliza valores que se usan en múltiples lugares para facilitar su mantenimiento.
 * 
 * CONSTANTES DISPONIBLES:
 * - GAMING_CATEGORIES: Lista de categorías gaming permitidas
 * - CATEGORY_NAMES: Mapeo de nombres de categorías
 * - CATEGORY_INFO: Información detallada de categorías (nombre, descripción, icono, clase)
 * - USER_ROLES: Roles de usuario disponibles
 * - ROUTES: Rutas de la aplicación
 * - PAGINATION: Configuración de paginación
 * - CURRENCY: Configuración de moneda
 */

/**
 * CATEGORÍAS GAMING/TECH PERMITIDAS
 * 
 * Lista de categorías que se muestran en la aplicación.
 * Solo se muestran productos de estas categorías.
 * 
 * @type {Array<string>}
 */
export const GAMING_CATEGORIES = [
  'laptops',           // Portátiles
  'smartphones',       // Teléfonos inteligentes
  'tablets',           // Tablets
  'mobile-accessories' // Accesorios móviles
];

/**
 * MAPEO DE NOMBRES DE CATEGORÍAS
 * 
 * Mapea el slug de la categoría (como viene de la API) con su nombre legible en español.
 * 
 * @type {Object<string, string>}
 */
export const CATEGORY_NAMES = {
  'laptops': 'Laptops',
  'smartphones': 'Smartphones',
  'tablets': 'Tablets',
  'mobile-accessories': 'Accesorios'
};

/**
 * INFORMACIÓN DE CATEGORÍAS PARA UI
 * 
 * Objeto que contiene información detallada de cada categoría:
 * - name: Nombre legible de la categoría
 * - description: Descripción de la categoría
 * - icon: Clase de icono de Bootstrap Icons
 * - class: Clase CSS personalizada para la categoría
 * 
 * @type {Object<string, Object>}
 */
export const CATEGORY_INFO = {
  'laptops': {
    name: 'Laptops',
    description: 'Portátiles de alta performance',
    icon: 'bi bi-laptop',
    class: 'cat-laptops'
  },
  'smartphones': {
    name: 'Smartphones',
    description: 'Teléfonos inteligentes de última generación',
    icon: 'bi bi-phone',
    class: 'cat-phones'
  },
  'tablets': {
    name: 'Tablets',
    description: 'Tablets para trabajo y entretenimiento',
    icon: 'bi bi-tablet',
    class: 'cat-tablets'
  },
  'mobile-accessories': {
    name: 'Accesorios',
    description: 'Periféricos y accesorios móviles',
    icon: 'bi bi-controller',
    class: 'cat-accessories'
  }
};

/**
 * ROLES DE USUARIO
 * 
 * Define los roles disponibles en la aplicación.
 * Se usan para controlar el acceso a diferentes funcionalidades.
 * 
 * ROLES:
 * - ADMIN: Administrador (acceso completo)
 * - VENDEDOR: Vendedor (acceso limitado)
 * - USUARIO: Usuario (acceso básico)
 * 
 * @type {Object<string, string>}
 */
export const USER_ROLES = {
  ADMIN: 'admin',      // Administrador
  VENDEDOR: 'vendedor', // Vendedor
  USUARIO: 'usuario'    // Usuario
};

/**
 * RUTAS DE LA APLICACIÓN
 * 
 * Define las rutas principales de la aplicación.
 * Se usan para navegación programática y referencias.
 * 
 * @type {Object<string, string>}
 */
export const ROUTES = {
  LOGIN: '/login',                        // Página de login
  DASHBOARD: '/dashboard',                // Dashboard principal
  HOME: '/dashboard/home',                // Página de inicio (dentro del dashboard)
  PRODUCTS: '/dashboard/productos',       // Página de productos
  CATEGORIES: '/dashboard/categorias',    // Página de categorías
  CLIENTS: '/dashboard/clientes',         // Página de clientes
  STATISTICS: '/dashboard/estadisticas'   // Página de estadísticas
};

/**
 * CONFIGURACIÓN DE PAGINACIÓN
 * 
 * Define los valores por defecto para la paginación de resultados.
 * 
 * @type {Object}
 * @property {number} DEFAULT_LIMIT - Límite por defecto de resultados (10)
 * @property {number} MAX_LIMIT - Límite máximo de resultados (100)
 */
export const PAGINATION = {
  DEFAULT_LIMIT: 10,   // Límite por defecto
  MAX_LIMIT: 100       // Límite máximo
};

/**
 * CONFIGURACIÓN DE MONEDA
 * 
 * Define la configuración de moneda para formateo de precios.
 * 
 * @type {Object}
 * @property {string} CODE - Código de moneda (USD)
 * @property {string} LOCALE - Locale para formateo (es-ES)
 */
export const CURRENCY = {
  CODE: 'USD',      // Código de moneda (Dólares estadounidenses)
  LOCALE: 'es-ES'   // Locale para formateo (Español de España)
};

