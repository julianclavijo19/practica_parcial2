/**
 * ARCHIVO DE CONFIGURACIÓN DE SUPABASE (config.js)
 * 
 * Este archivo maneja la configuración de Supabase.
 * Las variables de entorno se cargan desde el archivo .env o desde
 * las variables de entorno del sistema (Vercel, etc.).
 * 
 * VARIABLES DE ENTORNO REQUERIDAS:
 * - VITE_SUPABASE_URL: URL del proyecto de Supabase
 * - VITE_SUPABASE_ANON_KEY: Clave anónima pública de Supabase
 * 
 * VARIABLES DE ENTORNO OPCIONALES:
 * - VITE_SUPABASE_POSTGRES_URL: URL de conexión PostgreSQL (solo para referencias)
 * 
 * FUNCIONALIDADES:
 * - Cargar configuración desde variables de entorno
 * - Verificar si Supabase está configurado
 * - Validar que las variables de entorno estén configuradas
 */

/**
 * CONFIGURACIÓN DE SUPABASE
 * 
 * Objeto que contiene la configuración de Supabase.
 * Se carga desde las variables de entorno usando import.meta.env (Vite).
 * 
 * @type {Object}
 * @property {string} url - URL del proyecto de Supabase
 * @property {string} anonKey - Clave anónima pública de Supabase
 * @property {string} postgresUrl - URL de conexión PostgreSQL (opcional)
 */
export const SUPABASE_CONFIG = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  // URL de conexión PostgreSQL (opcional, para referencias)
  postgresUrl: import.meta.env.VITE_SUPABASE_POSTGRES_URL || ''
};

/**
 * FUNCIÓN: isSupabaseConfigured
 * 
 * Verifica si Supabase está configurado correctamente.
 * Comprueba que tanto la URL como la clave anónima estén configuradas
 * y no estén vacías.
 * 
 * @returns {boolean} true si Supabase está configurado, false en caso contrario
 */
export const isSupabaseConfigured = () => {
  return !!(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey && SUPABASE_CONFIG.url !== '' && SUPABASE_CONFIG.anonKey !== '');
};

/**
 * VALIDACIÓN DE CONFIGURACIÓN
 * 
 * Se ejecuta al cargar el módulo para verificar que las variables de entorno
 * estén configuradas. Si no están configuradas, se muestra una advertencia
 * en la consola. Si están configuradas, se muestra un mensaje de éxito.
 */
if (!isSupabaseConfigured()) {
  console.warn(
    '⚠️ Variables de entorno de Supabase no configuradas.\n' +
    'Por favor, configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en las variables de entorno de Vercel'
  );
} else {
  console.log('✅ Configuración de Supabase cargada correctamente');
}

export default SUPABASE_CONFIG;

