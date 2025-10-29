import React, { useState, useEffect } from 'react';
import ControlPanel from './components/ControlPanel';
import Board from './components/Board';
import AnimationControls from './components/AnimationControls';
import { useAnimationControl } from './hooks/useAnimationControl';
import { getBacktracking, getGreedy, postDynamic } from './utils/api';

/**
 * Componente principal de la aplicación
 */
function App() {
  const [tablero, setTablero] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [algoritmoEjecutado, setAlgoritmoEjecutado] = useState(null);
  const [executionTime, setExecutionTime] = useState(null);

  // Calcular total de pasos basado en el tablero
  const totalSteps = tablero 
    ? Math.max(...tablero.flat().filter(v => v !== -1)) + 1
    : 0;

  // Hook de control de animación
  const animationControl = useAnimationControl(totalSteps, 500);

  // Resetear animación cuando cambia el tablero
  useEffect(() => {
    if (tablero && totalSteps > 0) {
      animationControl.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tablero, totalSteps]);

  /**
   * Maneja la ejecución del algoritmo de backtracking
   */
  const handleBacktracking = async (n) => {
    setLoading(true);
    setError(null);
    setTablero(null);
    setAlgoritmoEjecutado('Backtracking');
    setExecutionTime(null);
    animationControl.reset();

    const startTime = performance.now();

    try {
      const resultado = await getBacktracking(n);
      const endTime = performance.now();
      const elapsed = endTime - startTime;
      
      if (resultado.exito && resultado.tablero) {
        setTablero(resultado.tablero);
        setExecutionTime(elapsed);
      } else {
        throw new Error(resultado.error || 'No se pudo obtener el resultado');
      }
    } catch (err) {
      setError(err.message || 'Error al ejecutar backtracking');
      console.error('Error en backtracking:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Maneja la ejecución del algoritmo greedy
   */
  const handleGreedy = async (n) => {
    setLoading(true);
    setError(null);
    setTablero(null);
    setAlgoritmoEjecutado('Greedy (Warnsdorff)');
    setExecutionTime(null);
    animationControl.reset();

    const startTime = performance.now();

    try {
      const resultado = await getGreedy(n);
      const endTime = performance.now();
      const elapsed = endTime - startTime;
      
      if (resultado.exito && resultado.tablero) {
        setTablero(resultado.tablero);
        setExecutionTime(elapsed);
      } else {
        throw new Error(resultado.error || 'No se pudo obtener el resultado');
      }
    } catch (err) {
      setError(err.message || 'Error al ejecutar greedy');
      console.error('Error en greedy:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Maneja la ejecución del algoritmo de programación dinámica
   */
  const handleDynamic = async (puntos, k) => {
    setLoading(true);
    setError(null);
    setTablero(null);
    setAlgoritmoEjecutado('Programación Dinámica');
    setExecutionTime(null);
    animationControl.reset();

    const startTime = performance.now();

    try {
      const resultado = await postDynamic(puntos, k);
      const endTime = performance.now();
      const elapsed = endTime - startTime;
      
      if (resultado.exito) {
        // Para DP, mostramos la matriz de puntos usada
        // ya que el resultado es solo un puntaje máximo
        setTablero(puntos);
        setExecutionTime(elapsed);
        
        // Mostrar el puntaje máximo en un mensaje
        alert(`Puntaje máximo alcanzable: ${resultado.puntajeMaximo}`);
      } else {
        throw new Error(resultado.error || 'No se pudo obtener el resultado');
      }
    } catch (err) {
      setError(err.message || 'Error al ejecutar programación dinámica');
      console.error('Error en DP:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Knight's Tour
          </h1>
          <p className="text-gray-600">
            Visualizador del problema del Juego del Caballero
          </p>
        </header>

        {/* Panel de control */}
        <div className="mb-6">
          <ControlPanel
            onExecuteBacktracking={handleBacktracking}
            onExecuteGreedy={handleGreedy}
            onExecuteDynamic={handleDynamic}
            loading={loading}
            executionTime={executionTime}
          />
        </div>

        {/* Mensaje de error */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {/* Información del algoritmo ejecutado */}
        {algoritmoEjecutado && !error && (
          <div className="mb-6 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded-lg">
            <p className="font-semibold">
              Algoritmo ejecutado: {algoritmoEjecutado}
            </p>
          </div>
        )}

        {/* Controles de animación */}
        {tablero && tablero.length > 0 && (
          <div className="mb-6">
            <AnimationControls
              onPlay={animationControl.play}
              onPause={animationControl.pause}
              onReset={animationControl.reset}
              onSpeedChange={animationControl.setSpeed}
              isPlaying={animationControl.isPlaying}
              speed={animationControl.speed}
              currentStep={animationControl.currentStep}
              totalSteps={animationControl.totalSteps}
            />
          </div>
        )}

        {/* Tablero */}
        <div className="mb-6">
          <Board tablero={tablero} currentStep={animationControl.currentStep} />
        </div>

        {/* Footer informativo */}
        <footer className="text-center text-sm text-gray-500 mt-8">
          <p>
            Backend: Spring Boot • Frontend: React + Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

