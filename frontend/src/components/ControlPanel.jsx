import React, { useState } from 'react';

/**
 * Componente de panel de control para ejecutar los algoritmos
 * @param {Object} props
 * @param {Function} props.onExecuteBacktracking - Callback para ejecutar backtracking
 * @param {Function} props.onExecuteGreedy - Callback para ejecutar greedy
 * @param {Function} props.onExecuteDynamic - Callback para ejecutar programación dinámica
 * @param {boolean} props.loading - Indica si hay una operación en curso
 */
const ControlPanel = ({ 
  onExecuteBacktracking, 
  onExecuteGreedy, 
  onExecuteDynamic,
  loading,
  executionTime 
}) => {
  const [n, setN] = useState(5);
  const [k, setK] = useState(10);

  const handleBacktracking = () => {
    if (n > 0 && !loading) {
      onExecuteBacktracking(n);
    }
  };

  const handleGreedy = () => {
    if (n > 0 && !loading) {
      onExecuteGreedy(n);
    }
  };

  const handleDynamic = () => {
    if (k > 0 && !loading) {
      // Para el ejemplo de DP, creamos una matriz de puntos simple n×n
      // En una aplicación real, podrías tener un input para ingresar la matriz
      const puntos = [];
      for (let i = 0; i < n; i++) {
        const fila = [];
        for (let j = 0; j < n; j++) {
          // Asignar valores aleatorios o secuenciales
          fila.push((i * n + j) + 1);
        }
        puntos.push(fila);
      }
      onExecuteDynamic(puntos, k);
    }
  };

  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Control del Algoritmo
      </h2>
      
      <div className="space-y-4">
        {/* Input para tamaño del tablero */}
        <div>
          <label htmlFor="n" className="block text-sm font-medium text-gray-700 mb-2">
            Tamaño del tablero (n×n)
          </label>
          <input
            id="n"
            type="number"
            min="3"
            max="10"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value) || 5)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
          <p className="text-xs text-gray-500 mt-1">
            Tamaño recomendado: 3-8 (backtracking puede tardar en tableros grandes)
          </p>
        </div>

        {/* Input para k (movimientos en DP) */}
        <div>
          <label htmlFor="k" className="block text-sm font-medium text-gray-700 mb-2">
            Movimientos permitidos (k) - Solo para DP
          </label>
          <input
            id="k"
            type="number"
            min="1"
            max="50"
            value={k}
            onChange={(e) => setK(parseInt(e.target.value) || 10)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>

        {/* Botones de acción */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
          <button
            onClick={handleBacktracking}
            disabled={loading || n <= 0}
            className={`
              px-6 py-3 rounded-lg font-semibold text-white
              transition-all duration-200
              ${loading || n <= 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-95'
              }
            `}
          >
            {loading ? 'Ejecutando...' : 'Backtracking'}
          </button>

          <button
            onClick={handleGreedy}
            disabled={loading || n <= 0}
            className={`
              px-6 py-3 rounded-lg font-semibold text-white
              transition-all duration-200
              ${loading || n <= 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 hover:shadow-lg active:scale-95'
              }
            `}
          >
            {loading ? 'Ejecutando...' : 'Greedy'}
          </button>

          <button
            onClick={handleDynamic}
            disabled={loading || k <= 0}
            className={`
              px-6 py-3 rounded-lg font-semibold text-white
              transition-all duration-200
              ${loading || k <= 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700 hover:shadow-lg active:scale-95'
              }
            `}
          >
            {loading ? 'Ejecutando...' : 'Dinámica'}
          </button>
        </div>
      </div>
      
      {/* Tiempo de ejecución */}
      {executionTime !== null && executionTime > 0 && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Tiempo de ejecución:</span>{' '}
            {executionTime.toFixed(2)} ms
          </p>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;

