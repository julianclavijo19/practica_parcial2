/**
 * CONFIGURACIÓN DE RUTAS - Vue Router
 * 
 * Este archivo define todas las rutas de la aplicación y los guards de navegación
 * que protegen las rutas que requieren autenticación o roles específicos.
 */

import { createRouter, createWebHistory } from 'vue-router';
import authService from '../services/authService';

// Importar vistas principales
// Las vistas se importan de forma estática para mejor performance inicial
import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/DashboardView.vue';
import HomeView from '../views/HomeView.vue';
import ProductView from '../views/ProductView.vue';
import CategoryView from '../views/CategoryView.vue';
import ClientView from '../views/ClientView.vue';
import StatisticsView from '../views/StatisticsView.vue';

/**
 * DEFINICIÓN DE RUTAS
 * 
 * Cada ruta tiene:
 * - path: La URL de la ruta
 * - name: Nombre único de la ruta (para navegación programática)
 * - component: Componente Vue que se renderiza
 * - meta: Metadatos de la ruta (autenticación, título, etc.)
 * - children: Rutas anidadas (para el dashboard)
 */
const routes = [
  /**
   * RUTA RAÍZ
   * Redirige automáticamente a /login cuando se accede a la raíz
   */
  {
    path: '/',
    redirect: '/login'
  },
  
  /**
   * RUTA DE LOGIN
   * Esta ruta es pública (no requiere autenticación)
   * Si el usuario ya está autenticado, se redirige al dashboard
   */
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: {
      requiresAuth: false,  // Ruta pública
      title: 'Iniciar Sesión'
    }
  },
  
  /**
   * RUTA DEL DASHBOARD
   * Esta es una ruta protegida que requiere autenticación
   * Contiene rutas anidadas (children) para las diferentes secciones
   */
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardView,  // Componente contenedor con navbar y sidebar
    meta: {
      requiresAuth: true,  // Requiere autenticación
      title: 'Dashboard'
    },
    /**
     * RUTAS ANIDADAS
     * Estas rutas se renderizan dentro del componente DashboardView
     * usando <router-view> en el template
     */
    children: [
      /**
       * RUTA HOME (por defecto del dashboard)
       * Se accede como /dashboard o /dashboard/
       */
      {
        path: '',
        name: 'Home',
        component: HomeView,
        meta: {
          requiresAuth: true,
          title: 'Inicio'
        }
      },
      
      /**
       * RUTA DE PRODUCTOS
       * Se accede como /dashboard/productos
       * Muestra el listado y gestión de productos
       */
      {
        path: 'productos',
        name: 'Products',
        component: ProductView,
        meta: {
          requiresAuth: true,
          title: 'Productos'
        }
      },
      
      /**
       * RUTA DE CATEGORÍAS
       * Se accede como /dashboard/categorias
       * Muestra las categorías de productos gaming
       */
      {
        path: 'categorias',
        name: 'Categories',
        component: CategoryView,
        meta: {
          requiresAuth: true,
          title: 'Categorías'
        }
      },
      
      /**
       * RUTA DE CLIENTES
       * Se accede como /dashboard/clientes
       * Muestra el listado de clientes
       */
      {
        path: 'clientes',
        name: 'Clients',
        component: ClientView,
        meta: {
          requiresAuth: true,
          title: 'Clientes'
        }
      },
      
      /**
       * RUTA DE ESTADÍSTICAS
       * Se accede como /dashboard/estadisticas
       * Muestra gráficos y métricas
       */
      {
        path: 'estadisticas',
        name: 'Statistics',
        component: StatisticsView,
        meta: {
          requiresAuth: true,
          title: 'Estadísticas'
        }
      },
      
      /**
       * RUTA DE USUARIOS (SOLO ADMIN)
       * Se accede como /dashboard/usuarios
       * Solo accesible para usuarios con rol 'admin'
       * Se carga con lazy loading para mejor performance
       */
      {
        path: 'usuarios',
        name: 'Users',
        component: () => import('../views/UsersView.vue'),  // Lazy loading
        meta: {
          requiresAuth: true,
          requiresAdmin: true,  // Requiere rol de administrador
          title: 'Gestión de Usuarios'
        }
      }
    ]
  },
  
  /**
   * RUTA 404 - CUALQUIER RUTA NO DEFINIDA
   * Captura todas las rutas que no coinciden con las definidas
   * y redirige al login
   */
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
];

