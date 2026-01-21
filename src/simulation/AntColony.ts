import type {
  Ant,
  Nest,
  FoodSource,
  PheromoneGrid,
  ColonyConfig,
  SimulationStats,
} from '../types';
import {
  createAnt,
  createNest,
  createFoodSource,
  createPheromoneGrid,
  decayPheromones,
  addPheromoneWithDirection,
  getBestPheromoneDirection,
  distance,
  fromAngle,
  addVector,
} from '../utils';

export class AntColony {
  private ants: Ant[] = [];
  private nest: Nest;
  private foodSources: FoodSource[] = [];
  private pheromoneField: PheromoneGrid;
  private config: ColonyConfig;
  private time: number = 0;
  private nextAntId: number = 0;
  private nextFoodId: number = 0;

  constructor(config: ColonyConfig) {
    this.config = config;

    // Create nest at center
    this.nest = createNest({
      x: config.canvasWidth / 2,
      y: config.canvasHeight / 2,
    });

    // Create initial ants around nest
    for (let i = 0; i < config.initialAntCount; i++) {
      const ant = createAnt(
        {
          x: this.nest.position.x + (Math.random() - 0.5) * 20,
          y: this.nest.position.y + (Math.random() - 0.5) * 20,
        },
        this.nextAntId++
      );
      this.ants.push(ant);
    }

    // Create food sources (with margin from borders)
    const foodMargin = 30; // Keep food sources away from edges
    for (let i = 0; i < config.foodSourceCount; i++) {
      this.foodSources.push(
        createFoodSource(
          {
            x: foodMargin + Math.random() * (config.canvasWidth - foodMargin * 2),
            y: foodMargin + Math.random() * (config.canvasHeight - foodMargin * 2),
          },
          100,
          this.nextFoodId++
        )
      );
    }

    // Create pheromone grid
    this.pheromoneField = createPheromoneGrid(
      config.canvasWidth,
      config.canvasHeight,
      config.pheromoneGridCellSize
    );
  }

  /** Update simulation by one frame */
  update(deltaTime: number): void {
    this.time += deltaTime;

    // Update each ant
    for (const ant of this.ants) {
      this.updateAnt(ant, deltaTime);
    }

    // Ants live forever - no removal of dead ants

    // Decay pheromones (0.9975 = sqrt(0.995) for ~2x lifetime)
    decayPheromones(this.pheromoneField, 0.9975);
  }

  /** Update a single ant's behavior */
  private updateAnt(ant: Ant, deltaTime: number): void {
    // Track state time only (no aging or energy depletion - ants live forever)
    ant.stateTime += deltaTime;

    // Run behavior based on state
    if (ant.state === 'searching') {
      this.antSearch(ant);
    } else if (ant.state === 'returning') {
      this.antReturn(ant);
    }

    // Move ant
    this.moveAnt(ant, deltaTime);

    // Keep ant in bounds (but give newly searching ants a grace period to leave nest area)
    if (!(ant.state === 'searching' && ant.stateTime < 5)) {
      this.keepInBounds(ant);
    }
  }

  /** Ant searching for food behavior */
  private antSearch(ant: Ant): void {
    // Check for nearby food
    for (const food of this.foodSources) {
      if (food.quantity > 0) {
        const dist = distance(ant.position, food.position);
        if (dist < food.radius + ant.detectionRadius) {
          // Found food nearby, move toward it
          const dx = food.position.x - ant.position.x;
          const dy = food.position.y - ant.position.y;
          ant.direction = Math.atan2(dy, dx);

          // If close enough, pick up food
          if (dist < food.radius) {
            food.quantity -= 1;
            ant.carryingFood = true;
            ant.state = 'returning';
            ant.stateTime = 0;
            // Remember food position for pheromone direction
            ant.lastFoodPosition = { x: food.position.x, y: food.position.y };
            // Turn around to head back to nest
            ant.direction += Math.PI;
          }
          return;
        }
      }
    }

    // Follow pheromone trail if we're on one
    // New system: pheromones store direction TO food, so just follow that direction
    const { direction: trailDir, found: foundTrail } = getBestPheromoneDirection(
      this.pheromoneField,
      ant.position
    );

    if (foundTrail) {
      // Follow the stored direction to food with slight randomness
      ant.direction = trailDir + (Math.random() - 0.5) * 0.3;
      ant.followingPheromone = true;
    } else {
      // Not on a trail
      if (ant.followingPheromone) {
        // Was following pheromone but lost the trail - switch to random search
        ant.followingPheromone = false;
      }
      // Random wandering to find a trail or food
      ant.direction += (Math.random() - 0.5) * 0.5;
    }
  }

