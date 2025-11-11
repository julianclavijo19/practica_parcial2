/**
 * ARCHIVO DEL CLIENTE DE SUPABASE (client.js)
 * 
 * Este archivo configura y exporta el cliente de Supabase
 * para ser usado en toda la aplicación.
 * 
 * FUNCIONALIDADES:
 * - Crear cliente de Supabase con configuración
 * - Manejar casos donde Supabase no está configurado
 * - Crear cliente dummy como fallback para evitar errores
 * - Configurar opciones de autenticación (auto-refresh, persistencia, etc.)
 * 
 * DEPENDENCIAS:
 * - @supabase/supabase-js: Biblioteca oficial de Supabase
 * - ./config.js: Configuración de Supabase
 */

import { createClient } from '@supabase/supabase-js';
import { SUPABASE_CONFIG, isSupabaseConfigured } from './config.js';

/**
 * CLIENTE DE SUPABASE
 * 
 * Variable que almacena la instancia del cliente de Supabase.
 * Se inicializa al cargar el módulo.
 * 
 * Si Supabase está configurado, se crea un cliente real.
 * Si no está configurado, se crea un cliente dummy para evitar errores.
 * 
 * @type {Object|null}
 */
let supabase = null;

/**
 * INICIALIZAR CLIENTE DE SUPABASE
 * 
 * Se intenta crear el cliente de Supabase con la configuración disponible.
 * Si hay errores, se crean clientes de fallback para evitar que la aplicación se rompa.
 */
try {
  /**
   * CASO 1: SUPABASE ESTÁ CONFIGURADO
   * 
   * Se crea un cliente real de Supabase con las credenciales proporcionadas.
   * Se configuran las opciones de autenticación:
   * - autoRefreshToken: true - Refrescar tokens automáticamente
   * - persistSession: true - Persistir sesión en localStorage
   * - detectSessionInUrl: true - Detectar sesión en la URL (para OAuth)
   */
  if (isSupabaseConfigured()) {
    supabase = createClient(
      SUPABASE_CONFIG.url,
      SUPABASE_CONFIG.anonKey,
      {
        auth: {
          autoRefreshToken: true,    // Refrescar tokens automáticamente
          persistSession: true,      // Persistir sesión en localStorage
          detectSessionInUrl: true   // Detectar sesión en la URL (para OAuth)
        }
      }
    );
    console.log('✅ Cliente de Supabase inicializado correctamente');
  } else {
    /**
     * CASO 2: SUPABASE NO ESTÁ CONFIGURADO
     * 
     * Se crea un cliente dummy con valores por defecto.
     * Este cliente no funcionará pero evitará que la aplicación se rompa.
     * La aplicación funcionará en modo limitado (sin autenticación real).
     */
    console.warn('⚠️ Supabase no está configurado. Variables de entorno faltantes.');
    console.warn('⚠️ La aplicación funcionará en modo limitado hasta que se configuren las variables de entorno.');
    // Crear un cliente con valores por defecto para evitar errores
    // Estos valores no funcionarán pero evitarán que la app se rompa
    const dummyUrl = SUPABASE_CONFIG.url || 'https://placeholder.supabase.co';
    const dummyKey = SUPABASE_CONFIG.anonKey || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';
    
    supabase = createClient(
      dummyUrl,
      dummyKey,
      {
        auth: {
          autoRefreshToken: false,   // No refrescar tokens (no hay configuración)
          persistSession: false,     // No persistir sesión (no hay configuración)
          detectSessionInUrl: false  // No detectar sesión en URL (no hay configuración)
        }
      }
    );
  }
} catch (error) {
  /**
   * CASO 3: ERROR AL INICIALIZAR CLIENTE
   * 
   * Si hay un error al crear el cliente, se intenta crear un cliente de fallback.
   * Si eso también falla, se crea un objeto mínimo con métodos stub
   * para evitar errores de importación en otros módulos.
   */
  console.error('❌ Error al inicializar cliente de Supabase:', error);
  // Crear un cliente mínimo como fallback para que la app no se rompa
  try {
    const dummyUrl = 'https://placeholder.supabase.co';
    const dummyKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';
    supabase = createClient(dummyUrl, dummyKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false
      }
    });
  } catch (fallbackError) {
    /**
     * CASO 4: ERROR CRÍTICO - CREAR OBJETO MÍNIMO
     * 
     * Si todo falla, se crea un objeto mínimo con métodos stub
     * que retornan promesas resueltas con errores.
     * Esto permite que la aplicación se cargue sin errores,
     * pero las funcionalidades de Supabase no estarán disponibles.
     */
    console.error('❌ Error crítico al crear cliente de fallback:', fallbackError);
    // Si todo falla, crear un objeto mínimo para evitar errores de importación
    supabase = {
      auth: {
        getSession: () => Promise.resolve({ data: { session: null }, error: null }),
        signInWithPassword: () => Promise.resolve({ data: null, error: { message: 'Supabase no configurado' } }),
        signOut: () => Promise.resolve({ error: null }),
        onAuthStateChange: () => ({ data: { subscription: null }, unsubscribe: () => {} })
      },
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: () => Promise.resolve({ data: null, error: { message: 'Supabase no configurado' } }),
            single: () => Promise.resolve({ data: null, error: { message: 'Supabase no configurado' } })
          })
        }),
        insert: () => Promise.resolve({ data: null, error: { message: 'Supabase no configurado' } }),
        update: () => ({
          eq: () => ({
            select: () => ({
              single: () => Promise.resolve({ data: null, error: { message: 'Supabase no configurado' } })
            })
          })
        }),
        delete: () => ({
          eq: () => Promise.resolve({ error: { message: 'Supabase no configurado' } })
        })
      })
    };
  }
}

/**
 * EXPORTAR CLIENTE DE SUPABASE
 * 
 * Se exporta el cliente de Supabase para ser usado en toda la aplicación.
 * El cliente puede ser:
 * - Un cliente real (si Supabase está configurado)
 * - Un cliente dummy (si Supabase no está configurado)
 * - Un objeto mínimo con métodos stub (si hay errores críticos)
 */
export { supabase };
export default supabase;

