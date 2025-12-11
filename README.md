# Flight Scheduler Demo

Prototipo de componente **Flight Scheduler** - Agenda interactiva tipo timeline para gestión de vuelos de equipos de rampa en aeropuerto LATAM.

## 🚀 Demo

Este proyecto está preparado para desplegar en [Vercel](https://vercel.com).

## 📋 Características

- **Timeline horizontal (24h)** con operadores en eje Y
- **Bloques de vuelo** proporcionales a su duración
- **Tipos visuales diferenciados:**
  - Carga (↑) - borde magenta
  - Descarga (↓) - borde azul
  - Descanso - fondo gris
  - Fuera de turno - borde punteado
- **Detección de solapamientos** con indicador visual
- **Línea de tiempo actual** en tiempo real
- **Scroll horizontal y vertical**

## 🛠️ Tecnologías

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4

## 📦 Instalación

```bash
npm install
```

## 🏃 Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🏗️ Build

```bash
npm run build
```

## 📁 Estructura

```
src/
├── app/
│   ├── page.tsx        # Página principal
│   ├── layout.tsx      # Layout con metadata
│   └── globals.css     # Estilos globales
└── components/
    └── FlightScheduler/
        ├── FlightScheduler.tsx   # Componente principal
        ├── TeamsSidebar.tsx      # Lista de operadores
        ├── TimelineGrid.tsx      # Grid con timeline
        ├── TimelineRow.tsx       # Fila por operador
        ├── TimelineBlock.tsx     # Bloque de asignación
        ├── TimelineHeader.tsx    # Cabecera de horas
        ├── CurrentTimeLine.tsx   # Indicador hora actual
        ├── icons.tsx             # Iconos SVG
        ├── mockData.ts           # Datos de prueba
        ├── types.ts              # Tipos TypeScript
        ├── utils.ts              # Utilidades
        └── index.ts              # Exports
```

## 🎯 Spike Técnico

Este prototipo es parte de un spike técnico para evaluar la viabilidad de construir una agenda interactiva nativa vs usar librerías externas.

**Resultado:** Solución nativa recomendada (9.25/10)
