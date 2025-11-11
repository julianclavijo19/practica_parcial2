/**
 * CONFIGURACIÓN DE API (api.js)
 * 
 * Este archivo configura el cliente HTTP (Axios) para comunicarse con la API externa.
 * 
 * FUNCIONALIDADES:
 * - Configuración base del cliente Axios
 * - URL base de la API
 * - Timeout de peticiones
 * - Headers por defecto
 * - Interceptores de request (antes de enviar)
 * - Interceptores de response (después de recibir)
 * - Manejo centralizado de errores
 * 
 * API EXTERNA: DummyJSON
 * - URL: https://dummyjson.com
 * - Tipo: REST API
 * - Propósito: Datos de prueba para desarrollo
 */

import axios from 'axios';

/**
 * URL BASE DE LA API
 * 
 * Esta es la URL base de la API externa (DummyJSON).
 * Todas las peticiones se harán a esta URL.
 */
export const API_BASE_URL = 'https://dummyjson.com';

/**
 * CREAR INSTANCIA DE AXIOS
 * 
 * Se crea una instancia de Axios con configuración personalizada.
 * Esta instancia se usa en todos los servicios para hacer peticiones HTTP.
 * 
 * CONFIGURACIÓN:
 * - baseURL: URL base de la API (todas las peticiones se hacen a esta URL)
 * - timeout: Tiempo máximo de espera (10 segundos)
 * - headers: Headers por defecto (Content-Type: application/json)
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,  // URL base de la API
  timeout: 10000,         // Timeout de 10 segundos
  headers: {
    'Content-Type': 'application/json'  // Tipo de contenido JSON
  }
});

/**
 * INTERCEPTOR DE REQUEST (ANTES DE ENVIAR)
 * 
 * Este interceptor se ejecuta ANTES de enviar cada petición HTTP.
 * Permite modificar la configuración de la petición antes de enviarla.
 * 
 * USOS COMUNES:
 * - Agregar tokens de autenticación
 * - Agregar headers personalizados
 * - Modificar la URL
 * - Agregar parámetros
 * - Logging de peticiones
 */
apiClient.interceptors.request.use(
  (config) => {
    /**
     * AQUÍ SE PUEDEN AGREGAR HEADERS DE AUTENTICACIÓN
     * 
     * Ejemplo:
     * const token = localStorage.getItem('authToken');
     * if (token) {
     *   config.headers.Authorization = `Bearer ${token}`;
     * }
     */
    return config;
  },
  (error) => {
    /**
     * MANEJO DE ERRORES EN REQUEST
     * 
     * Si ocurre un error al configurar la petición,
     * se rechaza la Promise con el error.
     */
    return Promise.reject(error);
  }
);

/**
 * INTERCEPTOR DE RESPONSE (DESPUÉS DE RECIBIR)
 * 
 * Este interceptor se ejecuta DESPUÉS de recibir la respuesta de la API.
 * Permite procesar la respuesta antes de que llegue al código que hizo la petición.
 * 
 * USOS COMUNES:
 * - Procesar respuestas
 * - Manejo centralizado de errores
 * - Transformar datos
 * - Logging de respuestas
 * - Manejo de tokens expirados
 */
apiClient.interceptors.response.use(
  (response) => {
    /**
     * RESPUESTA EXITOSA
     * 
     * Si la respuesta es exitosa (status 200-299),
     * se retorna la respuesta sin modificaciones.
     */
    return response;
  },
  (error) => {
    /**
     * MANEJO CENTRALIZADO DE ERRORES
     * 
     * Si ocurre un error en la respuesta (status 400-599),
     * se registra el error y se rechaza la Promise.
     * 
     * TIPOS DE ERRORES:
     * - 400: Bad Request (petición incorrecta)
     * - 401: Unauthorized (no autenticado)
     * - 403: Forbidden (no autorizado)
     * - 404: Not Found (recurso no encontrado)
     * - 500: Internal Server Error (error del servidor)
     * - Network Error: Error de red
     */
    console.error('Error en la API:', error);
    return Promise.reject(error);
  }
);

/**
 * EXPORTAR CLIENTE DE API
 * 
 * Se exporta la instancia de Axios configurada para ser usada en los servicios.
 */
export default apiClient;

