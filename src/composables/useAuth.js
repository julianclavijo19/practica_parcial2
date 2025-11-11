/**
 * COMPOSABLE: useAuth
 * 
 * Este composable proporciona funcionalidades de autenticación reutilizables.
 * Utiliza la Composition API de Vue 3 para gestionar el estado de autenticación.
 * 
 * PATRÓN: Composable (Composition API)
 * 
 * FUNCIONALIDADES:
 * - Estado reactivo del usuario actual
 * - Estado de carga (loading)
 * - Manejo de errores
 * - Login de usuarios
 * - Logout de usuarios
 * - Verificación de autenticación
 * - Actualización del usuario actual
 * 
 * USO:
 * ```javascript
 * const { currentUser, isAuthenticated, login, logout } = useAuth();
 * ```
 */

import { ref, computed } from 'vue';
import authService from '../services/authService';

/**
 * FUNCIÓN: useAuth
 * 
 * Composable que encapsula la lógica de autenticación.
 * Proporciona estado reactivo y métodos para gestionar la autenticación.
 * 
 * @returns {Object} Objeto con estado reactivo y métodos de autenticación
 */
export function useAuth() {
  /**
   * ESTADO REACTIVO
   * 
   * Se usa ref() para crear referencias reactivas que Vue puede rastrear.
   * Cuando estos valores cambian, Vue actualiza automáticamente los componentes.
   */
  
  // Usuario actual autenticado (o null si no hay sesión)
  const currentUser = ref(authService.getCurrentUser());
  
  // Estado de carga (true mientras se procesa una operación)
  const isLoading = ref(false);
  
  // Mensaje de error (null si no hay error)
  const error = ref(null);

  /**
   * COMPUTED: isAuthenticated
   * 
   * Propiedad computada que indica si hay un usuario autenticado.
   * Se recalcula automáticamente cuando currentUser cambia.
   * 
   * @returns {boolean} true si hay un usuario autenticado, false en caso contrario
   */
  const isAuthenticated = computed(() => {
    return currentUser.value !== null;
  });

  /**
   * MÉTODO: login
   * 
   * Autentica un usuario con sus credenciales.
   * 
   * FLUJO:
   * 1. Establece isLoading en true
   * 2. Limpia cualquier error anterior
   * 3. Llama al servicio de autenticación
   * 4. Si es exitoso, actualiza currentUser
   * 5. Si hay error, establece el mensaje de error
   * 6. Establece isLoading en false
   * 
   * @param {string} username - Nombre de usuario o email
   * @param {string} password - Contraseña
   * @returns {Promise<Object>} Promise que se resuelve con { success: boolean, user?: Object, error?: string }
   */
  const login = async (username, password) => {
    isLoading.value = true;  // Indicar que se está cargando
    error.value = null;      // Limpiar errores anteriores
    
    try {
      // Intentar autenticar con el servicio
      const user = await authService.login(username, password);
      
      if (user) {
        // Si la autenticación fue exitosa, actualizar el usuario actual
        currentUser.value = user;
        return { success: true, user };
      } else {
        // Si las credenciales son incorrectas
        error.value = 'Credenciales inválidas';
        return { success: false, error: error.value };
      }
    } catch (err) {
      // Si ocurre un error durante la autenticación
      error.value = err.message || 'Error al iniciar sesión';
      return { success: false, error: error.value };
    } finally {
      // Siempre establecer isLoading en false, incluso si hay error
      isLoading.value = false;
    }
  };

  /**
   * MÉTODO: logout
   * 
   * Cierra la sesión del usuario actual.
   * 
   * FLUJO:
   * 1. Llama al servicio de autenticación para cerrar sesión
   * 2. Limpia el usuario actual
   * 3. Limpia cualquier error
   * 
   * @returns {Promise<void>} Promise que se resuelve cuando se cierra la sesión
   */
  const logout = async () => {
    // Cerrar sesión en el servicio
    await authService.logout();
    // Limpiar el usuario actual
    currentUser.value = null;
    // Limpiar cualquier error
    error.value = null;
  };

  /**
   * MÉTODO: refreshUser
   * 
   * Actualiza el usuario actual desde el servicio de autenticación.
   * Útil cuando los datos del usuario pueden haber cambiado.
   * 
   * FLUJO:
   * 1. Obtiene el usuario actual del servicio
   * 2. Actualiza la referencia reactiva
   */
  const refreshUser = () => {
    currentUser.value = authService.getCurrentUser();
  };

  /**
   * RETORNAR INTERFAZ PÚBLICA
   * 
   * Se retorna un objeto con todas las propiedades y métodos que el componente
   * puede usar. Esto permite que el composable sea reutilizable.
   */
  return {
    // Estado reactivo
    currentUser,      // Usuario actual
    isAuthenticated,  // Si está autenticado (computed)
    isLoading,        // Estado de carga
    error,            // Mensaje de error
    
    // Métodos
    login,            // Autenticar usuario
    logout,           // Cerrar sesión
    refreshUser       // Actualizar usuario
  };
}

