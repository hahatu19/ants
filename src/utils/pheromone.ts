import type { PheromoneGrid, Vector2 } from '../types';

/** Create a pheromone grid with direction support */
export const createPheromoneGrid = (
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
    direction: new Float32Array(cols * rows), // direction to food in radians
    cols,
    rows,
  };
};

/** Get grid index from world position */
export const getGridIndex = (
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

/** Get column and row from world position */
export const getGridCoords = (
  grid: PheromoneGrid,
  pos: Vector2
): { col: number; row: number } | null => {
  const col = Math.floor(pos.x / grid.cellSize);
  const row = Math.floor(pos.y / grid.cellSize);

  if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) {
    return null;
  }

  return { col, row };
};

/** Get pheromone value at position */
export const getPheromoneAt = (grid: PheromoneGrid, pos: Vector2): number => {
  const index = getGridIndex(grid, pos);
  return index !== null ? grid.data[index] : 0;
};

/** Get pheromone value at grid coordinates */
export const getPheromoneAtCoords = (
  grid: PheromoneGrid,
  col: number,
  row: number
): number => {
  if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) {
    return 0;
  }
  return grid.data[row * grid.cols + col];
};

/** Add pheromone at position (legacy - no direction) */
export const addPheromone = (
  grid: PheromoneGrid,
  pos: Vector2,
  strength: number
): void => {
  const index = getGridIndex(grid, pos);
  if (index !== null) {
    grid.data[index] = Math.min(grid.data[index] + strength, 1.0);
  }
};

/**
 * Add pheromone with direction to food source.
 * The direction indicates which way to go to find food.
 * When multiple ants deposit pheromones, the direction is averaged
 * weighted by pheromone strength.
 */
export const addPheromoneWithDirection = (
  grid: PheromoneGrid,
  pos: Vector2,
  strength: number,
  directionToFood: number
): void => {
  const index = getGridIndex(grid, pos);
  if (index === null) return;

  const oldStrength = grid.data[index];
  const oldDirection = grid.direction[index];
  const newStrength = Math.min(oldStrength + strength, 1.0);

  if (oldStrength < 0.001) {
    // No existing pheromone, just set the direction
    grid.direction[index] = directionToFood;
  } else {
    // Blend directions weighted by strength
    // Convert to unit vectors, average, then back to angle
    const oldWeight = oldStrength;
    const newWeight = strength;
    const totalWeight = oldWeight + newWeight;

    const oldX = Math.cos(oldDirection) * oldWeight;
    const oldY = Math.sin(oldDirection) * oldWeight;
    const newX = Math.cos(directionToFood) * newWeight;
    const newY = Math.sin(directionToFood) * newWeight;

    const avgX = (oldX + newX) / totalWeight;
    const avgY = (oldY + newY) / totalWeight;

    grid.direction[index] = Math.atan2(avgY, avgX);
  }

  grid.data[index] = newStrength;
};

/** Get pheromone direction at position (direction to food) */
export const getPheromoneDirection = (
  grid: PheromoneGrid,
  pos: Vector2
): number | null => {
  const index = getGridIndex(grid, pos);
  if (index === null) return null;
  if (grid.data[index] < 0.01) return null; // No significant pheromone
  return grid.direction[index];
};

/** Get pheromone direction at grid coordinates */
export const getPheromoneDirectionAtCoords = (
  grid: PheromoneGrid,
  col: number,
  row: number
): number | null => {
  if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) {
    return null;
  }
  const index = row * grid.cols + col;
  if (grid.data[index] < 0.01) return null;
  return grid.direction[index];
};

/**
 * Get the best direction to follow from current position.
 * Samples the current cell and neighboring cells, returns the direction
 * from the cell with strongest pheromone.
 * This is what searching ants use to follow trails to food.
 */
export const getBestPheromoneDirection = (
  grid: PheromoneGrid,
  pos: Vector2
): { direction: number; strength: number; found: boolean } => {
  const cellSize = grid.cellSize;

  // Check current cell first
  const currentStrength = getPheromoneAt(grid, pos);
  const currentDir = getPheromoneDirection(grid, pos);

  if (currentStrength < 0.01 || currentDir === null) {
    return { direction: 0, strength: 0, found: false };
  }

  // Sample neighboring cells to find strongest signal
  let bestStrength = currentStrength;
  let bestDirection = currentDir;

  const offsets = [
    { dx: cellSize, dy: 0 },
    { dx: -cellSize, dy: 0 },
    { dx: 0, dy: cellSize },
    { dx: 0, dy: -cellSize },
    { dx: cellSize, dy: cellSize },
    { dx: cellSize, dy: -cellSize },
    { dx: -cellSize, dy: cellSize },
    { dx: -cellSize, dy: -cellSize },
  ];

  for (const offset of offsets) {
    const neighborPos = { x: pos.x + offset.dx, y: pos.y + offset.dy };
    const strength = getPheromoneAt(grid, neighborPos);
    const dir = getPheromoneDirection(grid, neighborPos);

    if (strength > bestStrength && dir !== null) {
      bestStrength = strength;
      bestDirection = dir;
    }
  }

  return { direction: bestDirection, strength: bestStrength, found: true };
};

/** Set pheromone at position */
export const setPheromone = (
  grid: PheromoneGrid,
  pos: Vector2,
  value: number
): void => {
  const index = getGridIndex(grid, pos);
  if (index !== null) {
    grid.data[index] = Math.max(0, Math.min(value, 1.0));
  }
};