/**
 * CREAR INSTANCIA DEL ROUTER
 * 
 * Se crea el router con:
 * - createWebHistory(): Usa el modo history de HTML5 (URLs limpias sin #)
 * - routes: Array de rutas definido anteriormente
 * - scrollBehavior: Comportamiento del scroll al cambiar de ruta
 */
const router = createRouter({
  history: createWebHistory(),  // Modo history (URLs limpias)
  routes,  // Rutas definidas arriba
  /**
   * COMPORTAMIENTO DEL SCROLL
   * Cuando se navega a una nueva ruta:
   * - Si hay una posición guardada (scroll guardado), restaurarla
   * - Si no, ir al inicio de la página (top: 0)
   */
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;  // Restaurar posición guardada
    } else {
      return { top: 0 };  // Ir al inicio de la página
    }
  }
});

/**
 * GUARD DE NAVEGACIÓN GLOBAL (Navigation Guard)
 * 
 * Este guard se ejecuta ANTES de cada navegación y verifica:
 * 1. Si la ruta requiere autenticación
 * 2. Si la ruta requiere rol de administrador
 * 3. Si el usuario está autenticado
 * 4. Si el usuario tiene los permisos necesarios
 * 
 * @param {Object} to - Ruta de destino
 * @param {Object} from - Ruta de origen
 * @param {Function} next - Función para continuar la navegación
 */
