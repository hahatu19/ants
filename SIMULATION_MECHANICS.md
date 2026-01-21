# Ant Colony Simulation - Mechanics & Behaviors

## World Environment

### Coordinate System
- **Origin**: Top-left corner (0, 0)
- **X-axis**: Horizontal (left to right)
- **Y-axis**: Vertical (top to bottom)
- **Units**: Pixels (scalable based on zoom level)

### World Boundaries
- **Size**: Dynamic based on canvas/viewport
- **Edges**: Ants cannot move beyond world boundaries
- **Wrapping**: Optional toroidal space (wraps around)

### Key Locations
- **Nest**: Central base location where ants spawn and deposit food
  - Position: Configurable (default: center)
  - Size: Circular area with defined radius
- **Food Sources**: Scattered resources ants collect
  - Static or dynamic placement
  - Regenerate or deplete over time
  - Detectable within certain range

## Ant Behavior System

### Ant States
```
SEARCHING → FOUND_FOOD → RETURNING → DEPOSITING → SEARCHING
```

#### State Details

**SEARCHING**
- Ants move randomly or follow pheromone gradients
- When no pheromone detected, random walk
- When pheromone detected, move toward stronger signal
- When food detected (within detection radius), transition to FOUND_FOOD

**FOUND_FOOD**
- Ant picks up food unit
- Begins moving toward nest
- Deposits pheromone trail for other ants to follow
- Transition to RETURNING

**RETURNING**
- Ant moves toward nest using pheromone trail or direct memory
- If nest is in range, transition to DEPOSITING
- If pheromone trail is lost, may search for new path

**DEPOSITING**
- Ant reaches nest and drops food
- Updates food counter
- Resets carrying state
- Transition back to SEARCHING

### Movement Mechanics

#### Speed
- Base speed: Configurable (e.g., 1-2 pixels per frame)
- Carrying food: May reduce speed by factor (0.8x)
- Speed influenced by pheromone concentration

#### Direction
- **Random Walk**: Random angle ± variance
- **Pheromone Following**: Move toward gradient
- **Nest Homing**: Direct path or memory-based
- **Obstacle Avoidance**: Local steering away from obstacles

#### Collision
- Soft collision: Ants can overlap but are slightly repelled
- Hard collision: Optional wall obstacles
- Neighbor awareness: Ants consider nearby ants in movement

### Detection Ranges
- **Food Detection Range**: ~50 pixels
- **Pheromone Detection Range**: ~100 pixels
- **Nest Detection Range**: When within colony radius
- **Neighbor Awareness**: ~20 pixels

## Pheromone System

### Pheromone Types
- **Food Pheromone**: Released by ants carrying food
- **Nest Pheromone**: Constant emission from nest (optional)
- **Directional Signal**: Contains direction information

### Pheromone Deposition
- **Rate**: Each frame when carrying food (1 unit per N frames)
- **Strength**: Configurable initial strength
- **Persistence**: How long pheromone lasts (frames until decay)

### Pheromone Dynamics

#### Diffusion
```
new_concentration = concentration * (1 - diffusion_rate)
  + average_of_neighbors * diffusion_rate
```
- Applied each simulation step
- Creates spreading/blurring effect
- Makes trails fuzzy and natural

#### Decay
```
concentration = concentration * decay_factor per frame
```
- Decay factor: 0.99 (1% loss per frame)
- Or configurable half-life in seconds
- Old trails fade, encouraging exploration

#### Grid-Based Storage
- Pheromone stored on grid (e.g., 20x20 cells)
- Each cell contains concentration values
- Update per simulation step

### Gradient Following
```
gradient_direction = atan2(
  pheromone[row+1][col] - pheromone[row-1][col],
  pheromone[row][col+1] - pheromone[row][col-1]
)
ant.direction = gradient_direction + random_noise
```

## Colony Management

### Ant Population
- **Initial Count**: Configurable (e.g., 100-500)
- **Maximum Count**: Cap to prevent performance issues
- **Lifecycle**: Fixed lifespan or energy-based
- **Spawn Rate**: New ants born at regular intervals

### Food Collection
- **Pickup Rate**: Ants collect 1 food unit at a time
- **Deposit Rate**: Instant deposit at nest
- **Total Collected**: Running counter
- **Efficiency Metric**: Food per ant per time unit

### Performance Tuning
- **Simulation Steps Per Frame**: Run N simulation steps per render
- **Agent Count**: Adjust dynamically based on FPS
- **Pheromone Grid Resolution**: Trade accuracy for speed

## Simulation Loop

### Update Cycle (per frame)
```
1. Update pheromone field (diffusion + decay)
2. For each ant:
   a. Update state based on current behavior
   b. Move ant in environment
   c. Handle collisions
   d. Deposit/update pheromones
   e. Check state transitions
3. Spawn new ants if population < target
4. Calculate statistics
5. Render all agents
```

### Time Delta
- **Framerate**: 60 FPS target
- **Delta Time**: 1/60 ≈ 16.67ms
- **Simulation Steps**: 1-2 per render frame
- **Adjustable Simulation Speed**: Multiplier (0.5x, 1x, 2x, etc.)

## Emergent Behaviors

### Expected Emergent Properties
1. **Path Optimization**: Over time, ants find shortest paths
2. **Trail Formation**: Visible pheromone trails develop
3. **Collective Foraging**: Ants exploit found food sources together
4. **Adaptation**: Trails fade and ants re-explore when food moves

### Configuration Parameters
| Parameter | Range | Effect |
|-----------|-------|--------|
| Ant Count | 10-5000 | More ants = faster exploration |
| Pheromone Decay | 0.95-0.999 | Lower = faster trail fading |
| Diffusion Rate | 0.1-0.5 | Higher = more spread trails |
| Detection Range | 20-200 | Larger = easier pathfinding |
| Ant Speed | 0.5-5 px/frame | Faster = quicker task completion |
| Food Respawn | 5-60 sec | More frequent = more activity |

## Edge Cases & Special Scenarios

### What Happens When:
- **No Food Available**: Ants continue searching, creating exploratory patterns
- **Food Disappears**: Trails fade, ants re-explore
- **Too Many Ants**: Crowding effect, possible slowdown, may need culling
- **Pheromone Saturated**: Trails become uniform, no gradient information
- **Ant Trapped**: Timeout mechanism to unstuck agents

### Reset Behavior
- Clear pheromone field
- Reset all ant positions to nest
- Retain ant count
- Keep food sources or regenerate

### Pause/Resume
- Pause: Stop simulation, keep rendering
- Resume: Continue from last state
- Reset: Clear everything and restart
