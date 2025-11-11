/**
 * SERVICIO DE AUTENTICACIÓN (AuthService)
 * 
 * Este servicio actúa como un wrapper/abstracción que permite usar:
 * - Sistema de autenticación simplificado (modo desarrollo/local)
 * - Supabase (modo producción)
 * 
 * PATRÓN: Singleton - Se exporta una única instancia del servicio
 * 
 * FUNCIONALIDADES:
 * - Login de usuarios (email o username)
 * - Logout de usuarios
 * - Verificación de autenticación
 * - Obtención de usuario actual
 * - Registro de nuevos usuarios
 * - Restablecimiento de contraseña
 * - Actualización de contraseña
 * - Refresh de datos de usuario
 * 
 * Para usar Supabase, simplemente configura las variables de entorno:
 * - VITE_SUPABASE_URL
 * - VITE_SUPABASE_ANON_KEY
 */

import { supabaseAuth } from '../supabase/index.js';
import { SUPABASE_CONFIG } from '../supabase/config.js';

/**
 * DETECTAR SI SUPABASE ESTÁ CONFIGURADO
 * 
 * Se activa automáticamente si las variables de entorno están configuradas.
 * Si están configuradas, se usa Supabase. Si no, se usa el sistema local.
 */
const USE_SUPABASE = !!(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey && SUPABASE_CONFIG.url !== '');

/**
 * CLASE AuthService
 * 
 * Clase que maneja toda la lógica de autenticación de la aplicación.
 * Implementa métodos para login, logout, verificación de sesión, etc.
 */
class AuthService {
  /**
   * CONSTRUCTOR
   * 
   * Inicializa el servicio con usuarios hardcodeados para desarrollo.
   * Estos usuarios SOLO se usan si Supabase NO está configurado.
   * 
   * NOTA: En producción, estos usuarios NO se usan. Se usan los de Supabase.
   */
  constructor() {
    /**
     * USUARIOS HARDCODEADOS (SOLO PARA DESARROLLO)
     * 
     * Estos usuarios se usan cuando Supabase NO está configurado.
     * Contienen:
     * - id: Identificador único
     * - username: Nombre de usuario
     * - password: Contraseña (en producción NUNCA se almacenan en texto plano)
     * - nombre: Nombre completo
     * - rol: Rol del usuario (admin, vendedor, usuario)
     * - email: Correo electrónico
     */
    this.usuarios = [
      {
        id: 1,
        username: 'admin',
        password: 'admin123',
        nombre: 'Administrador',
        rol: 'admin',
        email: 'admin@techstore.com'
      },
      {
        id: 2,
        username: 'vendedor',
        password: 'vendedor123',
        nombre: 'Juan Pérez',
        rol: 'vendedor',
        email: 'vendedor@techstore.com'
      },
      {
        id: 3,
        username: 'demo',
        password: 'demo123',
        nombre: 'Usuario Demo',
        rol: 'usuario',
        email: 'demo@techstore.com'
      }
    ];
  }

  /**
   * MÉTODO: login
   * 
   * Autentica un usuario con sus credenciales (email/username y contraseña).
   * 
   * FLUJO:
   * 1. Verifica si Supabase está configurado
   * 2. Si está configurado, usa Supabase para autenticar
   * 3. Si no está configurado, usa el sistema local (desarrollo)
   * 4. Guarda la sesión del usuario
   * 5. Retorna los datos del usuario (sin contraseña)
   * 
   * @param {string} emailOrUsername - Email o nombre de usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<Object|null>} Objeto con los datos del usuario si las credenciales son correctas, null en caso contrario
   * @throws {Error} Si ocurre un error durante la autenticación con Supabase
   */
  async login(emailOrUsername, password) {
    if (USE_SUPABASE) {
      // MODO PRODUCCIÓN: Usar Supabase para autenticación
      try {
        // Intentar autenticar con email primero (si contiene @)
        if (emailOrUsername.includes('@')) {
          return await supabaseAuth.login(emailOrUsername, password);
        } else {
          // Intentar autenticar con username (si no contiene @)
          return await supabaseAuth.loginWithUsername(emailOrUsername, password);
        }
      } catch (error) {
        console.error('Error al iniciar sesión con Supabase:', error);
        // En producción, NO usar fallback local - lanzar el error
        throw error;
      }
    } else {
      // MODO DESARROLLO: Usar sistema local (usuarios hardcodeados)
      return this.loginLocal(emailOrUsername, password);
    }
  }