/** Get gradient direction for pathfinding (returns angle in radians) */
export const getPheromoneGradient = (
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

/** Get strongest pheromone direction from neighboring cells */
export const getStrongestDirection = (
  grid: PheromoneGrid,
  pos: Vector2
): { direction: number; strength: number } => {
  const cellSize = grid.cellSize;
  const directions = [
    { dx: 0, dy: -cellSize, angle: -Math.PI / 2 },  // North
    { dx: cellSize, dy: -cellSize, angle: -Math.PI / 4 },  // NE
    { dx: cellSize, dy: 0, angle: 0 },  // East
    { dx: cellSize, dy: cellSize, angle: Math.PI / 4 },  // SE
    { dx: 0, dy: cellSize, angle: Math.PI / 2 },  // South
    { dx: -cellSize, dy: cellSize, angle: (3 * Math.PI) / 4 },  // SW
    { dx: -cellSize, dy: 0, angle: Math.PI },  // West
    { dx: -cellSize, dy: -cellSize, angle: (-3 * Math.PI) / 4 },  // NW
  ];

  let maxStrength = 0;
  let bestDirection = 0;

  for (const dir of directions) {
    const strength = getPheromoneAt(grid, {
      x: pos.x + dir.dx,
      y: pos.y + dir.dy,
    });
    if (strength > maxStrength) {
      maxStrength = strength;
      bestDirection = dir.angle;
    }
  }

  return { direction: bestDirection, strength: maxStrength };
};

/**
 * Get trail direction for searching ants.
 * This finds the direction along a pheromone trail that leads AWAY from high concentrations
 * (away from nest, toward food sources).
 *
 * Logic: Look at 8 neighboring cells. For searching ants, we want to follow the trail
 * but move toward WEAKER pheromone (away from nest where it's strongest).
 * We look for cells that have pheromone (on the trail) but less than current position.
 */
export const getTrailDirectionAwayFromNest = (
  grid: PheromoneGrid,
  pos: Vector2,
  currentDirection: number
): { direction: number; strength: number; foundTrail: boolean } => {
  const cellSize = grid.cellSize;
  const currentStrength = getPheromoneAt(grid, pos);

  // If we're not on a trail, can't follow it
  if (currentStrength < 0.01) {
    return { direction: currentDirection, strength: 0, foundTrail: false };
  }

  const directions = [
    { dx: 0, dy: -cellSize, angle: -Math.PI / 2 },  // North
    { dx: cellSize, dy: -cellSize, angle: -Math.PI / 4 },  // NE
    { dx: cellSize, dy: 0, angle: 0 },  // East
    { dx: cellSize, dy: cellSize, angle: Math.PI / 4 },  // SE
    { dx: 0, dy: cellSize, angle: Math.PI / 2 },  // South
    { dx: -cellSize, dy: cellSize, angle: (3 * Math.PI) / 4 },  // SW
    { dx: -cellSize, dy: 0, angle: Math.PI },  // West
    { dx: -cellSize, dy: -cellSize, angle: (-3 * Math.PI) / 4 },  // NW
  ];

  // Find cells that are on the trail (have pheromone) but weaker than current
  // This means we're moving away from nest (where pheromone is strongest)
  let bestDirection = currentDirection;
  let bestScore = -Infinity;
  let foundTrail = false;

  for (const dir of directions) {
    const neighborStrength = getPheromoneAt(grid, {
      x: pos.x + dir.dx,
      y: pos.y + dir.dy,
    });

    // Skip cells with no pheromone (off the trail)
    if (neighborStrength < 0.005) continue;

    // Prefer cells with pheromone that's weaker (leading away from nest)
    // But also consider forward momentum (prefer directions close to current heading)
    const angleDiff = Math.abs(normalizeAngle(dir.angle - currentDirection));
    const forwardBonus = angleDiff < Math.PI / 2 ? 0.5 : 0; // Bonus for moving forward-ish

    // Score: prefer weaker pheromone (away from nest) + forward momentum
    // We want to stay on trail (has pheromone) but move toward weaker areas
    const score = (currentStrength - neighborStrength) + forwardBonus + neighborStrength * 0.1;

    if (score > bestScore && neighborStrength > 0) {
      bestScore = score;
      bestDirection = dir.angle;
      foundTrail = true;
    }
  }

  return { direction: bestDirection, strength: currentStrength, foundTrail };
};

/** Normalize angle to -PI to PI */
const normalizeAngle = (angle: number): number => {
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
};

/** Apply decay to all pheromones */
export const decayPheromones = (grid: PheromoneGrid, decayRate: number): void => {
  for (let i = 0; i < grid.data.length; i++) {
    grid.data[i] *= decayRate;
    // Clamp very small values to zero to prevent accumulation of tiny values
    if (grid.data[i] < 0.001) {
      grid.data[i] = 0;
    }
  }
};

/** Clear all pheromones and directions */
export const clearPheromones = (grid: PheromoneGrid): void => {
  grid.data.fill(0);
  grid.direction.fill(0);
};

/** Get total pheromone in grid (for debugging/stats) */
export const getTotalPheromone = (grid: PheromoneGrid): number => {
  let total = 0;
  for (let i = 0; i < grid.data.length; i++) {
    total += grid.data[i];
  }
  return total;
};

/** Get max pheromone value in grid */
export const getMaxPheromone = (grid: PheromoneGrid): number => {
  let max = 0;
  for (let i = 0; i < grid.data.length; i++) {
    if (grid.data[i] > max) {
      max = grid.data[i];
    }
  }
  return max;
};
