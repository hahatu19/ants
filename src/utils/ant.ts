import type { Ant, Vector2 } from '../types';
import { createVector } from './vector';

/** Create a new ant at the given position */
export const createAnt = (position: Vector2, id: number): Ant => ({
  id,
  position: { ...position },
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
  wallBounceTimer: 0,
  followingPheromone: false,
  lastFoodPosition: null,
});

/** Check if an ant is alive */
export const isAntAlive = (ant: Ant): boolean =>
  ant.energy > 0 && ant.age < ant.maxAge;

/** Check if ant can pick up food */
export const canPickupFood = (ant: Ant): boolean =>
  !ant.carryingFood && ant.state === 'searching';

/** Check if ant is returning to nest */
export const isReturning = (ant: Ant): boolean =>
  ant.state === 'returning' || ant.state === 'depositing';

/** Get ant's energy as a percentage (0-1) */
export const getEnergyPercent = (ant: Ant): number =>
  ant.energy / ant.maxEnergy;

/** Get ant's age as a percentage of lifespan (0-1) */
export const getAgePercent = (ant: Ant): number =>
  ant.age / ant.maxAge;

/** Deplete ant's energy by amount */
export const depleteEnergy = (ant: Ant, amount: number): void => {
  ant.energy = Math.max(0, ant.energy - amount);
};

/** Restore ant's energy by amount */
export const restoreEnergy = (ant: Ant, amount: number): void => {
  ant.energy = Math.min(ant.maxEnergy, ant.energy + amount);
};

/** Increment ant's age */
export const ageAnt = (ant: Ant): void => {
  ant.age += 1;
};

/** Set ant to carrying food state */
export const pickupFood = (ant: Ant): void => {
  ant.carryingFood = true;
  ant.state = 'returning';
  ant.stateTime = 0;
};

/** Set ant to deposited food state */
export const depositFood = (ant: Ant): void => {
  ant.carryingFood = false;
  ant.state = 'searching';
  ant.stateTime = 0;
};

/** Update ant's state time */
export const updateStateTime = (ant: Ant, deltaTime: number): void => {
  ant.stateTime += deltaTime;
};

/** Get color based on ant state */
export const getAntColor = (ant: Ant): string => {
  switch (ant.state) {
    case 'searching':
      return '#FF4444'; // Red
    case 'found_food':
      return '#FFAA00'; // Orange
    case 'returning':
      return '#44FF44'; // Green
    case 'depositing':
      return '#4444FF'; // Blue
    default:
      return '#FF4444';
  }
};
