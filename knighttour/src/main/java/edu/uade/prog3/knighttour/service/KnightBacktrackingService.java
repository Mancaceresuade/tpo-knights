package edu.uade.prog3.knighttour.service;

import org.springframework.stereotype.Service;

/**
 * Servicio que implementa la solución del Knight's Tour usando backtracking (búsqueda exhaustiva).
 * El caballo comienza en la posición (0,0) y debe visitar todas las casillas del tablero n×n.
 */
@Service
public class KnightBacktrackingService {

    // Movimientos posibles del caballo (8 direcciones)
    private static final int[] ROW_MOVES = {2, 1, -1, -2, -2, -1, 1, 2};
    private static final int[] COL_MOVES = {1, 2, 2, 1, -1, -2, -2, -1};

    /**
     * Resuelve el problema del Knight's Tour usando backtracking.
     * 
     * @param n Tamaño del tablero (n×n)
     * @return Matriz n×n con el recorrido del caballo. Las casillas contienen el paso
     *         en que fueron visitadas (1..n²), o -1 si están vacías
     * @throws RuntimeException si no se encuentra solución
     */
    public int[][] resolverBacktracking(int n) {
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
        tablero[0][0] = 0;

        // Intentar resolver desde (0,0)
        if (!backtrack(tablero, 0, 0, 1, n)) {
            throw new RuntimeException("No se encontró solución para un tablero de " + n + "×" + n);
        }

        return tablero;
    }

    /**
     * Método recursivo de backtracking para encontrar el recorrido completo.
     * 
     * @param tablero Tablero actual
     * @param fila Fila actual del caballo
     * @param columna Columna actual del caballo
     * @param paso Número de paso actual (cuántas casillas se han visitado)
     * @param n Tamaño del tablero
     * @return true si se encontró una solución completa, false en caso contrario
     */
    private boolean backtrack(int[][] tablero, int fila, int columna, int paso, int n) {
        // Si hemos visitado todas las casillas, hemos encontrado una solución
        if (paso == n * n) {
            return true;
        }

        // Probar todos los movimientos posibles desde la posición actual
        for (int i = 0; i < 8; i++) {
            int nuevaFila = fila + ROW_MOVES[i];
            int nuevaColumna = columna + COL_MOVES[i];

            // Verificar si el movimiento es válido
            if (esMovimientoValido(tablero, nuevaFila, nuevaColumna, n)) {
                // Hacer el movimiento
                tablero[nuevaFila][nuevaColumna] = paso;

                // Recursión: intentar completar el recorrido desde la nueva posición
                if (backtrack(tablero, nuevaFila, nuevaColumna, paso + 1, n)) {
                    return true;
                }

                // Backtrack: deshacer el movimiento si no lleva a solución
                tablero[nuevaFila][nuevaColumna] = -1;
            }
        }

        // Ningún movimiento desde esta posición lleva a una solución
        return false;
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
}