  /**
   * MÉTODO: loginLocal (PRIVADO)
   * 
   * Autentica un usuario usando el sistema local (usuarios hardcodeados).
   * Este método SOLO se usa en desarrollo cuando Supabase NO está configurado.
   * 
   * FLUJO:
   * 1. Busca el usuario en el array de usuarios hardcodeados
   * 2. Compara username y password
   * 3. Si encuentra coincidencia, guarda la sesión en localStorage
   * 4. Retorna los datos del usuario (sin contraseña)
   * 
   * @private
   * @param {string} username - Nombre de usuario
   * @param {string} password - Contraseña
   * @returns {Object|null} Objeto con los datos del usuario si las credenciales son correctas, null en caso contrario
   */
  loginLocal(username, password) {
    // Buscar usuario en el array de usuarios hardcodeados
    const usuario = this.usuarios.find(
      user => user.username === username && user.password === password
    );

    if (usuario) {
      // Si se encuentra el usuario, guardar sesión en localStorage
      // Se elimina la contraseña antes de guardar (por seguridad)
      const { password, ...userWithoutPassword } = usuario;
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return userWithoutPassword;
    }

    // Si no se encuentra el usuario, retornar null
    return null;
  }

  /**
   * MÉTODO: logout
   * 
   * Cierra la sesión del usuario actual.
   * 
   * FLUJO:
   * 1. Si está usando Supabase, cierra la sesión en Supabase
   * 2. Limpia los datos del usuario del localStorage
   * 3. Elimina cualquier token o sesión almacenada
   * 
   * @returns {Promise<void>} Promise que se resuelve cuando se cierra la sesión
   */
  async logout() {
    if (USE_SUPABASE) {
      // MODO PRODUCCIÓN: Cerrar sesión en Supabase
      try {
        await supabaseAuth.logout();
      } catch (error) {
        console.error('Error al cerrar sesión con Supabase:', error);
        // Fallback: limpiar localStorage manualmente
        localStorage.removeItem('currentUser');
        localStorage.removeItem('supabaseSession');
      }
    } else {
      // MODO DESARROLLO: Limpiar localStorage
      localStorage.removeItem('currentUser');
    }
  }

