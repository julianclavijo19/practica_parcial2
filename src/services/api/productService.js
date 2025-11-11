/**
 * SERVICIO DE PRODUCTOS (ProductService)
 * 
 * Este servicio maneja todas las operaciones CRUD relacionadas con productos.
 * Se comunica con la API externa DummyJSON para obtener, crear, actualizar y eliminar productos.
 * 
 * PATRÓN: Singleton - Se exporta una única instancia del servicio
 * 
 * FUNCIONALIDADES:
 * - Obtener todos los productos
 * - Obtener producto por ID
 * - Obtener productos por categoría
 * - Buscar productos
 * - Crear nuevos productos
 * - Actualizar productos existentes
 * - Eliminar productos
 * 
 * FILTRADO:
 * Solo se muestran productos de categorías gaming/tecnología:
 * - laptops
 * - smartphones
 * - tablets
 * - mobile-accessories
 */

import apiClient from '../../config/api';
import { GAMING_CATEGORIES, CATEGORY_NAMES } from '../../config/constants';

/**
 * CLASE ProductService
 * 
 * Clase que maneja toda la lógica relacionada con productos.
 * Implementa métodos para operaciones CRUD mediante peticiones HTTP a la API externa.
 */
class ProductService {
  /**
   * MÉTODO: getAllProducts
   * 
   * Obtiene todos los productos de la API externa, filtrando solo los de categorías gaming.
   * 
   * FLUJO:
   * 1. Hace petición GET a la API externa (DummyJSON)
   * 2. Obtiene la lista de productos de la respuesta
   * 3. Filtra solo los productos que pertenecen a categorías gaming
   * 4. Retorna la lista filtrada de productos
   * 
   * @param {number} limit - Límite máximo de productos a retornar (por defecto 100)
   * @returns {Promise<Array>} Promise que se resuelve con un array de productos filtrados
   * @throws {Error} Si ocurre un error al hacer la petición a la API
   */
  async getAllProducts(limit = 100) {
    try {
      // Hacer petición GET a la API externa
      // Endpoint: GET /products?limit={limit}
      const response = await apiClient.get(`/products?limit=${limit}`);
      const allProducts = response.data.products;
      
      /**
       * FILTRAR PRODUCTOS POR CATEGORÍA
       * 
       * Solo se incluyen productos que pertenecen a categorías gaming/tecnología.
       * Las categorías permitidas están definidas en GAMING_CATEGORIES.
       */
      const techProducts = allProducts.filter(product => 
        GAMING_CATEGORIES.includes(product.category)
      );
      
      return techProducts;
    } catch (error) {
      console.error('Error al obtener productos:', error);
      throw error;
    }
  }

