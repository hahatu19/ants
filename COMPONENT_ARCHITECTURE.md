# React Component Architecture - Ant Simulator

## Component Hierarchy

```
App
├── SimulationProvider (Context)
├── SettingsProvider (Context)
└── MainLayout
    ├── Header
    │   ├── TitleBar
    │   └── PerformanceIndicator
    ├── SimulationContainer
    │   ├── Canvas (ref to HTMLCanvasElement)
    │   └── PheromoneOverlay (optional)
    ├── ControlStrip
    │   ├── PlayPauseButton
    │   ├── ResetButton
    │   ├── SpeedControl
    │   ├── StatsToggle
    │   └── SettingsButton
    ├── StatsPanel (conditional)
    │   ├── MetricsDisplay
    │   └── CloseButton
    └── SettingsModal (conditional)
        ├── ParameterControls
        └── ActionButtons
```

## Core Components

### App.tsx
**Purpose**: Root component, context providers, initialization

```typescript
interface AppProps {}

const App: React.FC<AppProps> = () => {
  // Setup SimulationProvider and SettingsProvider
  // Initialize refs for canvas and simulation
  // Return main layout
};
```

### MainLayout.tsx
**Purpose**: Mobile-optimized layout wrapper

```typescript
interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  // Flex layout: header + canvas + controls
  // Handle viewport resizing
  // Manage safe area insets
};
```

### SimulationCanvas.tsx
**Purpose**: Canvas element and rendering orchestration

```typescript
interface SimulationCanvasProps {
  width: number;
  height: number;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}

const SimulationCanvas: React.FC<SimulationCanvasProps> = ({
  width,
  height,
  onCanvasReady,
}) => {
  // Create and ref canvas element
  // Handle resize events
  // Trigger rendering pipeline
};
```

### Header.tsx
**Purpose**: Top navigation and status bar

```typescript
interface HeaderProps {
  fpsDisplay?: number;
  simulationName?: string;
  onSettingsClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  fpsDisplay,
  simulationName,
  onSettingsClick,
}) => {
  // Title/name display
  // FPS counter
  // Settings menu access
};
```

### ControlStrip.tsx
**Purpose**: Bottom control buttons

```typescript
interface ControlStripProps {
  isRunning: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  onStatsToggle: () => void;
  onSettingsClick: () => void;
  statsVisible: boolean;
}

const ControlStrip: React.FC<ControlStripProps> = ({
  isRunning,
  onPlayPause,
  onReset,
  speed,
  onSpeedChange,
  onStatsToggle,
  onSettingsClick,
  statsVisible,
}) => {
  // Play/pause button
  // Reset button
  // Speed control with presets
  // Stats toggle button
  // Settings button
};
```

### Button Components

#### PlayPauseButton.tsx
```typescript
interface PlayPauseButtonProps {
  isPlaying: boolean;
  onClick: () => void;
}

const PlayPauseButton: React.FC<PlayPauseButtonProps> = ({
  isPlaying,
  onClick,
}) => {
  return (
    <button onClick={onClick} className="control-btn">
      {isPlaying ? '⏸ Pause' : '▶ Play'}
    </button>
  );
};
```

#### ResetButton.tsx
```typescript
interface ResetButtonProps {
  onClick: () => void;
}

const ResetButton: React.FC<ResetButtonProps> = ({ onClick }) => {
  return (
    <button onClick={onClick} className="control-btn">
      ↺ Reset
    </button>
  );
};
```

#### SpeedControl.tsx
```typescript
interface SpeedControlProps {
  currentSpeed: number;
  onSpeedChange: (speed: number) => void;
  minSpeed?: number;
  maxSpeed?: number;
}

const SpeedControl: React.FC<SpeedControlProps> = ({
  currentSpeed,
  onSpeedChange,
  minSpeed = 0.5,
  maxSpeed = 4,
}) => {
  // Speed display
  // +/- buttons or slider
  // Preset options (0.5x, 1x, 2x, 4x)
};
```

### StatsPanel.tsx
**Purpose**: Display simulation metrics

```typescript
interface StatsPanelProps {
  stats: SimulationStats;
  isVisible: boolean;
  onClose: () => void;
}

interface SimulationStats {
  fps: number;
  antCount: number;
  maxAnts: number;
  foodCollected: number;
  efficiency: number;
  elapsedTime: number;
}

const StatsPanel: React.FC<StatsPanelProps> = ({
  stats,
  isVisible,
  onClose,
}) => {
  if (!isVisible) return null;
  
  return (
    <div className="stats-panel">
      <h3>Simulation Stats</h3>
      <MetricRow label="FPS" value={stats.fps} />
      <MetricRow label="Ants" value={`${stats.antCount}/${stats.maxAnts}`} />
      <MetricRow label="Food" value={stats.foodCollected} />
      <MetricRow label="Efficiency" value={`${stats.efficiency}%`} />
      <MetricRow label="Time" value={formatTime(stats.elapsedTime)} />
      <button onClick={onClose}>Close</button>
    </div>
  );
};
```

### SettingsModal.tsx
**Purpose**: Simulation parameter configuration

