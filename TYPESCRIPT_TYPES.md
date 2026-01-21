# TypeScript Types & Development Standards - Ant Simulator

## Complete Type Definitions

### Vector & Geometry
```typescript
// 2D vector for positions and velocities
interface Vector2 {
  x: number;
  y: number;
}

// Create and manipulate vectors
const createVector = (x: number, y: number): Vector2 => ({ x, y });

const addVector = (v1: Vector2, v2: Vector2): Vector2 => ({
  x: v1.x + v2.x,
  y: v1.y + v2.y,
});

const subtractVector = (v1: Vector2, v2: Vector2): Vector2 => ({
  x: v1.x - v2.x,
  y: v1.y - v2.y,
});

const magnitude = (v: Vector2): number => 
  Math.sqrt(v.x * v.x + v.y * v.y);

const normalize = (v: Vector2): Vector2 => {
  const mag = magnitude(v);
  return mag === 0 ? v : { x: v.x / mag, y: v.y / mag };
};

const distance = (v1: Vector2, v2: Vector2): number => 
  magnitude(subtractVector(v1, v2));

// Bounding box for collision detection
interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

const isPointInBox = (point: Vector2, box: BoundingBox): boolean =>
  point.x >= box.x &&
  point.x <= box.x + box.width &&
  point.y >= box.y &&
  point.y <= box.y + box.height;

// Circle for collision detection
interface Circle {
  center: Vector2;
  radius: number;
}

const isPointInCircle = (point: Vector2, circle: Circle): boolean =>
  distance(point, circle.center) <= circle.radius;

const doCirclesOverlap = (c1: Circle, c2: Circle): boolean =>
  distance(c1.center, c2.center) <= c1.radius + c2.radius;
```

### Ant Agent
```typescript
// Ant behavior states
type AntState = 'searching' | 'found_food' | 'returning' | 'depositing';

// Individual ant
interface Ant {
  id: number;
  position: Vector2;
  velocity: Vector2;
  direction: number; // radians, 0 = right
  carryingFood: boolean;
  energy: number;
  maxEnergy: number;
  state: AntState;
  stateTime: number;
  detectionRadius: number;
  speed: number;
  age: number;
  maxAge: number;
  pheromoneTrail: number; // deposited pheromone strength
}

// Ant creation
const createAnt = (position: Vector2, id: number): Ant => ({
  id,
  position,
  velocity: createVector(0, 0),
  direction: Math.random() * Math.PI * 2,
  carryingFood: false,
  energy: 100,
  maxEnergy: 100,
  state: 'searching',
  stateTime: 0,
  detectionRadius: 50,
  speed: 1,
  age: 0,
  maxAge: 6000, // frames
  pheromoneTrail: 1.0,
});

// Check if ant is alive
const isAntAlive = (ant: Ant): boolean => 
  ant.energy > 0 && ant.age < ant.maxAge;
```

### Environment Elements
```typescript
// Food source
interface FoodSource {
  id: number;
  position: Vector2;
  quantity: number;
  maxQuantity: number;
  radius: number;
  depletionRate: number; // per frame
}

const createFoodSource = (
  position: Vector2,
  quantity: number,
  id: number
): FoodSource => ({
  id,
  position,
  quantity,
  maxQuantity: quantity,
  radius: 15,
  depletionRate: 0.001,
});

// Nest (colony home)
interface Nest {
  position: Vector2;
  radius: number;
  foodStored: number;
  spawnRate: number; // new ants per frame
}

const createNest = (position: Vector2): Nest => ({
  position,
  radius: 25,
  foodStored: 0,
  spawnRate: 0.02,
});
```

### Pheromone System
```typescript
// Grid-based pheromone field
interface PheromoneGrid {
  width: number;
  height: number;
  cellSize: number;
  data: Float32Array; // row-major 2D array
  cols: number;
  rows: number;
}

// Create pheromone grid
const createPheromoneGrid = (
  canvasWidth: number,
  canvasHeight: number,
  cellSize: number
): PheromoneGrid => {
  const cols = Math.ceil(canvasWidth / cellSize);
  const rows = Math.ceil(canvasHeight / cellSize);
  return {
    width: canvasWidth,
    height: canvasHeight,
    cellSize,
    data: new Float32Array(cols * rows),
    cols,
    rows,
  };
};

// Get cell index from world position
const getGridIndex = (
  grid: PheromoneGrid,
  pos: Vector2
): number | null => {
  const col = Math.floor(pos.x / grid.cellSize);
  const row = Math.floor(pos.y / grid.cellSize);
  
  if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) {
    return null;
  }
  
  return row * grid.cols + col;
};

// Get pheromone value at position
const getPheromoneAt = (grid: PheromoneGrid, pos: Vector2): number => {
  const index = getGridIndex(grid, pos);
  return index !== null ? grid.data[index] : 0;
};

// Add pheromone at position
const addPheromone = (
  grid: PheromoneGrid,
  pos: Vector2,
  strength: number
): void => {
  const index = getGridIndex(grid, pos);
  if (index !== null) {
    grid.data[index] = Math.min(grid.data[index] + strength, 1.0);
  }
};

// Get gradient direction (for pathfinding)
const getPheromoneGradient = (
  grid: PheromoneGrid,
  pos: Vector2
): number => {
  const cellSize = grid.cellSize;
  const north = getPheromoneAt(grid, { x: pos.x, y: pos.y - cellSize });
  const south = getPheromoneAt(grid, { x: pos.x, y: pos.y + cellSize });
  const east = getPheromoneAt(grid, { x: pos.x + cellSize, y: pos.y });
  const west = getPheromoneAt(grid, { x: pos.x - cellSize, y: pos.y });
  
  return Math.atan2(south - north, east - west);
};
```

