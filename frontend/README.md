# Knight's Tour - Frontend

Interfaz web en React + Tailwind CSS para visualizar los resultados del problema del Knight's Tour.

## Requisitos

- Node.js 16+ 
- npm o yarn

## Instalación

```bash
npm install
```

## Desarrollo

Para ejecutar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

**Importante**: Asegúrate de que el backend Spring Boot esté ejecutándose en `http://localhost:8080`

## Estructura del Proyecto

```
src/
 ├── App.jsx                  # Componente principal
 ├── components/
 │     ├── Board.jsx          # Visualización del tablero
 │     └── ControlPanel.jsx   # Panel de control con inputs y botones
 └── utils/
       └── api.js             # Funciones para consumir el backend
```

## Build para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`.

