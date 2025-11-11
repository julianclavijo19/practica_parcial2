/**
 * COMPONENTE RAÍZ DE LA APLICACIÓN (App.vue)
 * 
 * Este es el componente raíz de la aplicación Vue.js.
 * Contiene el router-view que renderiza las diferentes vistas según la ruta actual.
 * 
 * FUNCIONALIDADES:
 * - Renderizar el router-view (vistas según la ruta)
 * - Mostrar pantalla de carga mientras se inicializa
 * - Capturar errores de componentes hijos
 * - Estilos globales de la aplicación
 * - Variables CSS personalizadas
 * - Animaciones y transiciones
 * 
 * ESTRUCTURA:
 * - Template: Contiene router-view y pantalla de carga
 * - Script: Lógica del componente (estado de carga, manejo de errores)
 * - Style: Estilos globales, variables CSS, animaciones
 */

<template>
  <!-- Contenedor principal de la aplicación -->
  <div id="app">
    <!-- 
      ROUTER-VIEW: Renderiza la vista correspondiente a la ruta actual
      Solo se renderiza cuando appReady es true (aplicación lista)
    -->
    <router-view v-if="appReady"></router-view>
    
    <!-- 
      PANTALLA DE CARGA: Se muestra mientras la aplicación se inicializa
      Se oculta cuando appReady es true
    -->
    <div v-else class="loading-screen">
      <div class="spinner-large"></div>
      <p>Cargando aplicación...</p>
    </div>
  </div>
</template>

<script>
/**
 * COMPONENTE: App
 * 
 * Componente raíz de la aplicación Vue.js.
 * Maneja el estado de carga inicial y captura errores de componentes hijos.
 */
export default {
  name: 'App',
  
  /**
   * DATA: Estado del componente
   * 
   * @returns {Object} Objeto con el estado del componente
   */
  data() {
    return {
      /**
       * appReady: Indica si la aplicación está lista para renderizar
       * Se establece en true después de un breve delay para asegurar
       * que todas las dependencias estén cargadas.
       */
      appReady: false
    };
  },
  
  /**
   * HOOK: mounted
   * 
   * Se ejecuta después de que el componente se monta en el DOM.
   * Aquí se inicializa el estado y se muestran mensajes en la consola.
   */
  mounted() {
    // Mostrar mensaje de bienvenida en la consola con estilos personalizados
    console.log('%c🎮 GamerHub Pro Dashboard', 'color: #00ff88; font-size: 20px; font-weight: bold;');
    console.log('%c⚡ Dashboard Minimalista para PC Gaming', 'color: #666; font-size: 14px;');
    
    /**
     * MARCAR APP COMO LISTA
     * 
     * Se establece appReady en true después de un breve delay (100ms)
     * para asegurar que todas las dependencias (Bootstrap, router, etc.)
     * estén completamente cargadas antes de renderizar las vistas.
     */
    setTimeout(() => {
      this.appReady = true;
    }, 100);
  },
  
  /**
   * HOOK: errorCaptured
   * 
   * Se ejecuta cuando un componente hijo lanza un error.
   * Permite capturar y manejar errores de forma centralizada.
   * 
   * @param {Error} err - Error capturado
   * @param {Object} instance - Instancia del componente que lanzó el error
   * @param {string} info - Información sobre el error
   * @returns {boolean} false para no prevenir el error (permitir que se propague)
   */
  errorCaptured(err, instance, info) {
    // Registrar el error en la consola
    console.error('Error capturado en App:', err, info);
    // No prevenir el error, solo loguearlo (retornar false)
    return false;
  }
}
</script>

<style>
/**
 * ESTILOS GLOBALES DE LA APLICACIÓN
 * 
 * Estos estilos se aplican a toda la aplicación.
 * Incluyen variables CSS, reset, tipografía, animaciones, etc.
 */

/* Importar Bootstrap y Bootstrap Icons */
@import 'bootstrap/dist/css/bootstrap.min.css';
@import 'bootstrap-icons/font/bootstrap-icons.css';

