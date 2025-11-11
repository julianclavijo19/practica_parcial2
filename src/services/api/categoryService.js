/**
 * SERVICIO DE CATEGORÍAS (CategoryService)
 * 
 * Este servicio maneja todas las operaciones relacionadas con categorías de productos.
 * Se comunica con la API externa DummyJSON para obtener categorías y las filtra
 * para mostrar solo las categorías gaming/tecnología.
 * 
 * PATRÓN: Singleton - Se exporta una única instancia del servicio
 * 
 * FUNCIONALIDADES:
 * - Obtener todas las categorías disponibles
 * - Filtrar categorías gaming/tech
 * - Obtener información de una categoría
 * - Mapear categorías con su información para UI
 * - Obtener nombre legible de categoría
 */

import apiClient from '../../config/api';
import { GAMING_CATEGORIES, CATEGORY_INFO } from '../../config/constants';

/**
 * CLASE CategoryService
 * 
 * Clase que maneja toda la lógica relacionada con categorías.
 * Implementa métodos para obtener y procesar categorías de la API externa.
 */
class CategoryService {
  /**
   * MÉTODO: getCategories
   * 
   * Obtiene todas las categorías disponibles de la API externa,
   * filtrando solo las categorías gaming/tech definidas en GAMING_CATEGORIES.
   * 
   * FLUJO:
   * 1. Hace petición GET a la API externa para obtener todas las categorías
   * 2. Procesa la respuesta (puede ser un array o un objeto con propiedad categories)
   * 3. Filtra solo las categorías que están en GAMING_CATEGORIES
   * 4. Si no se encuentran categorías, retorna las categorías por defecto
   * 5. Si hay error, retorna las categorías por defecto como fallback
   * 
   * @returns {Promise<Array<string>>} Promise que se resuelve con un array de slugs de categorías
   */
  async getCategories() {
    try {
      // Hacer petición GET a la API externa
      // Endpoint: GET /products/categories
      const response = await apiClient.get('/products/categories');
      let allCategories = [];
      
      /**
       * PROCESAR RESPUESTA DE LA API
       * 
       * La API puede devolver las categorías en diferentes formatos:
       * - Array directo: response.data es un array
       * - Objeto con propiedad categories: response.data.categories es un array
       * - Otro formato: Se usa GAMING_CATEGORIES como fallback
       */
      if (Array.isArray(response.data)) {
        allCategories = response.data;
      } else if (response.data && Array.isArray(response.data.categories)) {
        allCategories = response.data.categories;
      } else {
        console.warn('La API no devolvió un array de categorías, usando categorías por defecto');
        return GAMING_CATEGORIES;
      }
      
      /**
       * FILTRAR CATEGORÍAS GAMING/TECH
       * 
       * Solo se incluyen categorías que están en GAMING_CATEGORIES
       * y que existen en la respuesta de la API.
       */
      const filtered = GAMING_CATEGORIES.filter(cat => allCategories.includes(cat));
      
      /**
       * RETORNAR CATEGORÍAS FILTRADAS O POR DEFECTO
       * 
       * Si se encontraron categorías después del filtro, se retornan.
       * Si no, se retornan las categorías por defecto.
       */
      return filtered.length > 0 ? filtered : GAMING_CATEGORIES;
    } catch (error) {
      /**
       * MANEJO DE ERRORES
       * 
       * Si hay un error al obtener categorías desde la API,
       * se retornan las categorías por defecto como fallback.
       */
      console.error('Error al obtener categorías desde API, usando categorías por defecto:', error);
      return GAMING_CATEGORIES;
    }
  }

  /**
   * MÉTODO: getCategoryInfo
   * 
   * Obtiene la información detallada de una categoría (nombre, descripción, icono, clase).
   * 
   * @param {string} categorySlug - Slug de la categoría (ej: 'laptops', 'smartphones')
   * @returns {Object|null} Objeto con la información de la categoría o null si no existe
   */
  getCategoryInfo(categorySlug) {
    return CATEGORY_INFO[categorySlug] || null;
  }

  /**
   * MÉTODO: mapCategories
   * 
   * Mapea un array de slugs de categorías con su información detallada para la UI.
   * Solo incluye categorías que tienen información en CATEGORY_INFO.
   * 
   * FLUJO:
   * 1. Filtra solo las categorías que tienen información en CATEGORY_INFO
   * 2. Mapea cada categoría agregando su información (nombre, descripción, icono, clase)
   * 3. Retorna un array de objetos con la información completa de cada categoría
   * 
   * @param {Array<string>} categories - Array de slugs de categorías
   * @returns {Array<Object>} Array de objetos con información de categorías
   */
  mapCategories(categories) {
    return categories
      .filter(slug => CATEGORY_INFO[slug])  // Filtrar solo categorías con información
      .map(slug => ({                        // Mapear agregando información
        slug,
        ...CATEGORY_INFO[slug]               // Spread de la información de la categoría
      }));
  }

  /**
   * MÉTODO: getCategoryName
   * 
   * Obtiene el nombre legible de una categoría.
   * Si la categoría tiene información en CATEGORY_INFO, retorna el nombre.
   * Si no, retorna el slug de la categoría.
   * 
   * @param {string} category - Slug de la categoría
   * @returns {string} Nombre legible de la categoría o el slug si no hay información
   */
  getCategoryName(category) {
    return CATEGORY_INFO[category]?.name || category;
  }
}

/**
 * EXPORTAR INSTANCIA ÚNICA (SINGLETON)
 * 
 * Se exporta una única instancia del servicio para ser usada en toda la aplicación.
 * Esto asegura que todas las partes de la aplicación usen la misma instancia.
 */
export default new CategoryService();

