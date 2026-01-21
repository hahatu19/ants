import type { FoodSource, Nest, Vector2 } from '../types';

/** Create a new food source */
export const createFoodSource = (
  position: Vector2,
  quantity: number,
  id: number
): FoodSource => ({
  id,
  position: { ...position },
  quantity,
  maxQuantity: quantity,
  radius: 15,
  depletionRate: 0.001,
});

/** Create a nest at the given position */
export const createNest = (position: Vector2): Nest => ({
  position: { ...position },
  radius: 25,
  foodStored: 0,
  spawnRate: 0.02,
});

/** Check if food source is depleted */
export const isFoodDepleted = (food: FoodSource): boolean =>
  food.quantity <= 0;

/** Check if food source has food remaining */
export const hasFood = (food: FoodSource): boolean =>
  food.quantity > 0;

/** Get food quantity as percentage (0-1) */
export const getFoodPercent = (food: FoodSource): number =>
  food.quantity / food.maxQuantity;

/** Take food from a food source */
export const takeFood = (food: FoodSource, amount: number = 1): number => {
  const taken = Math.min(food.quantity, amount);
  food.quantity -= taken;
  return taken;
};

/** Refill food source to maximum */
export const refillFood = (food: FoodSource): void => {
  food.quantity = food.maxQuantity;
};

/** Add food to nest storage */
export const addFoodToNest = (nest: Nest, amount: number = 1): void => {
  nest.foodStored += amount;
};

/** Get food color based on remaining quantity */
export const getFoodColor = (food: FoodSource): string => {
  const percent = getFoodPercent(food);
  if (percent > 0.66) return '#44FF44'; // Green - plenty
  if (percent > 0.33) return '#FFFF44'; // Yellow - moderate
  return '#FF4444'; // Red - low
};

/** Calculate food source radius based on quantity (visual scaling) */
export const getVisualFoodRadius = (food: FoodSource): number => {
  const minRadius = 5;
  const percent = getFoodPercent(food);
  return minRadius + (food.radius - minRadius) * percent;
};

/** Generate random food sources within bounds */
export const generateRandomFoodSources = (
  count: number,
  width: number,
  height: number,
  quantity: number,
  nestPosition: Vector2,
  minDistanceFromNest: number = 100
): FoodSource[] => {
  const sources: FoodSource[] = [];
  let id = 0;

  while (sources.length < count) {
    const x = Math.random() * width;
    const y = Math.random() * height;

    // Check distance from nest
    const dx = x - nestPosition.x;
    const dy = y - nestPosition.y;
    const distFromNest = Math.sqrt(dx * dx + dy * dy);

    if (distFromNest >= minDistanceFromNest) {
      sources.push(createFoodSource({ x, y }, quantity, id++));
    }
  }

  return sources;
};
