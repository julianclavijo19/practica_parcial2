/**
 * COMPOSABLE: useProducts
 * 
 * Este composable proporciona funcionalidades para gestionar productos.
 * Utiliza la Composition API de Vue 3 para gestionar el estado de productos.
 * 
 * PATRÓN: Composable (Composition API)
 * 
 * FUNCIONALIDADES:
 * - Estado reactivo de productos
 * - Estado reactivo de categorías
 * - Estado de carga (loading)
 * - Manejo de errores
 * - Búsqueda de productos
 * - Filtrado por categoría
 * - Operaciones CRUD (Create, Read, Update, Delete)
 * 
 * USO:
 * ```javascript
 * const { products, filteredProducts, loadProducts, createProduct } = useProducts();
 * ```
 */

import { ref, computed } from 'vue';
import { productService } from '../services/api';
import { categoryService } from '../services/api';

/**
 * FUNCIÓN: useProducts
 * 
 * Composable que encapsula la lógica de gestión de productos.
 * Proporciona estado reactivo y métodos para operaciones CRUD.
 * 
 * @returns {Object} Objeto con estado reactivo y métodos de gestión de productos
 */
export function useProducts() {
  /**
   * ESTADO REACTIVO
   * 
   * Se usa ref() para crear referencias reactivas que Vue puede rastrear.
   * Cuando estos valores cambian, Vue actualiza automáticamente los componentes.
   */
  
  // Lista de productos
  const products = ref([]);
  
  // Lista de categorías
  const categories = ref([]);
  
  // Estado de carga (true mientras se cargan datos)
  const loading = ref(false);
  
  // Mensaje de error (null si no hay error)
  const error = ref(null);
  
  // Término de búsqueda
  const searchQuery = ref('');
  
  // Categoría seleccionada para filtrar
  const selectedCategory = ref('');

  /**
   * COMPUTED: filteredProducts
   * 
   * Propiedad computada que filtra los productos según:
   * 1. Categoría seleccionada
   * 2. Término de búsqueda
   * 
   * Se recalcula automáticamente cuando products, selectedCategory o searchQuery cambian.
   * 
   * @returns {Array} Array de productos filtrados
   */
  const filteredProducts = computed(() => {
    let filtered = products.value;

    /**
     * FILTRAR POR CATEGORÍA
     * 
     * Si hay una categoría seleccionada, filtrar solo productos de esa categoría.
     */
    if (selectedCategory.value) {
      filtered = filtered.filter(p => p.category === selectedCategory.value);
    }

    /**
     * FILTRAR POR BÚSQUEDA
     * 
     * Si hay un término de búsqueda, filtrar productos que coincidan en:
     * - Título
     * - Descripción
     * - Marca (brand)
     * 
     * La búsqueda es case-insensitive (no distingue mayúsculas/minúsculas).
     */
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query)
      );
    }

    return filtered;
  });

  /**
   * MÉTODO: loadProducts
   * 
   * Carga todos los productos desde la API.
   * 
   * FLUJO:
   * 1. Establece loading en true
   * 2. Limpia errores anteriores
   * 3. Llama al servicio para obtener productos
   * 4. Actualiza el estado de productos
   * 5. Maneja errores si ocurren
   * 6. Establece loading en false
   * 
   * @param {number} limit - Límite de productos a cargar (por defecto 100)
   */
  const loadProducts = async (limit = 100) => {
    loading.value = true;
    error.value = null;
    
    try {
      // Obtener productos desde el servicio
      products.value = await productService.getAllProducts(limit);
    } catch (err) {
      // Si ocurre un error, guardar el mensaje
      error.value = err.message || 'Error al cargar productos';
      console.error('Error al cargar productos:', err);
    } finally {
      // Siempre establecer loading en false
      loading.value = false;
    }
  };

  /**
   * MÉTODO: loadCategories
   * 
   * Carga todas las categorías desde la API.
   * 
   * FLUJO:
   * 1. Llama al servicio para obtener categorías
   * 2. Mapea las categorías con su información
   * 3. Actualiza el estado de categorías
   * 4. Maneja errores si ocurren
   */
  const loadCategories = async () => {
    try {
      // Obtener slugs de categorías desde el servicio
      const categorySlugs = await categoryService.getCategories();
      // Mapear categorías con su información (nombre, icono, etc.)
      categories.value = categoryService.mapCategories(categorySlugs);
    } catch (err) {
      // Si ocurre un error, guardar el mensaje
      error.value = err.message || 'Error al cargar categorías';
      console.error('Error al cargar categorías:', err);
    }
  };

  /**
   * MÉTODO: searchProducts
   * 
   * Busca productos según un término de búsqueda.
   * 
   * FLUJO:
   * 1. Establece loading en true
   * 2. Limpia errores anteriores
   * 3. Si hay término de búsqueda, busca productos
   * 4. Si no hay término, carga todos los productos
   * 5. Maneja errores si ocurren
   * 6. Establece loading en false
   * 
   * @param {string} query - Término de búsqueda
   */
  const searchProducts = async (query) => {
    loading.value = true;
    error.value = null;
    
    try {
      if (query.trim()) {
        // Si hay término de búsqueda, buscar productos
        products.value = await productService.searchProducts(query);
      } else {
        // Si no hay término, cargar todos los productos
        await loadProducts();
      }
    } catch (err) {
      // Si ocurre un error, guardar el mensaje
      error.value = err.message || 'Error al buscar productos';
      console.error('Error al buscar productos:', err);
    } finally {
      // Siempre establecer loading en false
      loading.value = false;
    }
  };

  /**
   * MÉTODO: getProductById
   * 
   * Obtiene un producto específico por su ID.
   * 
   * FLUJO:
   * 1. Establece loading en true
   * 2. Limpia errores anteriores
   * 3. Llama al servicio para obtener el producto
   * 4. Retorna el producto
   * 5. Maneja errores si ocurren
   * 6. Establece loading en false
   * 
   * @param {number} id - ID del producto
   * @returns {Promise<Object|null>} Promise que se resuelve con el producto o null si hay error
   */
  const getProductById = async (id) => {
    loading.value = true;
    error.value = null;
    
    try {
      // Obtener producto desde el servicio
      return await productService.getProductById(id);
    } catch (err) {
      // Si ocurre un error, guardar el mensaje y retornar null
      error.value = err.message || 'Error al obtener producto';
      console.error('Error al obtener producto:', err);
      return null;
    } finally {
      // Siempre establecer loading en false
      loading.value = false;
    }
  };

  /**
   * MÉTODO: createProduct
   * 
   * Crea un nuevo producto.
   * 
   * FLUJO:
   * 1. Establece loading en true
   * 2. Limpia errores anteriores
   * 3. Llama al servicio para crear el producto
   * 4. Agrega el producto a la lista
   * 5. Retorna el resultado
   * 6. Maneja errores si ocurren
   * 7. Establece loading en false
   * 
   * @param {Object} productData - Datos del producto a crear
   * @returns {Promise<Object>} Promise que se resuelve con { success: boolean, product?: Object, error?: string }
   */
  const createProduct = async (productData) => {
    loading.value = true;
    error.value = null;
    
    try {
      // Crear producto en el servicio
      const newProduct = await productService.createProduct(productData);
      // Agregar producto a la lista
      products.value.push(newProduct);
      return { success: true, product: newProduct };
    } catch (err) {
      // Si ocurre un error, guardar el mensaje
      error.value = err.message || 'Error al crear producto';
      return { success: false, error: error.value };
    } finally {
      // Siempre establecer loading en false
      loading.value = false;
    }
  };

  /**
   * MÉTODO: updateProduct
   * 
   * Actualiza un producto existente.
   * 
   * FLUJO:
   * 1. Establece loading en true
   * 2. Limpia errores anteriores
   * 3. Llama al servicio para actualizar el producto
   * 4. Actualiza el producto en la lista
   * 5. Retorna el resultado
   * 6. Maneja errores si ocurren
   * 7. Establece loading en false
   * 
   * @param {number} id - ID del producto a actualizar
   * @param {Object} productData - Datos actualizados del producto
   * @returns {Promise<Object>} Promise que se resuelve con { success: boolean, product?: Object, error?: string }
   */
  const updateProduct = async (id, productData) => {
    loading.value = true;
    error.value = null;
    
    try {
      // Actualizar producto en el servicio
      const updatedProduct = await productService.updateProduct(id, productData);
      // Buscar el producto en la lista y actualizarlo
      const index = products.value.findIndex(p => p.id === id);
      if (index !== -1) {
        products.value[index] = updatedProduct;
      }
      return { success: true, product: updatedProduct };
    } catch (err) {
      // Si ocurre un error, guardar el mensaje
      error.value = err.message || 'Error al actualizar producto';
      return { success: false, error: error.value };
    } finally {
      // Siempre establecer loading en false
      loading.value = false;
    }
  };

  /**
   * MÉTODO: deleteProduct
   * 
   * Elimina un producto.
   * 
   * FLUJO:
   * 1. Establece loading en true
   * 2. Limpia errores anteriores
   * 3. Llama al servicio para eliminar el producto
   * 4. Elimina el producto de la lista
   * 5. Retorna el resultado
   * 6. Maneja errores si ocurren
   * 7. Establece loading en false
   * 
   * @param {number} id - ID del producto a eliminar
   * @returns {Promise<Object>} Promise que se resuelve con { success: boolean, error?: string }
   */
  const deleteProduct = async (id) => {
    loading.value = true;
    error.value = null;
    
    try {
      // Eliminar producto en el servicio
      await productService.deleteProduct(id);
      // Eliminar producto de la lista
      products.value = products.value.filter(p => p.id !== id);
      return { success: true };
    } catch (err) {
      // Si ocurre un error, guardar el mensaje
      error.value = err.message || 'Error al eliminar producto';
      return { success: false, error: error.value };
    } finally {
      // Siempre establecer loading en false
      loading.value = false;
    }
  };

  /**
   * RETORNAR INTERFAZ PÚBLICA
   * 
   * Se retorna un objeto con todas las propiedades y métodos que el componente
   * puede usar. Esto permite que el composable sea reutilizable.
   */
  return {
    // Estado reactivo
    products,           // Lista de productos
    categories,         // Lista de categorías
    loading,            // Estado de carga
    error,              // Mensaje de error
    searchQuery,        // Término de búsqueda
    selectedCategory,   // Categoría seleccionada
    
    // Computed
    filteredProducts,   // Productos filtrados (computed)
    
    // Métodos
    loadProducts,       // Cargar productos
    loadCategories,     // Cargar categorías
    searchProducts,     // Buscar productos
    getProductById,     // Obtener producto por ID
    createProduct,      // Crear producto
    updateProduct,      // Actualizar producto
    deleteProduct       // Eliminar producto
  };
}

