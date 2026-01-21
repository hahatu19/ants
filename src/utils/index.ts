// Vector utilities
export {
  createVector,
  addVector,
  subtractVector,
  scaleVector,
  magnitude,
  magnitudeSquared,
  normalize,
  distance,
  distanceSquared,
  angle,
  fromAngle,
  rotate,
  dot,
  clampMagnitude,
  lerp,
  equals,
  ZERO,
} from './vector';

// Geometry utilities
export {
  isPointInBox,
  isPointInCircle,
  doCirclesOverlap,
  doBoxesOverlap,
  doesCircleOverlapBox,
  createBoxFromCenter,
  createCircle,
  getBoxCenter,
  clampToBounds,
  isInBounds,
  wrapPosition,
} from './geometry';

// Ant utilities
export {
  createAnt,
  isAntAlive,
  canPickupFood,
  isReturning,
  getEnergyPercent,
  getAgePercent,
  depleteEnergy,
  restoreEnergy,
  ageAnt,
  pickupFood,
  depositFood,
  updateStateTime,
  getAntColor,
} from './ant';

// Environment utilities
export {
  createFoodSource,
  createNest,
  isFoodDepleted,
  hasFood,
  getFoodPercent,
  takeFood,
  refillFood,
  addFoodToNest,
  getFoodColor,
  getVisualFoodRadius,
  generateRandomFoodSources,
} from './environment';

// Pheromone utilities
export {
  createPheromoneGrid,
  getGridIndex,
  getGridCoords,
  getPheromoneAt,
  getPheromoneAtCoords,
  addPheromone,
  addPheromoneWithDirection,
  setPheromone,
  getPheromoneDirection,
  getPheromoneDirectionAtCoords,
  getBestPheromoneDirection,
  getPheromoneGradient,
  getStrongestDirection,
  getTrailDirectionAwayFromNest,
  decayPheromones,
  clearPheromones,
  getTotalPheromone,
  getMaxPheromone,
} from './pheromone';

// Colony utilities
export {
  createColony,
  createStats,
  calculateStats,
  validateSettings,
  createColonyConfig,
  resetColony,
  getNextAntId,
  getNextFoodId,
} from './colony';
