/**
 * ARCHIVO PRINCIPAL DE ENTRADA (main.js)
 * 
 * Este es el punto de entrada principal de la aplicación Vue.js.
 * Se ejecuta cuando la aplicación se carga en el navegador.
 * 
 * FUNCIONALIDADES:
 * - Inicialización de la aplicación Vue
 * - Configuración del router
 * - Manejo de errores globales
 * - Funciones de utilidad para debugging (Supabase)
 * - Manejo de eventos de error
 * 
 * FLUJO DE INICIALIZACIÓN:
 * 1. Verificar que el DOM esté listo
 * 2. Crear la instancia de la aplicación Vue
 * 3. Configurar el router
 * 4. Montar la aplicación en el DOM
 * 5. Cargar funciones de utilidad (si Supabase está configurado)
 */

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

// Importar Bootstrap JavaScript (para componentes interactivos como modales, dropdowns, etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

/**
 * FUNCIÓN: initApp
 * 
 * Inicializa la aplicación Vue.js.
 * 
 * FLUJO:
 * 1. Crear la instancia de la aplicación Vue con el componente App
 * 2. Registrar el router en la aplicación
 * 3. Verificar que el elemento #app existe en el DOM
 * 4. Montar la aplicación en el elemento #app
 * 5. Manejar errores si ocurren
 * 
 * @returns {Object} Instancia de la aplicación Vue
 * @throws {Error} Si no se encuentra el elemento #app o hay un error al inicializar
 */
function initApp() {
  try {
    console.log('🚀 Inicializando aplicación...');
    
    /**
     * CREAR INSTANCIA DE LA APLICACIÓN VUE
     * 
     * Se crea una nueva instancia de la aplicación Vue usando createApp().
     * El componente App es el componente raíz de la aplicación.
     */
    const app = createApp(App);
    
    /**
     * REGISTRAR EL ROUTER
     * 
     * Se registra el router en la aplicación para habilitar la navegación
     * entre diferentes vistas (rutas).
     */
    app.use(router);
    
    /**
     * VERIFICAR ELEMENTO DEL DOM
     * 
     * Se verifica que el elemento #app existe en el DOM antes de montar la aplicación.
     * Si no existe, se lanza un error.
     */
    const appElement = document.getElementById('app');
    if (!appElement) {
      throw new Error('No se encontró el elemento #app en el DOM');
    }
    
    /**
     * MONTAR LA APLICACIÓN
     * 
     * Se monta la aplicación en el elemento #app del DOM.
     * Esto inicia el ciclo de vida de Vue y renderiza el componente App.
     */
    app.mount('#app');
    console.log('✅ Aplicación montada correctamente');
    
    return app;
  } catch (error) {
    /**
     * MANEJO DE ERRORES
     * 
     * Si ocurre un error durante la inicialización, se muestra un mensaje
     * de error en la página y se registra en la consola.
     */
    console.error('❌ Error al inicializar la aplicación:', error);
    
    // Mostrar mensaje de error en la página
    const appElement = document.getElementById('app');
    if (appElement) {
      appElement.innerHTML = `
        <div style="display: flex; justify-content: center; align-items: center; height: 100vh; flex-direction: column; font-family: Arial, sans-serif;">
          <h1 style="color: #ef4444; margin-bottom: 20px;">Error al cargar la aplicación</h1>
          <p style="color: #666; margin-bottom: 20px;">${error.message}</p>
          <button onclick="location.reload()" style="padding: 10px 20px; background: #6366f1; color: white; border: none; border-radius: 5px; cursor: pointer;">
            Recargar página
          </button>
        </div>
      `;
    }
    
    throw error;
  }
}

/**
 * INICIALIZAR LA APLICACIÓN
 * 
 * Se verifica el estado del DOM antes de inicializar la aplicación.
 * Si el DOM ya está listo, se inicializa inmediatamente.
 * Si el DOM aún se está cargando, se espera al evento DOMContentLoaded.
 */
if (document.readyState === 'loading') {
  // Si el DOM aún se está cargando, esperar al evento DOMContentLoaded
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  // Si el DOM ya está listo, inicializar inmediatamente
  initApp();
}

