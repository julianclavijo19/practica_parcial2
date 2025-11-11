/**
 * ARCHIVO DE FORMATEADORES (formatters.js)
 * 
 * Este archivo contiene funciones para formatear diferentes tipos de datos.
 * Estas funciones se usan para mostrar datos de forma legible en la UI.
 * 
 * FUNCIONES DISPONIBLES:
 * - formatCurrency(): Formatear valores como moneda
 * - formatDate(): Formatear fechas
 * - formatNumber(): Formatear números con separadores de miles
 * - formatPercentage(): Formatear porcentajes
 * - truncateText(): Truncar texto largo
 * - capitalize(): Capitalizar primera letra
 */

import { CURRENCY } from '../config/constants';

/**
 * FUNCIÓN: formatCurrency
 * 
 * Formatea un valor numérico como moneda usando Intl.NumberFormat.
 * 
 * @param {number} value - Valor numérico a formatear
 * @param {string} currency - Código de moneda (por defecto: USD)
 * @param {string} locale - Locale para formateo (por defecto: es-ES)
 * @returns {string} Valor formateado como moneda (ej: "$1,234")
 * 
 * @example
 * formatCurrency(1234.56);        // "$1,235"
 * formatCurrency(1234.56, 'EUR'); // "1.235 €"
 */
export function formatCurrency(value, currency = CURRENCY.CODE, locale = CURRENCY.LOCALE) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',           // Formato de moneda
    currency: currency,          // Código de moneda
    minimumFractionDigits: 0,    // Mínimo de decimales
    maximumFractionDigits: 0     // Máximo de decimales (0 = sin decimales)
  }).format(value);
}

/**
 * FUNCIÓN: formatDate
 * 
 * Formatea una fecha usando Intl.DateTimeFormat.
 * 
 * @param {string|Date} date - Fecha a formatear (string o objeto Date)
 * @param {Object} options - Opciones de formato (year, month, day, etc.)
 * @returns {string} Fecha formateada (ej: "15 ene 2024")
 * 
 * @example
 * formatDate(new Date());                    // "15 ene 2024"
 * formatDate('2024-01-15', { year: 'numeric', month: 'long' }); // "enero 2024"
 */
export function formatDate(date, options = {}) {
  const defaultOptions = {
    year: 'numeric',   // Año completo
    month: 'short',    // Mes abreviado (ene, feb, etc.)
    day: 'numeric'     // Día del mes
  };
  
  // Convertir string a Date si es necesario
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('es-ES', { ...defaultOptions, ...options });
}

/**
 * FUNCIÓN: formatNumber
 * 
 * Formatea un número con separadores de miles usando Intl.NumberFormat.
 * 
 * @param {number} value - Número a formatear
 * @returns {string} Número formateado con separadores de miles (ej: "1,234,567")
 * 
 * @example
 * formatNumber(1234567);  // "1.234.567" (formato español)
 */
export function formatNumber(value) {
  return new Intl.NumberFormat('es-ES').format(value);
}

/**
 * FUNCIÓN: formatPercentage
 * 
 * Formatea un valor como porcentaje.
 * 
 * @param {number} value - Valor a formatear (0-100)
 * @param {number} decimals - Número de decimales (por defecto: 1)
 * @returns {string} Porcentaje formateado (ej: "45.5%")
 * 
 * @example
 * formatPercentage(45.567);     // "45.6%"
 * formatPercentage(45.567, 2);  // "45.57%"
 */
export function formatPercentage(value, decimals = 1) {
  return `${value.toFixed(decimals)}%`;
}

/**
 * FUNCIÓN: truncateText
 * 
 * Trunca un texto si es más largo que la longitud máxima especificada.
 * Agrega "..." al final si se trunca.
 * 
 * @param {string} text - Texto a truncar
 * @param {number} maxLength - Longitud máxima (por defecto: 100)
 * @returns {string} Texto truncado o texto completo si es corto
 * 
 * @example
 * truncateText('Texto muy largo...', 10);  // "Texto muy ..."
 */
export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * FUNCIÓN: capitalize
 * 
 * Capitaliza la primera letra de un texto y convierte el resto a minúsculas.
 * 
 * @param {string} text - Texto a capitalizar
 * @returns {string} Texto capitalizado (ej: "Texto" de "TEXTO" o "texto")
 * 
 * @example
 * capitalize('TEXTO');  // "Texto"
 * capitalize('texto');  // "Texto"
 */
export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

