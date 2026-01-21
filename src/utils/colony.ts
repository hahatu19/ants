import type {
  ColonyState,
  ColonyConfig,
  SimulationStats,
  SimulationSettings,
} from '../types';
import { createAnt } from './ant';
import { createFoodSource, createNest } from './environment';
import { createPheromoneGrid } from './pheromone';

/** Create initial colony state */
export const createColony = (config: ColonyConfig): ColonyState => {
  const nestPosition = {
    x: config.canvasWidth / 2,
    y: config.canvasHeight / 2,
  };

  return {
    ants: Array.from({ length: config.initialAntCount }, (_, i) =>
      createAnt(
        {
          x: nestPosition.x + (Math.random() - 0.5) * 20,
          y: nestPosition.y + (Math.random() - 0.5) * 20,
        },
        i
      )
    ),
    foodSources: Array.from({ length: config.foodSourceCount }, (_, i) =>
      createFoodSource(
        {
          x: Math.random() * config.canvasWidth,
          y: Math.random() * config.canvasHeight,
        },
        100,
        i
      )
    ),
    nest: createNest(nestPosition),
    pheromoneField: createPheromoneGrid(
      config.canvasWidth,
      config.canvasHeight,
      config.pheromoneGridCellSize
    ),
    time: 0,
    paused: false,
    speed: 1.0,
  };
};

/** Create initial simulation statistics */
export const createStats = (): SimulationStats => ({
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

/** Calculate statistics from colony state */
export const calculateStats = (
  colony: ColonyState,
  fps: number,
  frameTime: number,
  maxAnts: number
): SimulationStats => {
  const searchingAnts = colony.ants.filter((a) => a.state === 'searching').length;
  const workingAnts = colony.ants.filter(
    (a) => a.state === 'returning' || a.state === 'found_food'
  ).length;
  const foodInProgress = colony.ants.filter((a) => a.carryingFood).length;
  const totalSpeed = colony.ants.reduce((sum, ant) => sum + ant.speed, 0);
  const activeFoodSources = colony.foodSources.filter(
    (f) => f.quantity > 0
  ).length;

  return {
    fps,
    frameTime,
    antCount: colony.ants.length,
    maxAnts,
    foodCollected: colony.nest.foodStored,
    foodInProgress,
    foodSources: activeFoodSources,
    efficiency:
      colony.ants.length > 0 ? workingAnts / colony.ants.length : 0,
    averageAntSpeed:
      colony.ants.length > 0 ? totalSpeed / colony.ants.length : 0,
    elapsedTime: colony.time,
    searchingAnts,
    workingAnts,
  };
};

/** Validate simulation settings */
export const validateSettings = (
  settings: Partial<SimulationSettings>
): boolean => {
  if (settings.antCount !== undefined && settings.antCount < 1) return false;
  if (settings.antSpeed !== undefined && settings.antSpeed < 0.1) return false;
  if (settings.detectionRange !== undefined && settings.detectionRange < 10)
    return false;
  if (
    settings.pheromoneDecay !== undefined &&
    (settings.pheromoneDecay < 0.9 || settings.pheromoneDecay > 0.999)
  ) {
    return false;
  }
  if (settings.maxAntCount !== undefined && settings.maxAntCount < 1)
    return false;
  if (settings.foodQuantity !== undefined && settings.foodQuantity < 1)
    return false;
  if (settings.foodSourceCount !== undefined && settings.foodSourceCount < 1)
    return false;
  return true;
};

/** Create default colony config from settings */
export const createColonyConfig = (
  canvasWidth: number,
  canvasHeight: number,
  settings: SimulationSettings
): ColonyConfig => ({
  canvasWidth,
  canvasHeight,
  initialAntCount: settings.antCount,
  maxAntCount: settings.maxAntCount,
  pheromoneGridCellSize: settings.pheromoneGridCellSize,
  foodSourceCount: settings.foodSourceCount,
});

/** Reset colony to initial state */
export const resetColony = (config: ColonyConfig): ColonyState =>
  createColony(config);

/** Get next available ant ID */
export const getNextAntId = (colony: ColonyState): number => {
  if (colony.ants.length === 0) return 0;
  return Math.max(...colony.ants.map((a) => a.id)) + 1;
};

/** Get next available food source ID */
export const getNextFoodId = (colony: ColonyState): number => {
  if (colony.foodSources.length === 0) return 0;
  return Math.max(...colony.foodSources.map((f) => f.id)) + 1;
};
