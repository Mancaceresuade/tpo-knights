import { useState, useEffect, useRef } from 'react';

/**
 * Hook personalizado para controlar la animación paso a paso del Knight's Tour
 * @param {number} totalSteps - Total de pasos en el recorrido
 * @param {number} initialSpeed - Velocidad inicial en milisegundos
 * @returns {Object} Estado y funciones de control de la animación
 */
export const useAnimationControl = (totalSteps = 0, initialSpeed = 500) => {
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);
  const intervalRef = useRef(null);

  // Limpiar el intervalo cuando el componente se desmonte o cuando cambie isPlaying
  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Crear intervalo para avanzar automáticamente
    intervalRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speed);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed, totalSteps]);

  // Reiniciar cuando cambia totalSteps (nuevo tablero cargado)
  useEffect(() => {
    if (totalSteps > 0) {
      setCurrentStep(0);
      setIsPlaying(false);
    } else {
      setCurrentStep(-1);
      setIsPlaying(false);
    }
  }, [totalSteps]);

  const play = () => {
    if (currentStep >= totalSteps - 1) {
      // Si ya terminó, reiniciar
      setCurrentStep(0);
    }
    setIsPlaying(true);
  };

  const pause = () => {
    setIsPlaying(false);
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const setSpeedValue = (newSpeed) => {
    setSpeed(newSpeed);
  };

  return {
    currentStep,
    isPlaying,
    speed,
    play,
    pause,
    reset,
    setSpeed: setSpeedValue,
    totalSteps,
  };
};

