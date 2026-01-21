import type { Ant, Nest, FoodSource, PheromoneGrid } from '../types';

/** Clear the canvas with a black background */
export const clearCanvas = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void => {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, width, height);
};

/** Get ant color based on state */
const getAntColor = (ant: Ant): string => {
  if (ant.state === 'returning') {
    return '#4444FF'; // Blue - returning to nest
  }
  if (ant.followingPheromone) {
    return '#FFFF44'; // Yellow - following pheromone trail
  }
  return '#FF4444'; // Red - searching randomly
};

/** Draw all ants with colors based on state */
export const drawAnts = (
  ctx: CanvasRenderingContext2D,
  ants: Ant[]
): void => {
  for (const ant of ants) {
    ctx.fillStyle = getAntColor(ant);
    ctx.beginPath();
    ctx.arc(ant.position.x, ant.position.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
};

/** Draw the nest as a larger green circle */
export const drawNest = (
  ctx: CanvasRenderingContext2D,
  nest: Nest
): void => {
  ctx.fillStyle = '#44FF44';
  ctx.beginPath();
  ctx.arc(nest.position.x, nest.position.y, nest.radius, 0, Math.PI * 2);
  ctx.fill();
};

/** Draw food sources as yellow circles with percentage remaining */
export const drawFoodSources = (
  ctx: CanvasRenderingContext2D,
  foodSources: FoodSource[]
): void => {
  for (const food of foodSources) {
    if (food.quantity > 0) {
      // Draw yellow circle
      ctx.fillStyle = '#FFFF44';
      ctx.beginPath();
      ctx.arc(food.position.x, food.position.y, food.radius, 0, Math.PI * 2);
      ctx.fill();

      // Draw percentage text in center
      const percent = Math.round((food.quantity / food.maxQuantity) * 100);
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${percent}`, food.position.x, food.position.y);
    }
  }
};

/** Draw pheromone field as a green heatmap overlay with direction arrows */
export const drawPheromones = (
  ctx: CanvasRenderingContext2D,
  pheromoneField: PheromoneGrid,
  showDirections: boolean = true
): void => {
  const { cols, rows, cellSize, data, direction } = pheromoneField;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const index = row * cols + col;
      const strength = data[index];
      if (strength > 0.01) {
        // Green color with alpha based on strength
        const alpha = Math.min(strength, 1.0) * 0.7;
        ctx.fillStyle = `rgba(0, 255, 0, ${alpha})`;
        ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);

        // Draw direction arrow if enabled and strength is significant
        if (showDirections && strength > 0.05) {
          const centerX = col * cellSize + cellSize / 2;
          const centerY = row * cellSize + cellSize / 2;
          const dir = direction[index];
          const arrowLength = cellSize * 0.4;

          // Draw arrow pointing toward food
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(strength, 1.0) * 0.8})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(
            centerX + Math.cos(dir) * arrowLength,
            centerY + Math.sin(dir) * arrowLength
          );
          ctx.stroke();

          // Draw small arrowhead
          const headLength = cellSize * 0.15;
          const headAngle = Math.PI / 6;
          const tipX = centerX + Math.cos(dir) * arrowLength;
          const tipY = centerY + Math.sin(dir) * arrowLength;
          ctx.beginPath();
          ctx.moveTo(tipX, tipY);
          ctx.lineTo(
            tipX - Math.cos(dir - headAngle) * headLength,
            tipY - Math.sin(dir - headAngle) * headLength
          );
          ctx.moveTo(tipX, tipY);
          ctx.lineTo(
            tipX - Math.cos(dir + headAngle) * headLength,
            tipY - Math.sin(dir + headAngle) * headLength
          );
          ctx.stroke();
        }
      }
    }
  }
};

/** Render the entire simulation frame */
export const renderFrame = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  ants: Ant[],
  nest: Nest,
  foodSources: FoodSource[]
): void => {
  clearCanvas(ctx, width, height);
  drawNest(ctx, nest);
  drawFoodSources(ctx, foodSources);
  drawAnts(ctx, ants);
};