### Colony & World
```typescript
// Complete colony state
interface ColonyState {
  ants: Ant[];
  foodSources: FoodSource[];
  nest: Nest;
  pheromoneField: PheromoneGrid;
  time: number;
  paused: boolean;
  speed: number;
}

// Create initial colony
interface ColonyConfig {
  canvasWidth: number;
  canvasHeight: number;
  initialAntCount: number;
  maxAntCount: number;
  pheromoneGridCellSize: number;
  foodSourceCount: number;
}

const createColony = (config: ColonyConfig): ColonyState => ({
  ants: Array.from(
    { length: config.initialAntCount },
    (_, i) => createAnt(
      { 
        x: config.canvasWidth / 2 + (Math.random() - 0.5) * 20,
        y: config.canvasHeight / 2 + (Math.random() - 0.5) * 20,
      },
      i
    )
  ),
  foodSources: Array.from(
    { length: config.foodSourceCount },
    (_, i) => createFoodSource(
      {
        x: Math.random() * config.canvasWidth,
        y: Math.random() * config.canvasHeight,
      },
      100,
      i
    )
  ),
  nest: createNest({
    x: config.canvasWidth / 2,
    y: config.canvasHeight / 2,
  }),
  pheromoneField: createPheromoneGrid(
    config.canvasWidth,
    config.canvasHeight,
    config.pheromoneGridCellSize
  ),
  time: 0,
  paused: false,
  speed: 1.0,
});
```

### Statistics
```typescript
// Simulation statistics
interface SimulationStats {
  fps: number;
  frameTime: number;
  antCount: number;
  maxAnts: number;
  foodCollected: number;
  foodInProgress: number;
  foodSources: number;
  efficiency: number;
  averageAntSpeed: number;
  elapsedTime: number;
  searchingAnts: number;
  workingAnts: number;
}

// Initialize stats
const createStats = (): SimulationStats => ({
  fps: 0,
  frameTime: 0,
  antCount: 0,
  maxAnts: 0,
  foodCollected: 0,
  foodInProgress: 0,
  foodSources: 0,
  efficiency: 0,
  averageAntSpeed: 0,
  elapsedTime: 0,
  searchingAnts: 0,
  workingAnts: 0,
});
```

### Configuration
```typescript
// Simulation settings
interface SimulationSettings {
  // Ant behavior
  antCount: number;
  maxAntCount: number;
  antSpeed: number;
  detectionRange: number;
  
  // Pheromone
  pheromoneDecay: number;
  pheromoneStrength: number;
  pheromoneGridCellSize: number;
  
  // World
  foodRespawnTime: number;
  foodQuantity: number;
  foodSourceCount: number;
  
  // Visualization
  showPheromones: boolean;
  showGrid: boolean;
  antScale: number;
  
  // Physics
  collisionEnabled: boolean;
  maxVelocity: number;
}

const DEFAULT_SETTINGS: SimulationSettings = {
  antCount: 100,
  maxAntCount: 500,
  antSpeed: 1.0,
  detectionRange: 50,
  pheromoneDecay: 0.98,
  pheromoneStrength: 0.8,
  pheromoneGridCellSize: 20,
  foodRespawnTime: 300,
  foodQuantity: 100,
  foodSourceCount: 5,
  showPheromones: true,
  showGrid: false,
  antScale: 1.0,
  collisionEnabled: true,
  maxVelocity: 3.0,
};

// Validate settings
const validateSettings = (settings: Partial<SimulationSettings>): boolean => {
  if (settings.antCount !== undefined && settings.antCount < 1) return false;
  if (settings.antSpeed !== undefined && settings.antSpeed < 0.1) return false;
  if (settings.detectionRange !== undefined && settings.detectionRange < 10) return false;
  if (settings.pheromoneDecay !== undefined && 
      (settings.pheromoneDecay < 0.9 || settings.pheromoneDecay > 0.999)) {
    return false;
  }
  return true;
};
```

## Development Standards