/**
 * FUNCIONES DE UTILIDAD PARA DEBUGGING (SOLO EN DESARROLLO)
 * 
 * Estas funciones se cargan solo si Supabase está configurado.
 * Son útiles para debugging y desarrollo, pero no se usan en producción.
 * 
 * FUNCIONES DISPONIBLES:
 * - forceRefreshUser(): Fuerza la actualización del usuario desde Supabase
 * - checkUserStatus(): Verifica el estado del usuario en localStorage y Supabase
 * - window.supabase: Cliente de Supabase disponible para debugging
 */
if (typeof window !== 'undefined') {
  /**
   * IMPORTAR SUPABASE (LAZY LOAD)
   * 
   * Se importa Supabase de forma asíncrona (lazy load) para no bloquear
   * la carga inicial de la aplicación. Solo se carga si está configurado.
   */
  import('./supabase/index.js').then((module) => {
    const { supabase, isSupabaseConfigured } = module;
    
    /**
     * VERIFICAR SI SUPABASE ESTÁ CONFIGURADO
     * 
     * Solo se cargan las funciones de utilidad si Supabase está configurado.
     */
    if (isSupabaseConfigured && supabase) {
      /**
       * FUNCIÓN: forceRefreshUser
       * 
       * Fuerza la actualización del usuario desde Supabase.
       * Útil cuando se cambia el rol del usuario en la base de datos
       * y se necesita actualizar la sesión en el cliente.
       * 
       * FLUJO:
       * 1. Limpia localStorage
       * 2. Obtiene la sesión actual de Supabase
       * 3. Obtiene los datos del usuario desde la tabla users
       * 4. Guarda el usuario en localStorage
       * 5. Recarga la página para aplicar los cambios
       * 
       * USO:
       * En la consola del navegador: forceRefreshUser()
       * 
       * @returns {Promise<Object|null>} Usuario actualizado o null si hay error
       */
      window.forceRefreshUser = async function() {
        try {
          console.log('🔄 Forzando actualización del usuario...');
          
          // Limpiar localStorage
          console.log('🧹 Limpiando localStorage...');
          localStorage.removeItem('currentUser');
          localStorage.removeItem('supabaseSession');
          
          // Obtener sesión actual de Supabase
          const { data: { session }, error: sessionError } = await supabase.auth.getSession();
          
          if (sessionError || !session) {
            console.error('❌ No hay sesión activa:', sessionError);
            return null;
          }
          
          console.log('✅ Sesión activa encontrada:', session.user.email);
          
          // Obtener usuario desde la tabla users
          const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('email', session.user.email)
            .maybeSingle();
          
          if (userError) {
            console.error('❌ Error al obtener usuario:', userError);
            return null;
          }
          
          if (!userData) {
            console.error('❌ Usuario no encontrado en la tabla users');
            return null;
          }
          
          console.log('✅ Usuario obtenido desde Supabase:', userData);
          console.log('📋 Rol del usuario:', userData.rol);
          
          // Construir objeto de usuario
          const user = {
            id: userData.id,
            username: userData.username || userData.email?.split('@')[0],
            email: userData.email,
            nombre: userData.nombre || userData.email?.split('@')[0] || 'Usuario',
            rol: userData.rol
          };
          
          // Guardar en localStorage
          localStorage.setItem('currentUser', JSON.stringify(user));
          console.log('💾 Usuario guardado en localStorage:', user);
          
          // Recargar la página para aplicar los cambios
          console.log('🔄 Recargando la página en 1 segundo...');
          setTimeout(() => {
            window.location.reload();
          }, 1000);
          
          return user;
        } catch (error) {
          console.error('❌ Error al forzar actualización:', error);
          return null;
        }
      };

      /**
       * FUNCIÓN: checkUserStatus
       * 
       * Verifica el estado del usuario comparando los datos en localStorage
       * con los datos en Supabase. Útil para debugging y verificar inconsistencias.
       * 
       * FLUJO:
       * 1. Verifica el usuario en localStorage
       * 2. Verifica la sesión en Supabase
       * 3. Obtiene los datos del usuario desde la tabla users
       * 4. Compara los roles entre localStorage y Supabase
       * 5. Muestra advertencias si hay inconsistencias
       * 
       * USO:
       * En la consola del navegador: checkUserStatus()
       * 
       * @returns {Promise<void>}
       */
      window.checkUserStatus = async function() {
        try {
          console.log('🔍 Verificando estado del usuario...');
          
          // Verificar localStorage
          const localUserStr = localStorage.getItem('currentUser');
          if (localUserStr) {
            try {
              const localUser = JSON.parse(localUserStr);
              console.log('📦 Usuario en localStorage:', localUser);
              console.log('📦 Rol en localStorage:', localUser.rol);
            } catch (error) {
              console.error('❌ Error al parsear usuario de localStorage:', error);
            }
          } else {
            console.log('⚠️ No hay usuario en localStorage');
          }
          
          // Verificar Supabase
          const { data: { session }, error: sessionError } = await supabase.auth.getSession();
          if (sessionError || !session) {
            console.error('❌ No hay sesión activa en Supabase:', sessionError);
            return;
          }
          
          console.log('✅ Sesión activa en Supabase:', session.user.email);
          
          const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('email', session.user.email)
            .maybeSingle();
          
          if (userError) {
            console.error('❌ Error al obtener usuario de Supabase:', userError);
            return;
          }
          
          if (!userData) {
            console.error('❌ Usuario no encontrado en la tabla users');
            return;
          }
          
          console.log('✅ Usuario en Supabase:', userData);
          console.log('📋 Rol en Supabase:', userData.rol);
          
          // Comparar roles
          if (localUserStr) {
            const localUser = JSON.parse(localUserStr);
            if (localUser.rol !== userData.rol) {
              console.warn('⚠️ ADVERTENCIA: El rol en localStorage no coincide con el de Supabase!');
              console.warn('   localStorage:', localUser.rol);
              console.warn('   Supabase:', userData.rol);
              console.warn('   Ejecuta forceRefreshUser() para actualizar');
            } else {
              console.log('✅ Los roles coinciden:', userData.rol);
            }
          }
        } catch (error) {
          console.error('❌ Error al verificar estado:', error);
        }
      };
      
      /**
       * HACER SUPABASE DISPONIBLE GLOBALMENTE
       * 
       * Se hace el cliente de Supabase disponible globalmente en window.supabase
       * para que se pueda acceder desde la consola del navegador para debugging.
       * 
       * NOTA: Esto solo se hace en desarrollo. En producción, se debería remover.
       */
      window.supabase = supabase;
      
      console.log('✅ Funciones de utilidad cargadas:');
      console.log('   - forceRefreshUser() - Forzar actualización del usuario');
      console.log('   - checkUserStatus() - Verificar estado del usuario');
      console.log('   - window.supabase - Cliente de Supabase disponible para debugging');
    }
  }).catch(error => {
    /**
     * MANEJO DE ERRORES AL CARGAR SUPABASE
     * 
     * Si hay un error al cargar Supabase, se muestra una advertencia
     * pero no se detiene la ejecución de la aplicación.
     */
    console.warn('⚠️ No se pudieron cargar las funciones de utilidad de Supabase:', error);
  });
}

/**
 * LOG DE INICIO
 * 
 * Se muestra un mensaje en la consola cuando la aplicación se inicia correctamente.
 */
console.log('✅ Aplicación GamerHub Pro iniciada correctamente');

/**
 * MANEJO DE ERRORES GLOBAL
 * 
 * Se configuran listeners globales para capturar errores no manejados
 * y promesas rechazadas. Esto ayuda a debugging y a identificar problemas.
 */

/**
 * LISTENER: error
 * 
 * Captura errores no manejados en la aplicación.
 * Se registra el error en la consola pero no se previene el comportamiento por defecto.
 */
window.addEventListener('error', (event) => {
  console.error('❌ Error global:', event.error);
  // No prevenir el comportamiento por defecto para que el error se muestre en la consola
});

/**
 * LISTENER: unhandledrejection
 * 
 * Captura promesas rechazadas que no fueron manejadas.
 * Se registra la razón del rechazo en la consola.
 */
window.addEventListener('unhandledrejection', (event) => {
  console.error('❌ Promise rechazada:', event.reason);
  // No prevenir el comportamiento por defecto para que el error se muestre en la consola
});