  /**
   * MÉTODO: getCurrentUser
   * 
   * Obtiene el usuario actual de la sesión de forma síncrona.
   * Lee los datos del usuario desde localStorage.
   * 
   * NOTA: Para Supabase, es recomendable usar getCurrentUserAsync() para obtener
   * datos más actualizados desde el servidor.
   * 
   * @returns {Object|null} Objeto con los datos del usuario actual o null si no hay sesión
   */
  getCurrentUser() {
    if (USE_SUPABASE) {
      // MODO PRODUCCIÓN: Leer desde localStorage (puede estar desactualizado)
      // Para datos más actualizados, usar getCurrentUserAsync()
      const userStr = localStorage.getItem('currentUser');
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch (error) {
          return null;
        }
      }
      return null;
    } else {
      // MODO DESARROLLO: Leer desde localStorage
      const userStr = localStorage.getItem('currentUser');
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch (error) {
          return null;
        }
      }
      return null;
    }
  }

  /**
   * MÉTODO: getCurrentUserAsync
   * 
   * Obtiene el usuario actual de la sesión de forma asíncrona.
   * Para Supabase, obtiene los datos más actualizados desde el servidor.
   * 
   * RECOMENDADO: Usar este método en lugar de getCurrentUser() para Supabase,
   * ya que obtiene datos más actualizados y verifica la sesión en el servidor.
   * 
   * @returns {Promise<Object|null>} Promise que se resuelve con el usuario actual o null
   */
  async getCurrentUserAsync() {
    if (USE_SUPABASE) {
      // MODO PRODUCCIÓN: Obtener desde Supabase (datos actualizados)
      try {
        return await supabaseAuth.getCurrentUser();
      } catch (error) {
        console.error('Error al obtener usuario de Supabase:', error);
        return this.getCurrentUser(); // Fallback a método síncrono
      }
    } else {
      // MODO DESARROLLO: Usar método síncrono
      return this.getCurrentUser();
    }
  }

  /**
   * MÉTODO: isAuthenticated
   * 
   * Verifica si hay un usuario autenticado de forma síncrona.
   * Verifica si existe un usuario en localStorage.
   * 
   * NOTA: Para Supabase, es recomendable usar isAuthenticatedAsync() para verificar
   * la sesión en el servidor de forma más precisa.
   * 
   * @returns {boolean} true si hay un usuario autenticado, false en caso contrario
   */
  isAuthenticated() {
    // Por compatibilidad, verificar localStorage
    // Para una verificación más precisa con Supabase, usar isAuthenticatedAsync
    return this.getCurrentUser() !== null;
  }

  /**
   * MÉTODO: isAuthenticatedAsync
   * 
   * Verifica si hay un usuario autenticado de forma asíncrona.
   * Para Supabase, verifica la sesión en el servidor.
   * 
   * RECOMENDADO: Usar este método en lugar de isAuthenticated() para Supabase,
   * ya que verifica la sesión en el servidor de forma más precisa.
   * 
   * @returns {Promise<boolean>} Promise que se resuelve con true si hay sesión activa, false en caso contrario
   */
  async isAuthenticatedAsync() {
    if (USE_SUPABASE) {
      // MODO PRODUCCIÓN: Verificar sesión en Supabase
      try {
        return await supabaseAuth.isAuthenticated();
      } catch (error) {
        console.error('Error al verificar autenticación:', error);
        return this.isAuthenticated(); // Fallback a método síncrono
      }
    } else {
      // MODO DESARROLLO: Usar método síncrono
      return this.isAuthenticated();
    }
  }

  /**
   * Registrar un nuevo usuario
   * @param {Object} userData - Datos del usuario
   * @param {string} userData.email - Email del usuario
   * @param {string} userData.password - Contraseña
   * @param {string} [userData.username] - Nombre de usuario
   * @param {string} [userData.nombre] - Nombre completo
   * @param {string} [userData.rol] - Rol del usuario (default: 'usuario')
   * @returns {Promise<Object>} Usuario registrado
   */
  async register(userData) {
    if (USE_SUPABASE) {
      try {
        return await supabaseAuth.register(userData);
      } catch (error) {
        console.error('Error al registrar usuario con Supabase:', error);
        throw error;
      }
    } else {
      // Implementación local (solo para desarrollo)
      console.warn('Registro de usuarios no disponible en modo desarrollo local');
      console.warn('Para habilitar el registro, configura Supabase en .env');
      return null;
    }
  }

  /**
   * Restablecer contraseña
   * @param {string} email - Email del usuario
   * @returns {Promise<void>}
   */
  async resetPassword(email) {
    if (USE_SUPABASE) {
      try {
        return await supabaseAuth.resetPassword(email);
      } catch (error) {
        console.error('Error al restablecer contraseña:', error);
        throw error;
      }
    } else {
      console.warn('Restablecimiento de contraseña no disponible en modo desarrollo local');
      return null;
    }
  }

  /**
   * Actualizar contraseña
   * @param {string} newPassword - Nueva contraseña
   * @returns {Promise<void>}
   */
  async updatePassword(newPassword) {
    if (USE_SUPABASE) {
      try {
        return await supabaseAuth.updatePassword(newPassword);
      } catch (error) {
        console.error('Error al actualizar contraseña:', error);
        throw error;
      }
    } else {
      console.warn('Actualización de contraseña no disponible en modo desarrollo local');
      return null;
    }
  }

  /**
   * Forzar actualización del usuario desde Supabase
   * Útil cuando se cambia el rol en la base de datos
   * @returns {Promise<Object|null>} Usuario actualizado o null
   */
  async refreshUser() {
    if (USE_SUPABASE) {
      try {
        return await supabaseAuth.refreshUser();
      } catch (error) {
        console.error('Error al refrescar usuario:', error);
        return null;
      }
    } else {
      // En modo local, simplemente devolver el usuario actual
      return this.getCurrentUser();
    }
  }
}

// Exportar instancia única
export default new AuthService();

