/**
 * COMPONENTE: ProductCardComponent
 * 
 * Componente reutilizable que muestra una tarjeta de producto.
 * 
 * FUNCIONALIDADES:
 * - Mostrar imagen del producto
 * - Mostrar título, precio, categoría
 * - Mostrar rating y stock
 * - Botones de acción (ver, editar, eliminar)
 * - Manejo de errores de imagen
 * - Truncamiento de título largo
 * - Clases dinámicas según stock
 * 
 * PROPS:
 * - product (Object, required): Objeto con los datos del producto
 * 
 * EVENTOS:
 * - @view: Se emite cuando se hace clic en "Ver"
 * - @edit: Se emite cuando se hace clic en "Editar"
 * - @delete: Se emite cuando se hace clic en "Eliminar"
 * 
 * COMPUTED:
 * - truncatedTitle: Título truncado si es muy largo (máx. 50 caracteres)
 * - stockClass: Clase CSS según el stock (in-stock o low-stock)
 */

<template>
  <!-- Contenedor principal de la tarjeta de producto -->
  <div class="product-card-minimal">
    <!-- Imagen del producto -->
    <div class="product-image">
      <!-- 
        Imagen del producto con manejo de errores
        Usa product.thumbnail o product.image como fuente
        Si hay error al cargar, se ejecuta handleImageError
      -->
      <img 
        :src="product.thumbnail || product.image" 
        :alt="product.title" 
        @error="handleImageError"
      >
      <!-- Badge de categoría del producto -->
      <span class="product-category">{{ product.category }}</span>
    </div>

    <!-- Información del producto -->
    <div class="product-info">
      <!-- Título del producto (truncado si es muy largo) -->
      <h3 class="product-title">{{ truncatedTitle }}</h3>
      <!-- Precio del producto -->
      <p class="product-price">${{ product.price }}</p>
      
      <!-- Metadatos del producto (rating y stock) -->
      <div class="product-meta">
        <!-- Rating del producto (solo si existe) -->
        <div class="rating" v-if="product.rating">
          <i class="bi bi-star-fill"></i>
          <span>{{ product.rating }}</span>
        </div>
        <!-- Stock del producto con clase dinámica -->
        <span class="stock" :class="stockClass">
          {{ product.stock ? `Stock: ${product.stock}` : 'Disponible' }}
        </span>
      </div>
    </div>

    <!-- Acciones del producto (botones) -->
    <div class="product-actions">
      <!-- Botón: Ver producto -->
      <button class="action-btn" @click="$emit('view', product)" title="Ver">
        <i class="bi bi-eye"></i>
      </button>
      <!-- Botón: Editar producto -->
      <button class="action-btn" @click="$emit('edit', product)" title="Editar">
        <i class="bi bi-pencil"></i>
      </button>
      <!-- Botón: Eliminar producto (con clase danger) -->
      <button class="action-btn danger" @click="$emit('delete', product)" title="Eliminar">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  </div>
</template>

<script>
/**
 * COMPONENTE: ProductCardComponent
 * 
 * Componente Vue que muestra una tarjeta de producto.
 */
