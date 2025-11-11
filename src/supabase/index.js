/**
 * ARCHIVO DE EXPORTACIÓN DE SUPABASE (index.js)
 * 
 * Este archivo centraliza todas las exportaciones relacionadas con Supabase
 * para facilitar las importaciones en otros archivos.
 * 
 * EXPORTACIONES:
 * - supabase: Cliente de Supabase
 * - SUPABASE_CONFIG: Configuración de Supabase
 * - isSupabaseConfigured: Función para verificar si Supabase está configurado
 * - supabaseAuth: Servicio de autenticación de Supabase
 * 
 * USO:
 * ```javascript
 * import { supabase, isSupabaseConfigured, supabaseAuth } from '@/supabase';
 * ```
 */

export { supabase } from './client.js';
export { SUPABASE_CONFIG, isSupabaseConfigured } from './config.js';
export { default as supabaseAuth } from './auth.js';