```typescript
interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SimulationSettings;
  onApply: (settings: SimulationSettings) => void;
}

interface SimulationSettings {
  antCount: number;
  pheromenDecay: number;
  detectionRange: number;
  antSpeed: number;
  foodRespawnTime: number;
  showPheromones: boolean;
  showGrid: boolean;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onApply,
}) => {
  // Sliders for numeric parameters
  // Toggles for boolean flags
  // Preset configurations
  // Apply/Cancel buttons
};
```

### ParameterSlider.tsx
```typescript
interface ParameterSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  displayFormat?: (value: number) => string;
}

const ParameterSlider: React.FC<ParameterSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  displayFormat,
}) => {
  return (
    <div className="slider-container">
      <label>{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
      <span>{displayFormat ? displayFormat(value) : value}</span>
    </div>
  );
};
```

## Context & State Management

### SimulationContext
```typescript
interface SimulationState {
  isRunning: boolean;
  isPaused: boolean;
  speed: number;
  simTime: number;
  stats: SimulationStats;
  settings: SimulationSettings;
}

interface SimulationContextType {
  state: SimulationState;
  play: () => void;
  pause: () => void;
  togglePlayPause: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
  updateSettings: (settings: Partial<SimulationSettings>) => void;
  updateStats: (stats: Partial<SimulationStats>) => void;
}

const SimulationContext = React.createContext<SimulationContextType | undefined>(
  undefined
);
```

### SettingsContext
```typescript
interface SettingsContextType {
  settings: SimulationSettings;
  updateSetting: <K extends keyof SimulationSettings>(
    key: K,
    value: SimulationSettings[K]
  ) => void;
  savePreset: (name: string) => void;
  loadPreset: (name: string) => void;
}

const SettingsContext = React.createContext<SettingsContextType | undefined>(
  undefined
);
```

## Custom Hooks

### useSimulation()
```typescript
interface UseSimulationReturn {
  state: SimulationState;
  play: () => void;
  pause: () => void;
  togglePlayPause: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
}

const useSimulation = (): UseSimulationReturn => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within SimulationProvider');
  }
  return context;
};
```

### useAnimationLoop()
```typescript
type AnimationCallback = (deltaTime: number) => void;

const useAnimationLoop = (callback: AnimationCallback): void => {
  // Setup requestAnimationFrame loop
  // Handle pause/resume
  // Calculate deltaTime
};
```

### useCanvas()
```typescript
interface UseCanvasReturn {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  context: CanvasRenderingContext2D | null;
  width: number;
  height: number;
}

const useCanvas = (): UseCanvasReturn => {
  // Manage canvas reference and 2D context
  // Handle resize events
};
```

### usePerformanceMonitor()
```typescript
interface PerformanceMetrics {
  fps: number;
  frameTime: number;
  simTime: number;
}

const usePerformanceMonitor = (): PerformanceMetrics => {
  // Track FPS using performance.now()
  // Calculate frame times
  // Provide metrics for display
};
```

### useWindowResize()
```typescript
interface WindowSize {
  width: number;
  height: number;
}

const useWindowResize = (): WindowSize => {
  // Track window/viewport dimensions
  // Trigger on resize events
  // Return current dimensions
};
```

### useLocalStorage()
```typescript
const useLocalStorage = <T,>(
  key: string,
  initialValue: T
): [T, (value: T) => void] => {
  // Persist settings to localStorage
  // Load on mount
  // Save on update
};
```

## TypeScript Types

### Simulation Core
```typescript
// Ant position in 2D space
interface Vector2 {
  x: number;
  y: number;
}

// Ant agent state
interface Ant {
  id: number;
  position: Vector2;
  velocity: Vector2;
  direction: number; // radians
  carryingFood: boolean;
  energy: number;
  state: 'searching' | 'found_food' | 'returning' | 'depositing';
  detectionRadius: number;
}

// Food item
interface FoodSource {
  id: number;
  position: Vector2;
  quantity: number;
  maxQuantity: number;
}

// Nest location
interface Nest {
  position: Vector2;
  radius: number;
  foodStored: number;
}

// Pheromone field (grid-based)
interface PheromoneGrid {
  width: number;
  height: number;
  cellSize: number;
  data: Float32Array;
}

// Complete colony state
interface ColonyState {
  ants: Ant[];
  foodSources: FoodSource[];
  nest: Nest;
  pheromoneField: PheromoneGrid;
  time: number;
}
```

### Statistics
```typescript
interface SimulationStats {
  fps: number;
  frameTime: number;
  antCount: number;
  maxAnts: number;
  foodCollected: number;
  foodInProgress: number;
  efficiency: number;
  averageSpeed: number;
  elapsedTime: number;
}
```

## Component Communication

### Top-Down (Props)
- State → Child components
- Event handlers passed as props
- Configuration parameters

### Bottom-Up (Context)
- Simulation state in context
- Settings accessible globally
- Avoid prop drilling deep hierarchies

### Refs
- Canvas element reference
- Direct access to canvas context
- Shared with rendering engine

## Performance Optimization

### React Optimization
- Memoize static components with React.memo
- useCallback for event handlers
- useMemo for expensive calculations
- Lazy load settings modal

### Canvas Rendering
- Separate canvas updates from React render cycle
- Use requestAnimationFrame for animations
- Batch drawing operations
- Minimize context changes

### Simulation
- Run simulation on separate logic, not in React render
- Update canvas directly from game loop
- Throttle UI statistics updates
