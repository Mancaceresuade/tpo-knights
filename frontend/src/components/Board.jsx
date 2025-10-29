import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Componente que visualiza el tablero del Knight's Tour con animación paso a paso
 * @param {Object} props
 * @param {number[][]} props.tablero - Matriz bidimensional con el recorrido del caballo
 * @param {number} props.currentStep - Paso actual de la animación (0-based)
 */
const Board = ({ tablero, currentStep = -1 }) => {
  // Si no hay tablero, mostrar mensaje
  if (!tablero || tablero.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 border-2 border-gray-300 rounded-lg bg-gray-50">
        <p className="text-gray-500 text-lg">
          Ejecuta un algoritmo para ver el recorrido del caballo
        </p>
      </div>
    );
  }

  const n = tablero.length;

  // Crear un mapa de posiciones: paso -> [fila, columna]
  const positionMap = useMemo(() => {
    const map = new Map();
    tablero.forEach((fila, i) => {
      fila.forEach((valor, j) => {
        if (valor !== -1) {
          map.set(valor, [i, j]);
        }
      });
    });
    return map;
  }, [tablero]);

  // Encontrar la posición del caballo en el paso actual
  const knightPosition = currentStep >= 0 && positionMap.has(currentStep)
    ? positionMap.get(currentStep)
    : positionMap.has(0) ? positionMap.get(0) : null; // Mostrar posición inicial si no hay paso actual

  // Verificar si una celda ha sido visitada hasta el paso actual
  const isVisitedUpToCurrentStep = (value) => {
    if (currentStep < 0) return value === 0; // Solo mostrar posición inicial si no hay paso seleccionado
    return value !== -1 && value <= currentStep;
  };

  // Verificar si una celda es la posición actual del caballo
  const isCurrentPosition = (fila, columna) => {
    if (!knightPosition) return false;
    return knightPosition[0] === fila && knightPosition[1] === columna;
  };

  // Calcular el color de fondo según el estado
  const getCellStyle = (valor, fila, columna) => {
    if (valor === -1) {
      return { backgroundColor: '#F3F4F6', color: '#9CA3AF' }; // Gris para vacías
    }
    
    if (isCurrentPosition(fila, columna)) {
      return { backgroundColor: '#EF4444', color: '#FFFFFF' }; // Rojo para posición actual
    }
    
    if (isVisitedUpToCurrentStep(valor)) {
      // Azul progresivo según el paso
      const normalized = currentStep > 0 ? valor / currentStep : 1;
      const opacity = 0.3 + (normalized * 0.7);
      return {
        backgroundColor: `rgba(59, 130, 246, ${opacity})`, // Azul con variación
        color: '#1F2937',
      };
    }
    
    // Casilla no visitada aún
    return { backgroundColor: '#F3F4F6', color: '#9CA3AF' };
  };

  // Variantes de animación para las celdas
  const cellVariants = {
    hidden: { scale: 0.8, opacity: 0.3 },
    visited: { scale: 1, opacity: 1 },
    current: {
      scale: 1.1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 20 },
    },
  };

  return (
    <div className="border-2 border-gray-300 rounded-lg shadow-lg p-4 bg-white relative">
      <div 
        className="grid gap-1 mx-auto relative"
        style={{ 
          gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
          width: 'fit-content'
        }}
      >
        {tablero.map((fila, i) =>
          fila.map((valor, j) => {
            const isVisited = isVisitedUpToCurrentStep(valor);
            const isCurrent = isCurrentPosition(i, j);
            const style = getCellStyle(valor, i, j);

            return (
              <motion.div
                key={`${i}-${j}`}
                className={`
                  aspect-square 
                  flex items-center justify-center
                  border border-gray-400 rounded
                  font-semibold text-sm
                  relative
                  ${valor === 0 ? 'ring-2 ring-yellow-400' : ''}
                `}
                style={{
                  ...style,
                  minWidth: '50px',
                  minHeight: '50px',
                }}
                variants={cellVariants}
                initial="hidden"
                animate={
                  isCurrent
                    ? 'current'
                    : isVisited
                    ? 'visited'
                    : 'hidden'
                }
                transition={{ duration: 0.3 }}
                title={valor === -1 ? 'Casilla vacía' : `Paso ${valor}`}
              >
                {/* Mostrar número del paso si está visitada */}
                {isVisited && !isCurrent && valor !== -1 && (
                  <span className="text-xs font-bold">{valor}</span>
                )}
                
                {/* Mostrar emoji del caballo en la posición actual */}
                {isCurrent && (
                  <motion.span
                    className="text-2xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    🐴
                  </motion.span>
                )}
                
                {/* Mostrar paso 0 (posición inicial) sin caballo */}
                {valor === 0 && !isCurrent && (
                  <span className="text-xs font-bold text-yellow-800">0</span>
                )}
              </motion.div>
            );
          })
        )}
      </div>
      
      {tablero && tablero.length > 0 && (
        <div className="mt-4 text-center text-sm text-gray-600">
          <p>
            Tablero {n}×{n} • 
            {currentStep >= 0 ? ` Paso actual: ${currentStep}` : ' Ejecuta la animación'}
          </p>
          {knightPosition && (
            <p className="text-xs mt-1">
              Posición del caballo: ({knightPosition[0]}, {knightPosition[1]})
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Board;
