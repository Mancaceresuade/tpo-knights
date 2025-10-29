import React from 'react';

/**
 * Componente de controles para la animación del Knight's Tour
 * @param {Object} props
 * @param {Function} props.onPlay - Callback para iniciar la animación
 * @param {Function} props.onPause - Callback para pausar la animación
 * @param {Function} props.onReset - Callback para reiniciar la animación
 * @param {Function} props.onSpeedChange - Callback cuando cambia la velocidad
 * @param {boolean} props.isPlaying - Indica si la animación está en curso
 * @param {number} props.speed - Velocidad actual en milisegundos
 * @param {number} props.currentStep - Paso actual de la animación
 * @param {number} props.totalSteps - Total de pasos
 */
const AnimationControls = ({
  onPlay,
  onPause,
  onReset,
  onSpeedChange,
  isPlaying,
  speed,
  currentStep,
  totalSteps,
}) => {
  const handleSpeedChange = (e) => {
    const newSpeed = parseInt(e.target.value);
    onSpeedChange(newSpeed);
  };

  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        Controles de Animación
      </h3>

      <div className="space-y-4">
        {/* Información del progreso */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Paso {currentStep + 1} de {totalSteps}
          </p>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Control de velocidad */}
        <div>
          <label htmlFor="speed" className="block text-sm font-medium text-gray-700 mb-2">
            Velocidad: {speed}ms por paso
          </label>
          <input
            id="speed"
            type="range"
            min="100"
            max="1000"
            step="50"
            value={speed}
            onChange={handleSpeedChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Rápido (100ms)</span>
            <span>Lento (1000ms)</span>
          </div>
        </div>

        {/* Botones de control */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={isPlaying ? onPause : onPlay}
            disabled={totalSteps === 0}
            className={`
              px-4 py-2 rounded-lg font-semibold text-white
              transition-all duration-200
              ${totalSteps === 0 || (currentStep >= totalSteps - 1 && isPlaying)
                ? 'bg-gray-400 cursor-not-allowed'
                : isPlaying
                ? 'bg-orange-600 hover:bg-orange-700 hover:shadow-lg'
                : 'bg-green-600 hover:bg-green-700 hover:shadow-lg'
              }
            `}
          >
            {isPlaying ? '⏸ Pausar' : '▶ Iniciar'}
          </button>

          <button
            onClick={onReset}
            disabled={totalSteps === 0 || currentStep === 0}
            className={`
              px-4 py-2 rounded-lg font-semibold text-white
              transition-all duration-200
              ${totalSteps === 0 || currentStep === 0
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'
              }
            `}
          >
            🔄 Reiniciar
          </button>

          <button
            onClick={() => {
              // Avanzar manualmente un paso
              if (!isPlaying && currentStep < totalSteps - 1) {
                // Este control se manejará desde el componente padre
              }
            }}
            disabled={totalSteps === 0 || isPlaying || currentStep >= totalSteps - 1}
            className={`
              px-4 py-2 rounded-lg font-semibold text-white
              transition-all duration-200
              ${totalSteps === 0 || isPlaying || currentStep >= totalSteps - 1
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700 hover:shadow-lg'
              }
            `}
            title="Usa los controles de velocidad para ajustar"
          >
            ➡ Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnimationControls;

