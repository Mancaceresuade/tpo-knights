package edu.uade.prog3.knighttour.controller;

import edu.uade.prog3.knighttour.service.KnightBacktrackingService;
import edu.uade.prog3.knighttour.service.KnightDynamicService;
import edu.uade.prog3.knighttour.service.KnightGreedyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * Controlador REST para los diferentes algoritmos del Knight's Tour.
 */
@RestController
@RequestMapping("/api/knight")
public class KnightController {

    @Autowired
    private KnightBacktrackingService backtrackingService;

    @Autowired
    private KnightGreedyService greedyService;

    @Autowired
    private KnightDynamicService dynamicService;

    /**
     * Endpoint para resolver el Knight's Tour usando backtracking.
     * 
     * @param n Tamaño del tablero (n×n)
     * @return JSON con el tablero resultante
     */
    @GetMapping("/backtracking")
    public ResponseEntity<Map<String, Object>> resolverBacktracking(
            @RequestParam(value = "n", defaultValue = "5") int n) {
        
        try {
            // Validación
            if (n <= 0) {
                return ResponseEntity.badRequest()
                    .body(crearRespuestaError("El parámetro n debe ser mayor que 0"));
            }

            // Ejecutar el servicio
            int[][] resultado = backtrackingService.resolverBacktracking(n);

            // Preparar respuesta
            Map<String, Object> respuesta = new HashMap<>();
            respuesta.put("algoritmo", "backtracking");
            respuesta.put("n", n);
            respuesta.put("tablero", resultado);
            respuesta.put("exito", true);

            return ResponseEntity.ok(respuesta);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(crearRespuestaError(e.getMessage()));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(crearRespuestaError(e.getMessage()));
        }
    }

    /**
     * Endpoint para resolver el Knight's Tour usando la heurística greedy de Warnsdorff.
     * 
     * @param n Tamaño del tablero (n×n)
     * @return JSON con el tablero resultante
     */
    @GetMapping("/greedy")
    public ResponseEntity<Map<String, Object>> resolverGreedy(
            @RequestParam(value = "n", defaultValue = "5") int n) {
        
        try {
            // Validación
            if (n <= 0) {
                return ResponseEntity.badRequest()
                    .body(crearRespuestaError("El parámetro n debe ser mayor que 0"));
            }

            // Ejecutar el servicio
            int[][] resultado = greedyService.resolverGreedy(n);

            // Preparar respuesta
            Map<String, Object> respuesta = new HashMap<>();
            respuesta.put("algoritmo", "greedy (Warnsdorff)");
            respuesta.put("n", n);
            respuesta.put("tablero", resultado);
            respuesta.put("exito", true);

            return ResponseEntity.ok(respuesta);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(crearRespuestaError(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(crearRespuestaError("Error al ejecutar algoritmo greedy: " + e.getMessage()));
        }
    }

    /**
     * Endpoint para resolver el Knight's Tour usando Programación Dinámica.
     * 
     * @param k Cantidad de movimientos permitidos
     * @param requestBody JSON con la matriz de puntos
     * @return JSON con el puntaje máximo obtenido
     */
    @PostMapping("/dynamic")
    public ResponseEntity<Map<String, Object>> resolverDynamic(
            @RequestParam(value = "k", defaultValue = "10") int k,
            @RequestBody Map<String, Object> requestBody) {
        
        try {
            // Validación
            if (k <= 0) {
                return ResponseEntity.badRequest()
                    .body(crearRespuestaError("El parámetro k debe ser mayor que 0"));
            }

            // Extraer la matriz de puntos del request body
            if (!requestBody.containsKey("puntos")) {
                return ResponseEntity.badRequest()
                    .body(crearRespuestaError("El body debe contener el campo 'puntos' con la matriz"));
            }

            Object puntosObj = requestBody.get("puntos");
            if (!(puntosObj instanceof java.util.List)) {
                return ResponseEntity.badRequest()
                    .body(crearRespuestaError("El campo 'puntos' debe ser una matriz (lista de listas)"));
            }

            // Convertir la lista de listas a un array bidimensional
            java.util.List<?> listaPuntos = (java.util.List<?>) puntosObj;
            int n = listaPuntos.size();
            if (n == 0) {
                return ResponseEntity.badRequest()
                    .body(crearRespuestaError("La matriz de puntos no puede estar vacía"));
            }

            int[][] puntos = new int[n][];
            for (int i = 0; i < n; i++) {
                Object filaObj = listaPuntos.get(i);
                if (!(filaObj instanceof java.util.List)) {
                    return ResponseEntity.badRequest()
                        .body(crearRespuestaError("Cada fila de 'puntos' debe ser una lista"));
                }
                java.util.List<?> fila = (java.util.List<?>) filaObj;
                puntos[i] = new int[fila.size()];
                for (int j = 0; j < fila.size(); j++) {
                    Object valorObj = fila.get(j);
                    if (valorObj instanceof Number) {
                        puntos[i][j] = ((Number) valorObj).intValue();
                    } else {
                        return ResponseEntity.badRequest()
                            .body(crearRespuestaError("Todos los valores de la matriz deben ser números"));
                    }
                }
            }

            // Ejecutar el servicio
            int puntajeMaximo = dynamicService.resolverDP(puntos, k);

            // Preparar respuesta
            Map<String, Object> respuesta = new HashMap<>();
            respuesta.put("algoritmo", "programación dinámica");
            respuesta.put("k", k);
            respuesta.put("puntajeMaximo", puntajeMaximo);
            respuesta.put("exito", true);

            return ResponseEntity.ok(respuesta);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(crearRespuestaError(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(crearRespuestaError("Error al ejecutar algoritmo DP: " + e.getMessage()));
        }
    }

    /**
     * Método auxiliar para crear una respuesta de error estandarizada.
     * 
     * @param mensaje Mensaje de error
     * @return Mapa con la estructura de error
     */
    private Map<String, Object> crearRespuestaError(String mensaje) {
        Map<String, Object> respuesta = new HashMap<>();
        respuesta.put("exito", false);
        respuesta.put("error", mensaje);
        return respuesta;
    }
}

