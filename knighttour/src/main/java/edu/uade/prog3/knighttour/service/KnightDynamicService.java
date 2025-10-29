package edu.uade.prog3.knighttour.service;

import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

/**
 * Servicio que implementa la solución del Knight's Tour usando Programación Dinámica.
 * El objetivo es maximizar la suma de puntos obtenidos al mover el caballo por el tablero.
 */
@Service
public class KnightDynamicService {

    // Movimientos posibles del caballo (8 direcciones)
    private static final int[] ROW_MOVES = {2, 1, -1, -2, -2, -1, 1, 2};
    private static final int[] COL_MOVES = {1, 2, 2, 1, -1, -2, -2, -1};

    /**
     * Resuelve el problema del Knight's Tour usando Programación Dinámica (top-down con memoización).
     * El caballo comienza en (0,0) y puede realizar k movimientos, maximizando la suma de puntos.
     * 
     * @param puntos Matriz con los valores/puntos de cada casilla
     * @param k Cantidad de movimientos permitidos
     * @return Puntaje máximo alcanzable desde (0,0) con k movimientos
     */
    public int resolverDP(int[][] puntos, int k) {
        if (puntos == null || puntos.length == 0 || puntos[0].length == 0) {
            throw new IllegalArgumentException("La matriz de puntos no puede estar vacía");
        }
        
        if (k <= 0) {
            throw new IllegalArgumentException("El número de movimientos k debe ser mayor que 0");
        }

        int n = puntos.length;
        int m = puntos[0].length;

        // Memoización: (fila, columna, movimientosRestantes) -> puntajeMaximo
        Map<String, Integer> memo = new HashMap<>();

        // El caballo comienza en (0,0) con k movimientos disponibles
        // El puntaje inicial incluye el valor de la casilla (0,0)
        return puntos[0][0] + resolverDPRecursivo(puntos, 0, 0, k - 1, n, m, memo);
    }

    /**
     * Método recursivo con memoización para calcular el puntaje máximo.
     * 
     * @param puntos Matriz de puntos
     * @param fila Fila actual
     * @param columna Columna actual
     * @param movimientosRestantes Cantidad de movimientos restantes
     * @param n Cantidad de filas del tablero
     * @param m Cantidad de columnas del tablero
     * @param memo Mapa de memoización
     * @return Puntaje máximo desde (fila, columna) con movimientosRestantes movimientos
     */
    private int resolverDPRecursivo(int[][] puntos, int fila, int columna, 
                                     int movimientosRestantes, int n, int m, 
                                     Map<String, Integer> memo) {
        // Caso base: si no quedan movimientos, no podemos obtener más puntos
        if (movimientosRestantes == 0) {
            return 0;
        }

        // Crear clave para la memoización
        String clave = fila + "," + columna + "," + movimientosRestantes;
        
        // Si ya calculamos este subproblema, retornar el resultado memoizado
        if (memo.containsKey(clave)) {
            return memo.get(clave);
        }

        int maxPuntos = Integer.MIN_VALUE;

        // Probar todos los movimientos posibles desde la posición actual
        for (int i = 0; i < 8; i++) {
            int nuevaFila = fila + ROW_MOVES[i];
            int nuevaColumna = columna + COL_MOVES[i];

            // Verificar si el movimiento es válido
            if (esMovimientoValido(nuevaFila, nuevaColumna, n, m)) {
                // Puntos obtenidos en la nueva casilla
                int puntosGanados = puntos[nuevaFila][nuevaColumna];
                
                // Puntaje máximo desde la nueva posición con movimientosRestantes-1 movimientos
                int puntajeRestante = resolverDPRecursivo(puntos, nuevaFila, nuevaColumna, 
                                                         movimientosRestantes - 1, n, m, memo);
                
                // Calcular el puntaje total de esta rama
                int puntajeTotal = puntosGanados + puntajeRestante;
                
                // Actualizar el máximo
                maxPuntos = Math.max(maxPuntos, puntajeTotal);
            }
        }

        // Si no hay movimientos válidos, el puntaje es 0 (no podemos avanzar)
        if (maxPuntos == Integer.MIN_VALUE) {
            maxPuntos = 0;
        }

        // Memoizar el resultado antes de retornar
        memo.put(clave, maxPuntos);
        return maxPuntos;
    }

    /**
     * Verifica si un movimiento es válido (está dentro del tablero).
     * 
     * @param fila Fila a verificar
     * @param columna Columna a verificar
     * @param n Cantidad de filas del tablero
     * @param m Cantidad de columnas del tablero
     * @return true si el movimiento es válido
     */
    private boolean esMovimientoValido(int fila, int columna, int n, int m) {
        return fila >= 0 && fila < n && columna >= 0 && columna < m;
    }
}

