# Ant Colony Food Hunting Simulator - Project Overview

## Project Description
A graphic web application that simulates ant colony food-hunting behaviors in real-time. The application visualizes ants foraging for food, creating and following pheromone trails, and returning to their nest. Optimized for smartphone displays with potential GPU acceleration for handling large numbers of agents.

## Tech Stack
- **Frontend Framework**: React 18+
- **Language**: TypeScript
- **Graphics**: Canvas 2D (primary) or WebGL (if GPU needed later)
- **Rendering**: RequestAnimationFrame for smooth animation
- **State Management**: React Context or Zustand
- **Build Tool**: Vite
- **Platform**: Client-only web app (no backend)
- **Target Device**: Smartphone (iOS/Android)
- **Optional**: GPU.js or Three.js for compute-intensive simulations

## Architecture Overview

### Core Structure
```
src/
├── components/              # React components
│   ├── SimulationCanvas/   # Canvas rendering wrapper
│   ├── Controls/           # Play/pause, speed, reset
│   ├── Statistics/         # Metrics display
│   ├── Layout/             # Mobile layout wrapper
│   └── Settings/           # Simulation parameters
├── simulation/             # Core simulation logic
│   ├── AntColony.ts        # Main colony manager
│   ├── Ant.ts              # Individual ant behavior
│   ├── Environment.ts      # World state (food, nest, pheromones)
│   ├── PheromoneField.ts   # Pheromone diffusion & decay
│   └── Physics.ts          # Movement and collision
├── rendering/              # Graphics rendering
│   ├── CanvasRenderer.ts   # 2D canvas rendering
│   └── WebGLRenderer.ts    # WebGL rendering (future)
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript interfaces
├── utils/                  # Helper functions
├── state/                  # State management
├── styles/                 # Global styles
└── App.tsx                 # Root component
```

### Design Principles
1. **Mobile-First**: Optimized for smartphone screens
2. **Real-Time Animation**: Smooth 60fps performance target
3. **Scalable Simulation**: Support hundreds to thousands of ants
4. **Interactive Visualization**: Play controls, speed adjustment
5. **GPU-Ready**: Architecture supports GPU computation if needed
6. **Type Safety**: Strict TypeScript throughout

## Simulation Core Components

### Ant Agents
- Individual ants with state (position, carrying food, energy)
- Behavior: search, follow pheromones, return to nest
- Collision avoidance and local awareness
- Limited lifespan or energy system

### Environment
- 2D world with defined boundaries
- Nest location (home base)
- Food sources (static or dynamic)
- Grid-based or continuous space

### Pheromone System
- Chemical trails left by ants
- Diffusion over time and space
- Decay mechanism
- Gradient-based pathfinding

### Colony Manager
- Oversee all ants and environment
- Update simulation step-by-step
- Track colony statistics (food collected, efficiency)
- Handle population dynamics

## Key Features
- Real-time ant colony simulation with emergent behaviors
- Interactive visualization with zoom/pan controls
- Play, pause, speed adjustment controls
- Adjustable simulation parameters (ant count, food spawn, pheromone decay)
- Live statistics display (ants working, food collected, efficiency)
- Performance monitoring (FPS, agent count)
- Responsive mobile layout
- Food source placement or randomization

## Development Guidelines
- Use functional components with hooks
- Separate simulation logic from React rendering
- Keep animation loop efficient (canvas or WebGL)
- Implement custom hooks for game loop management
- Use TypeScript with strict mode
- Mobile viewport optimization
- Modular architecture for GPU migration path
