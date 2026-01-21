// =============================================================================
// Vector & Geometry Types
// =============================================================================

/** 2D vector for positions and velocities */
export interface Vector2 {
  x: number;
  y: number;
}

/** Bounding box for collision detection */
export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Circle for collision detection */
export interface Circle {
  center: Vector2;
  radius: number;
}

// =============================================================================
// Ant Agent Types
// =============================================================================

/** Ant behavior states */
export type AntState = 'searching' | 'found_food' | 'returning' | 'depositing';

/** Individual ant */
export interface Ant {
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
  wallBounceTimer: number; // frames since last wall bounce
  followingPheromone: boolean; // true when ant is following a pheromone trail
  lastFoodPosition: Vector2 | null; // remembers where food was found, for pheromone direction
}

// =============================================================================
// Environment Element Types
// =============================================================================

/** Food source */
export interface FoodSource {
  id: number;
  position: Vector2;
  quantity: number;
  maxQuantity: number;
  radius: number;
  depletionRate: number; // per frame
}

/** Nest (colony home) */
export interface Nest {
  position: Vector2;
  radius: number;
  foodStored: number;
  spawnRate: number; // new ants per frame
}

// =============================================================================
// Pheromone System Types
// =============================================================================

/** Grid-based pheromone field with direction to food */
export interface PheromoneGrid {
  width: number;
  height: number;
  cellSize: number;
  data: Float32Array; // row-major 2D array for pheromone strength (0-1)
  direction: Float32Array; // row-major 2D array for direction to food (radians)
  cols: number;
  rows: number;
}

// =============================================================================
// Colony & World Types
// =============================================================================

/** Complete colony state */
export interface ColonyState {
  ants: Ant[];
  foodSources: FoodSource[];
  nest: Nest;
  pheromoneField: PheromoneGrid;
  time: number;
  paused: boolean;
  speed: number;
}

/** Colony configuration for initialization */
export interface ColonyConfig {
  canvasWidth: number;
  canvasHeight: number;
  initialAntCount: number;
  maxAntCount: number;
  pheromoneGridCellSize: number;
  foodSourceCount: number;
}

// =============================================================================
// Statistics Types
// =============================================================================

/** Simulation statistics */
export interface SimulationStats {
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

// =============================================================================
// Configuration Types
// =============================================================================

/** Simulation settings */
export interface SimulationSettings {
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

// =============================================================================
// Constants
// =============================================================================

export const DEFAULT_ANT_COUNT = 100;
export const MAX_ANTS = 5000;
export const PHEROMONE_DECAY_RATE = 0.98;
export const SIMULATION_FPS_TARGET = 60;
export const GRID_CELL_SIZE = 20; // pixels

export const DEFAULT_SETTINGS: SimulationSettings = {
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
