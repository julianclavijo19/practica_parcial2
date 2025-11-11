/**
 * ARCHIVO DE UTILIDADES (helpers.js)
 * 
 * Este archivo contiene funciones auxiliares generales que se usan en toda la aplicación.
 * Estas funciones proporcionan funcionalidades comunes y reutilizables.
 * 
 * FUNCIONES DISPONIBLES:
 * - generateId(): Generar ID único
 * - debounce(): Función con debounce
 * - sleep(): Esperar un tiempo determinado
 * - getGreeting(): Obtener saludo según la hora
 * - getCurrentTime(): Obtener hora actual formateada
 * - copyToClipboard(): Copiar texto al portapapeles
 * - downloadFile(): Descargar archivo
 * - formatFileSize(): Formatear tamaño de archivo
 */

/**
 * FUNCIÓN: generateId
 * 
 * Genera un ID único combinando la fecha actual en base 36
 * con un número aleatorio en base 36.
 * 
 * USO:
 * Útil para generar IDs únicos para elementos temporales,
 * keys de listas, identificadores de sesión, etc.
 * 
 * @returns {string} ID único generado
 * 
 * @example
 * const id = generateId(); // "l8x3k2j1m9n"
 */
export function generateId() {
  // Convertir timestamp a base 36 y concatenar con número aleatorio en base 36
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * FUNCIÓN: debounce
 * 
 * Crea una función con debounce que retrasa la ejecución de la función
 * hasta que haya pasado un tiempo determinado sin que se llame de nuevo.
 * 
 * ÚTIL PARA:
 * - Búsquedas en tiempo real (evitar búsquedas en cada tecla)
 * - Eventos de scroll (evitar ejecutar función muchas veces)
 * - Redimensionamiento de ventana (evitar ejecutar función muchas veces)
 * 
 * @param {Function} func - Función a ejecutar con debounce
 * @param {number} wait - Tiempo de espera en milisegundos
 * @returns {Function} Función con debounce aplicado
 * 
 * @example
 * const searchFunction = debounce((query) => {
 *   console.log('Buscando:', query);
 * }, 300);
 * 
 * searchFunction('laptop');  // Se ejecuta después de 300ms sin llamadas
 * searchFunction('laptop');  // Cancela la anterior y espera 300ms más
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    // Función que se ejecuta después del tiempo de espera
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    // Limpiar timeout anterior si existe
    clearTimeout(timeout);
    // Crear nuevo timeout
    timeout = setTimeout(later, wait);
  };
}

/**
 * FUNCIÓN: sleep
 * 
 * Espera un tiempo determinado antes de continuar la ejecución.
 * Útil para simular delays, esperar entre peticiones, etc.
 * 
 * @param {number} ms - Milisegundos a esperar
 * @returns {Promise<void>} Promise que se resuelve después del tiempo especificado
 * 
 * @example
 * await sleep(1000); // Espera 1 segundo
 */
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * FUNCIÓN: getGreeting
 * 
 * Obtiene un saludo según la hora del día:
 * - "Buenos días": Antes de las 12:00
 * - "Buenas tardes": Entre las 12:00 y las 18:00
 * - "Buenas noches": Después de las 18:00
 * 
 * @returns {string} Saludo según la hora del día
 * 
 * @example
 * const greeting = getGreeting(); // "Buenos días" (si es antes de las 12:00)
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Buenos días';
  if (hour < 18) return 'Buenas tardes';
  return 'Buenas noches';
}

/**
 * FUNCIÓN: getCurrentTime
 * 
 * Obtiene la hora actual formateada en formato español (HH:MM:SS).
 * 
 * @returns {string} Hora actual formateada (ej: "14:30:45")
 * 
 * @example
 * const time = getCurrentTime(); // "14:30:45"
 */
export function getCurrentTime() {
  return new Date().toLocaleTimeString('es-ES', {
    hour: '2-digit',    // Hora en 2 dígitos (00-23)
    minute: '2-digit',  // Minutos en 2 dígitos (00-59)
    second: '2-digit'   // Segundos en 2 dígitos (00-59)
  });
}

/**
 * FUNCIÓN: copyToClipboard
 * 
 * Copia texto al portapapeles del usuario usando la API del navegador.
 * 
 * @param {string} text - Texto a copiar al portapapeles
 * @returns {Promise<boolean>} true si se copió exitosamente, false en caso contrario
 * 
 * @example
 * const success = await copyToClipboard('Texto a copiar');
 * if (success) {
 *   console.log('Texto copiado exitosamente');
 * }
 */
export async function copyToClipboard(text) {
  try {
    // Usar la API del navegador para copiar al portapapeles
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    // Si falla (navegador no compatible, permisos, etc.), registrar error
    console.error('Error al copiar al portapapeles:', error);
    return false;
  }
}

/**
 * FUNCIÓN: downloadFile
 * 
 * Descarga un archivo con el contenido especificado.
 * Crea un blob, genera una URL temporal, crea un link de descarga,
 * simula un clic y limpia la URL temporal.
 * 
 * @param {string} content - Contenido del archivo a descargar
 * @param {string} filename - Nombre del archivo a descargar
 * @param {string} mimeType - Tipo MIME del archivo (por defecto 'text/plain')
 * 
 * @example
 * downloadFile('Contenido del archivo', 'archivo.txt', 'text/plain');
 */
export function downloadFile(content, filename, mimeType = 'text/plain') {
  // Crear blob con el contenido
  const blob = new Blob([content], { type: mimeType });
  // Crear URL temporal para el blob
  const url = URL.createObjectURL(blob);
  // Crear elemento <a> para descargar
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  // Agregar link al DOM, hacer clic y remover
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Limpiar URL temporal para liberar memoria
  URL.revokeObjectURL(url);
}

/**
 * FUNCIÓN: formatFileSize
 * 
 * Formatea el tamaño de un archivo en bytes a un formato legible
 * (Bytes, KB, MB, GB).
 * 
 * @param {number} bytes - Tamaño del archivo en bytes
 * @returns {string} Tamaño formateado (ej: "1.5 MB")
 * 
 * @example
 * formatFileSize(1024);      // "1 KB"
 * formatFileSize(1048576);   // "1 MB"
 * formatFileSize(15728640);  // "15 MB"
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;  // Factor de conversión (1024 bytes = 1 KB)
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];  // Unidades de tamaño
  // Calcular el índice de la unidad apropiada
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  // Calcular el tamaño en la unidad apropiada y formatear
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

