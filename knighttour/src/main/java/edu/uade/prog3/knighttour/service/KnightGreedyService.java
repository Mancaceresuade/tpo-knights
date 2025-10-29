package edu.uade.prog3.knighttour.service;

import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

/**
 * Servicio que implementa la solución del Knight's Tour usando la heurística de Warnsdorff.
 * La estrategia consiste en elegir siempre la casilla con menor cantidad de movimientos futuros posibles.
 */
@Service
public class KnightGreedyService {

    // Movimientos posibles del caballo (8 direcciones)
    private static final int[] ROW_MOVES = {2, 1, -1, -2, -2, -1, 1, 2};
    private static final int[] COL_MOVES = {1, 2, 2, 1, -1, -2, -2, -1};

    /**
     * Resuelve el problema del Knight's Tour usando la heurística greedy de Warnsdorff.
     * 
     * @param n Tamaño del tablero (n×n)
     * @return Matriz n×n con el recorrido del caballo. Las casillas contienen el paso
     *         en que fueron visitadas (0..n²-1), o -1 si están vacías
     */
    public int[][] resolverGreedy(int n) {
        if (n <= 0) {
            throw new IllegalArgumentException("El tamaño del tablero debe ser mayor que 0");
        }

        // Inicializar el tablero con -1 (casillas vacías)
        int[][] tablero = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                tablero[i][j] = -1;
            }
        }

        // El caballo comienza en (0,0) con paso 0
        int filaActual = 0;
        int columnaActual = 0;
        int paso = 0;
        tablero[0][0] = paso;

        // Realizar n²-1 movimientos (ya visitamos la casilla inicial)
        for (int i = 1; i < n * n; i++) {
            paso++;
            
            // Encontrar el próximo movimiento usando la heurística de Warnsdorff
            int[] siguienteMovimiento = encontrarMejorMovimiento(tablero, filaActual, columnaActual, n);
            
            if (siguienteMovimiento == null) {
                // No hay movimientos válidos disponibles
                break;
            }

            // Mover el caballo a la nueva posición
            filaActual = siguienteMovimiento[0];
            columnaActual = siguienteMovimiento[1];
            tablero[filaActual][columnaActual] = paso;
        }

        return tablero;
    }

    /**
     * Encuentra el mejor movimiento según la heurística de Warnsdorff:
     * elige la casilla accesible con menor cantidad de movimientos futuros posibles.
     * 
     * @param tablero Tablero actual
     * @param fila Fila actual del caballo
     * @param columna Columna actual del caballo
     * @param n Tamaño del tablero
     * @return Array [fila, columna] del mejor movimiento, o null si no hay movimientos válidos
     */
    private int[] encontrarMejorMovimiento(int[][] tablero, int fila, int columna, int n) {
        List<Movimiento> movimientosValidos = new ArrayList<>();

        // Probar todos los movimientos posibles
        for (int i = 0; i < 8; i++) {
            int nuevaFila = fila + ROW_MOVES[i];
            int nuevaColumna = columna + COL_MOVES[i];

            // Si el movimiento es válido, calcular cuántos movimientos futuros tiene
            if (esMovimientoValido(tablero, nuevaFila, nuevaColumna, n)) {
                int movimientosFuturos = contarMovimientosFuturos(tablero, nuevaFila, nuevaColumna, n);
                movimientosValidos.add(new Movimiento(nuevaFila, nuevaColumna, movimientosFuturos));
            }
        }

        // Si no hay movimientos válidos, retornar null
        if (movimientosValidos.isEmpty()) {
            return null;
        }

        // Ordenar por cantidad de movimientos futuros (menor es mejor)
        Collections.sort(movimientosValidos, Comparator.comparingInt(m -> m.movimientosFuturos));

        // Retornar el mejor movimiento
        Movimiento mejor = movimientosValidos.get(0);
        return new int[]{mejor.fila, mejor.columna};
    }

    /**
     * Cuenta cuántos movimientos válidos tiene una casilla desde una posición específica.
     * 
     * @param tablero Tablero actual
     * @param fila Fila de la casilla a evaluar
     * @param columna Columna de la casilla a evaluar
     * @param n Tamaño del tablero
     * @return Cantidad de movimientos válidos desde esa casilla
     */
    private int contarMovimientosFuturos(int[][] tablero, int fila, int columna, int n) {
        int count = 0;

        for (int i = 0; i < 8; i++) {
            int nuevaFila = fila + ROW_MOVES[i];
            int nuevaColumna = columna + COL_MOVES[i];

            if (esMovimientoValido(tablero, nuevaFila, nuevaColumna, n)) {
                count++;
            }
        }

        return count;
    }

    /**
     * Verifica si un movimiento es válido (está dentro del tablero y la casilla no ha sido visitada).
     * 
     * @param tablero Tablero actual
     * @param fila Fila a verificar
     * @param columna Columna a verificar
     * @param n Tamaño del tablero
     * @return true si el movimiento es válido
     */
    private boolean esMovimientoValido(int[][] tablero, int fila, int columna, int n) {
        return fila >= 0 && fila < n && 
               columna >= 0 && columna < n && 
               tablero[fila][columna] == -1;
    }

    /**
     * Clase auxiliar para representar un movimiento con su prioridad.
     */
    private static class Movimiento {
        int fila;
        int columna;
        int movimientosFuturos;

        Movimiento(int fila, int columna, int movimientosFuturos) {
            this.fila = fila;
            this.columna = columna;
            this.movimientosFuturos = movimientosFuturos;
        }
    }
}