### TypeScript Configuration
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "jsx": "react-jsx",
    "module": "ESNext",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "bundler"
  }
}
```

### Naming Conventions

#### Files
```
Components:           PascalCase.tsx (SimulationCanvas.tsx)
Hooks:               use*.ts (useAnimationLoop.ts)
Utilities:           camelCase.ts (vectorUtils.ts)
Types:               types.ts or index.ts
Contexts:            *Context.ts (SimulationContext.ts)
Simulation Logic:    PascalCase.ts (AntColony.ts, Ant.ts)
```

#### Variables & Functions
```
Boolean:             is*, has*, can* (isAlive, hasFood, canMove)
Event handlers:      handle*, on* (handlePlayClick, onSettingsChange)
Getters:             get* (getGridIndex, getPheromoneAt)
Setters:             set* (setSpeed, setPosition)
Calculators:         calculate* (calculateDistance, calculateEfficiency)
State updaters:      update* (updateAnt, updateStats)
Validators:          is*, validate* (isValidPosition, validateSettings)
Formatters:          format* (formatTime, formatStats)
```

#### Constants
```
// Use UPPER_SNAKE_CASE
const DEFAULT_ANT_COUNT = 100;
const MAX_ANTS = 5000;
const PHEROMONE_DECAY_RATE = 0.98;
const SIMULATION_FPS_TARGET = 60;
const GRID_CELL_SIZE = 20; // pixels
```

### Code Organization

#### Component Structure
```typescript
import React, { useState, useEffect } from 'react';
import type { FC } from 'react';

// Type definitions for component
interface ComponentProps {
  prop1: string;
  prop2: number;
  onEvent?: (data: string) => void;
}

// Component implementation
const MyComponent: FC<ComponentProps> = ({ prop1, prop2, onEvent }) => {
  // State hooks
  const [state, setState] = useState<string>('');
  
  // Effect hooks
  useEffect(() => {
    // Setup
    return () => {
      // Cleanup
    };
  }, []);
  
  // Event handlers
  const handleEvent = () => {
    onEvent?.('data');
  };
  
  // Render
  return (
    <div>{/* JSX here */}</div>
  );
};

export default MyComponent;
```

#### Simulation Logic Structure
```typescript
// Class-based for complex state management
export class AntColony {
  private ants: Ant[];
  private nest: Nest;
  private pheromoneField: PheromoneGrid;
  
  constructor(config: ColonyConfig) {
    // Initialize
  }
  
  // Update simulation by one frame
  update(deltaTime: number): void {
    // Update ants
    // Update environment
    // Calculate new pheromones
  }
  
  // Query methods
  getStats(): SimulationStats {
    // Return current statistics
  }
  
  // Mutation methods
  addFood(position: Vector2, quantity: number): void {
    // Add food source
  }
  
  reset(): void {
    // Reset simulation
  }
}
```

## Avoiding Common Mistakes

### ❌ Don't: Use `any` type
```typescript
const processAnt = (ant: any) => { /* ... */ }; // BAD
```

### ✅ Do: Use explicit types
```typescript
const processAnt = (ant: Ant): void => { /* ... */ }; // GOOD
```

### ❌ Don't: Direct DOM manipulation
```typescript
document.getElementById('myCanvas'); // In component
```

### ✅ Do: Use refs
```typescript
const canvasRef = useRef<HTMLCanvasElement>(null);
// Access: canvasRef.current?.getContext('2d')
```

### ❌ Don't: Heavy computations in render
```typescript
const Component = () => {
  const result = expensiveCalculation(); // Called every render
  return <div>{result}</div>;
};
```

### ✅ Do: Memoize expensive computations
```typescript
const result = useMemo(() => expensiveCalculation(), [deps]);
```

### ❌ Don't: Update simulation in React render
```typescript
const Component = () => {
  // Simulation update happens here - BAD
  colony.update(dt);
  return <canvas />;
};
```

### ✅ Do: Use animation loop separate from React
```typescript
useAnimationLoop((deltaTime) => {
  colony.update(deltaTime);
  render(context, colony);
});
```

## Mobile Performance Guidelines

### Canvas Rendering
```typescript
// Efficient canvas clearing
const clearCanvas = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number
): void => {
  context.fillStyle = '#000000';
  context.fillRect(0, 0, width, height);
};

// Batch drawing operations
const drawAnts = (
  context: CanvasRenderingContext2D,
  ants: Ant[]
): void => {
  context.fillStyle = '#FF0000';
  for (const ant of ants) {
    context.beginPath();
    context.arc(ant.position.x, ant.position.y, 3, 0, Math.PI * 2);
    context.fill();
  }
};
```

### State Updates
```typescript
// Throttle frequent updates
const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): T => {
  let lastCall = 0;
  return ((...args: unknown[]) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  }) as T;
};
```

## Testing Patterns
```typescript
// Mock colony for testing
const createMockColony = (overrides?: Partial<ColonyState>): ColonyState => ({
  ...createColony({ /* default config */ }),
  ...overrides,
});

// Unit test example
describe('Ant', () => {
  it('should deplete energy over time', () => {
    const ant = createAnt({ x: 0, y: 0 }, 0);
    const initialEnergy = ant.energy;
    ant.energy -= 10;
    expect(ant.energy).toBe(initialEnergy - 10);
  });
});
```