  /** Ant returning to nest behavior */
  private antReturn(ant: Ant): void {
    // Only deposit pheromone trail if carrying food and we know where food is
    if (ant.carryingFood && ant.lastFoodPosition) {
      // Calculate direction FROM current position TO food source
      const dx = ant.lastFoodPosition.x - ant.position.x;
      const dy = ant.lastFoodPosition.y - ant.position.y;
      const directionToFood = Math.atan2(dy, dx);

      // Deposit pheromone with direction pointing to food
      addPheromoneWithDirection(this.pheromoneField, ant.position, 1.0, directionToFood);
      // Also deposit in nearby cells for wider trail
      addPheromoneWithDirection(
        this.pheromoneField,
        { x: ant.position.x + 10, y: ant.position.y },
        0.5,
        directionToFood
      );
      addPheromoneWithDirection(
        this.pheromoneField,
        { x: ant.position.x - 10, y: ant.position.y },
        0.5,
        directionToFood
      );
      addPheromoneWithDirection(
        this.pheromoneField,
        { x: ant.position.x, y: ant.position.y + 10 },
        0.5,
        directionToFood
      );
      addPheromoneWithDirection(
        this.pheromoneField,
        { x: ant.position.x, y: ant.position.y - 10 },
        0.5,
        directionToFood
      );
    }

    // Move toward nest
    const dx = this.nest.position.x - ant.position.x;
    const dy = this.nest.position.y - ant.position.y;
    const distToNest = Math.sqrt(dx * dx + dy * dy);

    ant.direction = Math.atan2(dy, dx);

    // If reached nest, deposit food
    if (distToNest < this.nest.radius) {
      if (ant.carryingFood) {
        this.nest.foodStored += 1;
        ant.carryingFood = false;
      }
      // Clear food position memory
      ant.lastFoodPosition = null;
      ant.state = 'searching';
      ant.stateTime = 0;
      // Restore some energy at nest
      ant.energy = Math.min(ant.maxEnergy, ant.energy + 20);

      // Check for pheromone trails around the nest edge to follow
      const trailDirection = this.findBestTrailFromNest();
      if (trailDirection !== null) {
        // Found a pheromone trail - follow it toward food
        ant.direction = trailDirection;
        ant.followingPheromone = true;
      } else {
        // No trail found - pick a random safe direction
        ant.direction = this.getSafeDirection();
        ant.followingPheromone = false;
      }

      // Move ant to edge of nest so it can leave
      ant.position = {
        x: this.nest.position.x + Math.cos(ant.direction) * (this.nest.radius + 5),
        y: this.nest.position.y + Math.sin(ant.direction) * (this.nest.radius + 5),
      };
    }
  }

  /** Find the best pheromone trail direction from the nest edge */
  private findBestTrailFromNest(): number | null {
    const { canvasWidth, canvasHeight } = this.config;
    const nestRadius = this.nest.radius;
    const sampleDistance = nestRadius + 30; // Sample points just outside the nest

    let bestDirection: number | null = null;
    let bestStrength = 0.02; // Minimum threshold to consider a trail

    // Sample 16 directions around the nest
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const sampleX = this.nest.position.x + Math.cos(angle) * sampleDistance;
      const sampleY = this.nest.position.y + Math.sin(angle) * sampleDistance;

      // Skip if sample point is outside canvas bounds
      if (sampleX < 20 || sampleX > canvasWidth - 20 ||
          sampleY < 20 || sampleY > canvasHeight - 20) {
        continue;
      }

      // Use the new direction-aware function to get the trail direction to food
      const { direction: trailDir, strength, found } = getBestPheromoneDirection(
        this.pheromoneField,
        { x: sampleX, y: sampleY }
      );

      if (found && strength > bestStrength) {
        bestStrength = strength;
        // Use the stored direction to food, not the angle from nest
        bestDirection = trailDir;
      }
    }