export default {
  name: 'ProductCardComponent',
  
  /**
   * PROPS: Propiedades del componente
   * 
   * @property {Object} product - Objeto con los datos del producto (requerido)
   * @property {string} product.title - Título del producto
   * @property {number} product.price - Precio del producto
   * @property {string} product.category - Categoría del producto
   * @property {number} [product.rating] - Rating del producto (opcional)
   * @property {number} [product.stock] - Stock del producto (opcional)
   * @property {string} [product.thumbnail] - URL de la imagen thumbnail (opcional)
   * @property {string} [product.image] - URL de la imagen (opcional)
   */
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  
  /**
   * EMITS: Eventos que el componente puede emitir
   * 
   * @event view - Se emite cuando se hace clic en "Ver" (pasa el producto)
   * @event edit - Se emite cuando se hace clic en "Editar" (pasa el producto)
   * @event delete - Se emite cuando se hace clic en "Eliminar" (pasa el producto)
   */
  emits: ['view', 'edit', 'delete'],
  
  /**
   * COMPUTED: Propiedades computadas
   * 
   * Estas propiedades se recalculan automáticamente cuando cambian las dependencias.
   */
  computed: {
    /**
     * COMPUTED: truncatedTitle
     * 
     * Trunca el título del producto si es muy largo (máximo 50 caracteres).
     * Si el título es más largo, se corta y se agrega "..."
     * 
     * @returns {string} Título truncado o título completo si es corto
     */
    truncatedTitle() {
      const maxLength = 50;  // Longitud máxima del título
      if (!this.product.title) return '';
      
      // Si el título es más largo que maxLength, truncar y agregar "..."
      return this.product.title.length > maxLength
        ? this.product.title.substring(0, maxLength) + '...'
        : this.product.title;
    },
    
    /**
     * COMPUTED: stockClass
     * 
     * Retorna la clase CSS según el stock del producto:
     * - 'in-stock': Si el stock es mayor a 10
     * - 'low-stock': Si el stock es 10 o menos
     * - '': Si no hay stock definido
     * 
     * @returns {string} Clase CSS para el stock
     */
    stockClass() {
      if (!this.product.stock) return '';
      return this.product.stock > 10 ? 'in-stock' : 'low-stock';
    }
  },
  
  /**
   * METHODS: Métodos del componente
   */
  methods: {
    /**
     * MÉTODO: handleImageError
     * 
     * Maneja el error cuando falla la carga de la imagen del producto.
     * Reemplaza la imagen con un placeholder.
     * 
     * @param {Event} event - Evento de error de la imagen
     */
    handleImageError(event) {
      // Reemplazar la imagen con un placeholder
      event.target.src = 'https://via.placeholder.com/300x300/000000/00ff88?text=Sin+Imagen';
    }
  }
}
</script>

<style scoped>
.product-card-minimal {
  background: #0a0a0a;
  border: 1px solid #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  position: relative;
}

.product-card-minimal::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(0, 255, 136, 0.05) 100%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.product-card-minimal:hover {
  border-color: #00ff88;
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0, 255, 136, 0.15);
}

.product-card-minimal:hover::before {
  opacity: 1;
}

.product-image {
  position: relative;
  width: 100%;
  height: 200px;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.product-card-minimal:hover .product-image img {
  transform: scale(1.05);
}

.product-category {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: rgba(0, 255, 136, 0.9);
  backdrop-filter: blur(8px);
  color: #000;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
  transition: all 0.3s ease;
}

.product-card-minimal:hover .product-category {
  background: #00ff88;
  transform: translateY(-2px);
}

.product-info {
  padding: 1rem;
  flex: 1;
}

.product-title {
  color: #fff;
  font-size: 0.9375rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  min-height: 2.5rem;
  line-height: 1.3;
}

.product-price {
  color: #00ff88;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 0.75rem 0;
}

.product-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: #ffc107;
  font-size: 0.875rem;
}

.rating i {
  font-size: 1rem;
}

.stock {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-weight: 600;
}

.stock.in-stock {
  background: rgba(0, 255, 136, 0.1);
  color: #00ff88;
}

.stock.low-stock {
  background: rgba(255, 193, 7, 0.1);
  color: #ffc107;
}

.product-actions {
  display: flex;
  border-top: 1px solid #1a1a1a;
}

.action-btn {
  flex: 1;
  background: transparent;
  border: none;
  border-right: 1px solid #1a1a1a;
  padding: 0.75rem;
  color: #999;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 1rem;
  position: relative;
  overflow: hidden;
}

.action-btn::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 0;
  background: #00ff88;
  transition: height 0.3s ease;
}

.action-btn:last-child {
  border-right: none;
}

.action-btn:hover {
  background: #1a1a1a;
  color: #00ff88;
  transform: translateY(-2px);
}

.action-btn:hover::before {
  height: 3px;
}

.action-btn.danger::before {
  background: #dc3545;
}

.action-btn.danger:hover {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
}
</style>