/**
 * VARIABLES CSS GLOBALES - TEMA CLARO MINIMALISTA
 * 
 * Estas variables definen la paleta de colores y estilos de la aplicación.
 * Se pueden usar en cualquier componente con var(--variable-name).
 * 
 * COLORES DE FONDO:
 * - --color-bg-primary: Fondo principal (blanco)
 * - --color-bg-secondary: Fondo secundario (gris claro)
 * - --color-bg-tertiary: Fondo terciario (gris más claro)
 * 
 * COLORES DE BORDE:
 * - --color-border: Color de borde por defecto
 * - --color-border-hover: Color de borde al hacer hover
 * 
 * COLORES DE TEXTO:
 * - --color-text-primary: Texto principal (negro)
 * - --color-text-secondary: Texto secundario (gris oscuro)
 * - --color-text-tertiary: Texto terciario (gris)
 * - --color-text-muted: Texto deshabilitado (gris claro)
 * 
 * COLORES SEMÁNTICOS:
 * - --color-primary: Color primario (índigo)
 * - --color-primary-hover: Color primario al hacer hover
 * - --color-primary-light: Color primario claro (fondo)
 * - --color-warning: Color de advertencia (amarillo)
 * - --color-danger: Color de peligro/error (rojo)
 * - --color-info: Color de información (azul)
 * - --color-success: Color de éxito (verde)
 * 
 * SOMBRAS:
 * - --shadow-sm: Sombra pequeña
 * - --shadow-md: Sombra mediana
 * - --shadow-lg: Sombra grande
 * - --shadow-xl: Sombra extra grande
 */
:root {
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f8f9fa;
  --color-bg-tertiary: #f1f3f5;
  --color-border: #e9ecef;
  --color-border-hover: #dee2e6;
  --color-text-primary: #212529;
  --color-text-secondary: #495057;
  --color-text-tertiary: #6c757d;
  --color-text-muted: #adb5bd;
  --color-primary: #6366f1;
  --color-primary-hover: #4f46e5;
  --color-primary-light: #eef2ff;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-info: #3b82f6;
  --color-success: #10b981;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

/**
 * RESET GLOBAL
 * 
 * Elimina márgenes y padding por defecto de todos los elementos
 * y establece box-sizing en border-box para un mejor control del tamaño.
 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/**
 * ESTILOS DE HTML
 * 
 * - font-size: Tamaño de fuente base (16px)
 * - scroll-behavior: Comportamiento suave del scroll
 */
html {
  font-size: 16px;
  scroll-behavior: smooth;
}

/**
 * ESTILOS DE BODY
 * 
 * - font-family: Fuente del sistema (San Francisco en macOS, Arial en otros)
 * - background: Fondo principal
 * - color: Color de texto principal
 * - line-height: Altura de línea para mejor legibilidad
 * - font-smoothing: Suavizado de fuentes para mejor renderizado
 * - overflow-x: Ocultar scroll horizontal
 */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif;
  background: var(--color-bg-primary);
  color: var(--color-text-primary);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

/**
 * CONTENEDOR PRINCIPAL (#app)
 * 
 * - min-height: Altura mínima de 100vh (toda la altura de la ventana)
 */
#app {
  min-height: 100vh;
}

/**
 * PANTALLA DE CARGA
 * 
 * Se muestra mientras la aplicación se inicializa.
 * Centra el spinner y el mensaje de carga.
 */
.loading-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 100vh;
  background: var(--color-bg-primary);
}

/**
 * SPINNER DE CARGA
 * 
 * Spinner animado que se muestra durante la carga inicial.
 * - width/height: Tamaño del spinner (50px)
 * - border: Borde del spinner
 * - border-top-color: Color de la parte superior (primario)
 * - border-radius: Hace el spinner circular
 * - animation: Animación de rotación continua
 */
.spinner-large {
  width: 50px;
  height: 50px;
  border: 4px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/**
 * ANIMACIÓN: spin
 * 
 * Rotación continua del spinner.
 * Rota 360 grados de forma continua.
 */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Scrollbar personalizado */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--color-bg-secondary);
}

::-webkit-scrollbar-thumb {
  background: var(--color-border-hover);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--color-text-tertiary);
}

/* Selección de texto */
::selection {
  background: var(--color-primary);
  color: #ffffff;
}

/* Tipografía */
h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

/* Links */
a {
  color: var(--color-primary);
  text-decoration: none;
  transition: color 0.2s;
}

a:hover {
  color: var(--color-primary-hover);
}

/* Inputs y formularios */
input,
textarea,
select {
  font-family: inherit;
}

input::placeholder,
textarea::placeholder {
  color: var(--color-text-tertiary);
}

/* Buttons reset */
button {
  font-family: inherit;
  cursor: pointer;
}

/* Utilidades de color */
.text-primary {
  color: var(--color-primary) !important;
}

.text-warning {
  color: var(--color-warning) !important;
}

.bg-primary {
  background-color: var(--color-primary) !important;
}

/* Animaciones sutiles */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.fade-in {
  animation: fadeIn 0.4s ease-out;
}

.slide-in-left {
  animation: slideInLeft 0.4s ease-out;
}

.slide-in-right {
  animation: slideInRight 0.4s ease-out;
}

.scale-in {
  animation: scaleIn 0.3s ease-out;
}

/* Responsive */
@media (max-width: 768px) {
  html {
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  html {
    font-size: 13px;
  }
}

/* Modo impresión */
@media print {
  body {
    background: white;
    color: black;
  }
}
</style>