  /**
   * MÉTODO: getProductById
   * 
   * Obtiene un producto específico por su ID.
   * 
   * FLUJO:
   * 1. Hace petición GET a la API externa con el ID del producto
   * 2. Retorna los datos del producto
   * 
   * @param {number} id - ID único del producto
   * @returns {Promise<Object>} Promise que se resuelve con los datos del producto
   * @throws {Error} Si ocurre un error al hacer la petición o el producto no existe
   */
  async getProductById(id) {
    try {
      // Hacer petición GET a la API externa
      // Endpoint: GET /products/{id}
      const response = await apiClient.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al obtener producto ${id}:`, error);
      throw error;
    }
  }

  /**
   * MÉTODO: getProductsByCategory
   * 
   * Obtiene todos los productos de una categoría específica.
   * 
   * FLUJO:
   * 1. Hace petición GET a la API externa con la categoría
   * 2. Retorna la lista de productos de esa categoría
   * 
   * @param {string} category - Nombre de la categoría (ej: 'laptops', 'smartphones')
   * @returns {Promise<Array>} Promise que se resuelve con un array de productos de la categoría
   * @throws {Error} Si ocurre un error al hacer la petición
   */
  async getProductsByCategory(category) {
    try {
      // Hacer petición GET a la API externa
      // Endpoint: GET /products/category/{category}
      const response = await apiClient.get(`/products/category/${category}`);
      return response.data.products;
    } catch (error) {
      console.error(`Error al obtener productos de categoría ${category}:`, error);
      throw error;
    }
  }

  /**
   * MÉTODO: getLimitedProducts
   * 
   * Obtiene un número limitado de productos.
   * Es un wrapper del método getAllProducts que permite especificar un límite.
   * 
   * @param {number} limit - Número máximo de productos a retornar (por defecto 10)
   * @returns {Promise<Array>} Promise que se resuelve con un array limitado de productos
   */
  async getLimitedProducts(limit = 10) {
    return this.getAllProducts(limit);
  }

  /**
   * MÉTODO: searchProducts
   * 
   * Busca productos que coincidan con un término de búsqueda.
   * 
   * FLUJO:
   * 1. Hace petición GET a la API externa con el término de búsqueda
   * 2. Obtiene los productos que coinciden con la búsqueda
   * 3. Filtra solo los productos de categorías gaming
   * 4. Retorna la lista filtrada de productos
   * 
   * @param {string} query - Término de búsqueda (ej: 'laptop', 'iphone')
   * @returns {Promise<Array>} Promise que se resuelve con un array de productos que coinciden con la búsqueda
   * @throws {Error} Si ocurre un error al hacer la petición
   */
  async searchProducts(query) {
    try {
      // Hacer petición GET a la API externa
      // Endpoint: GET /products/search?q={query}
      const response = await apiClient.get(`/products/search?q=${query}`);
      const allProducts = response.data.products;
      
      /**
       * FILTRAR PRODUCTOS POR CATEGORÍA
       * 
       * Solo se incluyen productos que pertenecen a categorías gaming/tecnología.
       */
      const techProducts = allProducts.filter(product => 
        GAMING_CATEGORIES.includes(product.category)
      );
      
      return techProducts;
    } catch (error) {
      console.error('Error al buscar productos:', error);
      throw error;
    }
  }

  /**
   * MÉTODO: createProduct
   * 
   * Crea un nuevo producto en la API externa.
   * 
   * NOTA IMPORTANTE: DummyJSON API simula la creación pero NO persiste los datos.
   * Los datos se pierden al recargar la página. Esto es normal para una API de prueba.
   * 
   * FLUJO:
   * 1. Hace petición POST a la API externa con los datos del producto
   * 2. Retorna el producto creado (con ID generado)
   * 
   * @param {Object} product - Datos del producto a crear
   * @param {string} product.title - Título del producto
   * @param {string} product.description - Descripción del producto
   * @param {number} product.price - Precio del producto
   * @param {string} product.category - Categoría del producto
   * @param {number} [product.stock] - Stock disponible (opcional)
   * @returns {Promise<Object>} Promise que se resuelve con el producto creado
   * @throws {Error} Si ocurre un error al crear el producto
   */
  async createProduct(product) {
    try {
      // Hacer petición POST a la API externa
      // Endpoint: POST /products/add
      const response = await apiClient.post('/products/add', product);
      return response.data;
    } catch (error) {
      console.error('Error al crear producto:', error);
      throw error;
    }
  }

  /**
   * MÉTODO: updateProduct
   * 
   * Actualiza un producto existente en la API externa.
   * 
   * NOTA IMPORTANTE: DummyJSON API simula la actualización pero NO persiste los datos.
   * Los cambios se pierden al recargar la página. Esto es normal para una API de prueba.
   * 
   * FLUJO:
   * 1. Hace petición PUT a la API externa con el ID y los datos actualizados
   * 2. Retorna el producto actualizado
   * 
   * @param {number} id - ID del producto a actualizar
   * @param {Object} product - Datos actualizados del producto
   * @returns {Promise<Object>} Promise que se resuelve con el producto actualizado
   * @throws {Error} Si ocurre un error al actualizar el producto
   */
  async updateProduct(id, product) {
    try {
      // Hacer petición PUT a la API externa
      // Endpoint: PUT /products/{id}
      const response = await apiClient.put(`/products/${id}`, product);
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar producto ${id}:`, error);
      throw error;
    }
  }

  /**
   * MÉTODO: deleteProduct
   * 
   * Elimina un producto de la API externa.
   * 
   * NOTA IMPORTANTE: DummyJSON API simula la eliminación pero NO persiste los cambios.
   * El producto vuelve a aparecer al recargar la página. Esto es normal para una API de prueba.
   * 
   * FLUJO:
   * 1. Hace petición DELETE a la API externa con el ID del producto
   * 2. Retorna el producto eliminado (confirmación)
   * 
   * @param {number} id - ID del producto a eliminar
   * @returns {Promise<Object>} Promise que se resuelve con el producto eliminado
   * @throws {Error} Si ocurre un error al eliminar el producto
   */
  async deleteProduct(id) {
    try {
      // Hacer petición DELETE a la API externa
      // Endpoint: DELETE /products/{id}
      const response = await apiClient.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al eliminar producto ${id}:`, error);
      throw error;
    }
  }
}

/**
 * EXPORTAR INSTANCIA ÚNICA (SINGLETON)
 * 
 * Se exporta una única instancia del servicio para ser usada en toda la aplicación.
 * Esto asegura que todas las partes de la aplicación usen la misma instancia.
 */
export default new ProductService();