    return bestDirection;
  }

  /** Get a random direction that points toward the interior of the canvas */
  private getSafeDirection(): number {
    const { canvasWidth, canvasHeight } = this.config;
    const margin = 50; // Stay away from edges

    // Try up to 10 times to find a safe direction
    for (let i = 0; i < 10; i++) {
      const dir = Math.random() * Math.PI * 2;
      const testX = this.nest.position.x + Math.cos(dir) * 100;
      const testY = this.nest.position.y + Math.sin(dir) * 100;

      // Check if this direction leads to a safe area
      if (testX > margin && testX < canvasWidth - margin &&
          testY > margin && testY < canvasHeight - margin) {
        return dir;
      }
    }

    // Fallback: point toward center of canvas
    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;
    return Math.atan2(centerY - this.nest.position.y, centerX - this.nest.position.x) +
           (Math.random() - 0.5) * Math.PI; // Add some randomness
  }

  /** Move ant based on direction and speed */
  private moveAnt(ant: Ant, deltaTime: number): void {
    const velocity = fromAngle(ant.direction, ant.speed * deltaTime);
    ant.position = addVector(ant.position, velocity);
    ant.velocity = velocity;
  }

  /** Keep ant within canvas bounds */
  private keepInBounds(ant: Ant): void {
    const margin = 5;
    const { canvasWidth, canvasHeight } = this.config;
    let hitWall = false;

    // Clamp position to bounds
    if (ant.position.x < margin) {
      ant.position.x = margin;
      hitWall = true;
    } else if (ant.position.x > canvasWidth - margin) {
      ant.position.x = canvasWidth - margin;
      hitWall = true;
    }

    if (ant.position.y < margin) {
      ant.position.y = margin;
      hitWall = true;
    } else if (ant.position.y > canvasHeight - margin) {
      ant.position.y = canvasHeight - margin;
      hitWall = true;
    }

    // If hit a wall, switch to returning state to go back home
    if (hitWall) {
      ant.state = 'returning';
      ant.stateTime = 0;
      // Point toward nest
      const dx = this.nest.position.x - ant.position.x;
      const dy = this.nest.position.y - ant.position.y;
      ant.direction = Math.atan2(dy, dx);
    }
  }

  /** Get all ants */
  getAnts(): Ant[] {
    return this.ants;
  }

  /** Get nest */
  getNest(): Nest {
    return this.nest;
  }

  /** Get food sources */
  getFoodSources(): FoodSource[] {
    return this.foodSources;
  }

  /** Get pheromone field */
  getPheromoneField(): PheromoneGrid {
    return this.pheromoneField;
  }

  /** Get simulation statistics */
  getStats(): SimulationStats {
    const searchingAnts = this.ants.filter((a) => a.state === 'searching').length;
    const workingAnts = this.ants.filter((a) => a.state === 'returning').length;

    return {
      fps: 0, // Set by renderer
      frameTime: 0, // Set by renderer
      antCount: this.ants.length,
      maxAnts: this.config.maxAntCount,
      foodCollected: this.nest.foodStored,
      foodInProgress: this.ants.filter((a) => a.carryingFood).length,
      foodSources: this.foodSources.filter((f) => f.quantity > 0).length,
      efficiency: this.ants.length > 0 ? workingAnts / this.ants.length : 0,
      averageAntSpeed:
        this.ants.length > 0
          ? this.ants.reduce((sum, a) => sum + a.speed, 0) / this.ants.length
          : 0,
      elapsedTime: this.time,
      searchingAnts,
      workingAnts,
    };
  }

  /** Reset simulation */
  reset(): void {
    this.ants = [];
    this.nextAntId = 0;
    this.time = 0;

    // Recreate ants
    for (let i = 0; i < this.config.initialAntCount; i++) {
      const ant = createAnt(
        {
          x: this.nest.position.x + (Math.random() - 0.5) * 20,
          y: this.nest.position.y + (Math.random() - 0.5) * 20,
        },
        this.nextAntId++
      );
      this.ants.push(ant);
    }

    // Reset food sources
    for (const food of this.foodSources) {
      food.quantity = food.maxQuantity;
    }

    // Clear pheromones and directions
    this.pheromoneField.data.fill(0);
    this.pheromoneField.direction.fill(0);

    // Reset nest
    this.nest.foodStored = 0;
  }

  /** Start a new game with new random food locations */
  newGame(): void {
    this.ants = [];
    this.nextAntId = 0;
    this.nextFoodId = 0;
    this.time = 0;

    // Recreate ants
    for (let i = 0; i < this.config.initialAntCount; i++) {
      const ant = createAnt(
        {
          x: this.nest.position.x + (Math.random() - 0.5) * 20,
          y: this.nest.position.y + (Math.random() - 0.5) * 20,
        },
        this.nextAntId++
      );
      this.ants.push(ant);
    }

    // Create new food sources at random locations (with margin from borders)
    const foodMargin = 30; // Keep food sources away from edges
    this.foodSources = [];
    for (let i = 0; i < this.config.foodSourceCount; i++) {
      this.foodSources.push(
        createFoodSource(
          {
            x: foodMargin + Math.random() * (this.config.canvasWidth - foodMargin * 2),
            y: foodMargin + Math.random() * (this.config.canvasHeight - foodMargin * 2),
          },
          100,
          this.nextFoodId++
        )
      );
    }

    // Clear pheromones and directions
    this.pheromoneField.data.fill(0);
    this.pheromoneField.direction.fill(0);

    // Reset nest
    this.nest.foodStored = 0;
  }
}