router.beforeEach(async (to, from, next) => {
  console.log('🔍 Router guard - Navegando a:', to.path);
  
  try {
    /**
     * VERIFICAR META FIELDS DE LA RUTA
     * 
     * Se verifica si alguna de las rutas en la cadena (matched) requiere:
     * - Autenticación (requiresAuth)
     * - Rol de administrador (requiresAdmin)
     */
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
    const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin);

    /**
     * ACTUALIZAR TÍTULO DE LA PÁGINA
     * 
     * Se actualiza el título del documento (pestaña del navegador)
     * de forma segura, verificando que document esté disponible
     */
    try {
      if (typeof document !== 'undefined' && document.title !== undefined) {
        document.title = `GamerHub Pro - ${to.meta.title || 'Dashboard'}`;
      }
    } catch (titleError) {
      console.warn('Error al actualizar título:', titleError);
    }

    /**
     * RUTAS PÚBLICAS (NO REQUIEREN AUTENTICACIÓN)
     * 
     * Si la ruta NO requiere autenticación ni admin, se permite el acceso
     * Pero si es /login y el usuario ya está autenticado, se redirige al dashboard
     */
    if (!requiresAuth && !requiresAdmin) {
      // Si es /login, verificar si ya está autenticado
      if (to.path === '/login') {
        try {
          /**
           * VERIFICAR AUTENTICACIÓN CON TIMEOUT
           * 
           * Se usa Promise.race para evitar que la verificación se demore demasiado.
           * Si tarda más de 1.5 segundos, se asume que no está autenticado.
           */
          const isAuthenticated = await Promise.race([
            authService.isAuthenticatedAsync().catch(() => false),
            new Promise(resolve => setTimeout(() => resolve(false), 1500))
          ]);
          
          if (isAuthenticated) {
            // Usuario ya autenticado, redirigir al dashboard
            console.log('✅ Usuario ya autenticado, redirigiendo al dashboard');
            next('/dashboard');
            return;
          } else {
            // Usuario no autenticado, permitir acceso al login
            console.log('ℹ️ Usuario no autenticado, permitiendo acceso al login');
            next();
            return;
          }
        } catch (error) {
          // En caso de error, permitir acceso al login (fallback)
          console.warn('Error al verificar autenticación en login (permitiendo acceso):', error);
          next();
          return;
        }
      }
      
      // Para otras rutas públicas, permitir acceso directamente
      next();
      return;
    }

    /**
     * RUTAS PROTEGIDAS (REQUIEREN AUTENTICACIÓN)
     * 
     * Si la ruta requiere autenticación o rol de admin, se debe verificar:
     * 1. Si el usuario está autenticado
     * 2. Si tiene el rol necesario (si requiere admin)
     */
    console.log('🔐 Ruta requiere autenticación, verificando sesión...');
    
    try {
      /**
       * VERIFICAR AUTENTICACIÓN CON TIMEOUT
       * 
       * Se verifica si el usuario está autenticado con un timeout de 2 segundos
       * para evitar que la aplicación se quede esperando indefinidamente.
       */
      let isAuthenticated = false;
      try {
        const authCheck = authService.isAuthenticatedAsync().catch(() => false);
        const timeout = new Promise(resolve => setTimeout(() => {
          console.warn('⏱️ Timeout al verificar autenticación');
          resolve(false);
        }, 2000));
        
        // Usar Promise.race para tomar el resultado que llegue primero
        isAuthenticated = await Promise.race([authCheck, timeout]);
        console.log('🔐 Resultado de autenticación:', isAuthenticated);
      } catch (authError) {
        console.error('❌ Error al verificar autenticación:', authError);
        isAuthenticated = false;
      }
      
      /**
       * SI NO ESTÁ AUTENTICADO
       * 
       * Si el usuario no está autenticado, se redirige al login
       * para que inicie sesión antes de acceder a la ruta protegida.
       */
      if (!isAuthenticated) {
        console.log('❌ Usuario no autenticado, redirigiendo a login');
        next('/login');
        return;
      }

      /**
       * VERIFICAR ROL DE ADMINISTRADOR
       * 
       * Si la ruta requiere rol de administrador, se verifica que el usuario
       * tenga el rol 'admin'. Si no lo tiene, se redirige al dashboard.
       */
      if (requiresAdmin) {
        try {
          // Obtener usuario actual con timeout
          const userCheck = authService.getCurrentUserAsync().catch(() => null);
          const timeout = new Promise(resolve => setTimeout(() => resolve(null), 2000));
          
          // Obtener usuario (asíncrono o desde localStorage como fallback)
          const currentUser = await Promise.race([userCheck, timeout]) || authService.getCurrentUser();
          
          // Verificar si el usuario es administrador
          if (!currentUser || currentUser.rol !== 'admin') {
            console.warn('⚠️ Acceso denegado: Se requiere rol de administrador');
            next('/dashboard');  // Redirigir al dashboard (no al login)
            return;
          }
          
          console.log('✅ Usuario es administrador, permitiendo acceso');
        } catch (adminError) {
          console.error('❌ Error al verificar rol de administrador:', adminError);
          next('/dashboard');  // En caso de error, redirigir al dashboard
          return;
        }
      }

      /**
       * PERMITIR NAVEGACIÓN
       * 
       * Si todas las verificaciones pasaron correctamente:
       * - Usuario está autenticado
       * - Usuario tiene el rol necesario (si se requiere)
       * Se permite la navegación a la ruta solicitada.
       */
      console.log('✅ Autenticación verificada, permitiendo acceso');
      next();
    } catch (error) {
      /**
       * MANEJO DE ERRORES
       * 
       * Si ocurre un error durante la verificación:
       * - Si la ruta requiere autenticación, redirigir al login
       * - Si no, permitir la navegación (fallback)
       */
      console.error('❌ Error en el guard de navegación:', error);
      if (requiresAuth) {
        next('/login');
        return;
      }
      next();
    }
  } catch (error) {
    /**
     * ERROR CRÍTICO
     * 
     * Si ocurre un error crítico en el router:
     * - Redirigir al login (excepto si ya está en login)
     * - Esto evita bucles infinitos de redirección
     */
    console.error('❌ Error crítico en el router:', error);
    if (to.path !== '/login') {
      next('/login');
    } else {
      next();
    }
  }
});

/**
 * EXPORTAR ROUTER
 * 
 * Se exporta la instancia del router para ser usada en main.js
 */
export default router;
