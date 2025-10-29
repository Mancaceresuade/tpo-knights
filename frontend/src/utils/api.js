// Usar ruta relativa para aprovechar el proxy de Vite
const API_BASE_URL = '/api/knight';

/**
 * Realiza una petición GET al endpoint de backtracking
 * @param {number} n - Tamaño del tablero (n×n)
 * @returns {Promise<Object>} Respuesta del servidor con el tablero
 */
export const getBacktracking = async (n) => {
  const response = await fetch(`${API_BASE_URL}/backtracking?n=${n}`);
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Error al ejecutar algoritmo backtracking');
  }
  
  return await response.json();
};

/**
 * Realiza una petición GET al endpoint de greedy (Warnsdorff)
 * @param {number} n - Tamaño del tablero (n×n)
 * @returns {Promise<Object>} Respuesta del servidor con el tablero
 */
export const getGreedy = async (n) => {
  const response = await fetch(`${API_BASE_URL}/greedy?n=${n}`);
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Error al ejecutar algoritmo greedy');
  }
  
  return await response.json();
};

/**
 * Realiza una petición POST al endpoint de programación dinámica
 * @param {number[][]} puntos - Matriz de puntos/costos de cada casilla
 * @param {number} k - Cantidad de movimientos permitidos
 * @returns {Promise<Object>} Respuesta del servidor con el puntaje máximo
 */
export const postDynamic = async (puntos, k) => {
  const response = await fetch(`${API_BASE_URL}/dynamic?k=${k}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      puntos: puntos
    })
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Error al ejecutar algoritmo de programación dinámica');
  }
  
  return await response.json();
};

