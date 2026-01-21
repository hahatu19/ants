import type { Vector2, BoundingBox, Circle } from '../types';
import { distance } from './vector';

/** Check if a point is inside a bounding box */
export const isPointInBox = (point: Vector2, box: BoundingBox): boolean =>
  point.x >= box.x &&
  point.x <= box.x + box.width &&
  point.y >= box.y &&
  point.y <= box.y + box.height;

/** Check if a point is inside a circle */
export const isPointInCircle = (point: Vector2, circle: Circle): boolean =>
  distance(point, circle.center) <= circle.radius;

/** Check if two circles overlap */
export const doCirclesOverlap = (c1: Circle, c2: Circle): boolean =>
  distance(c1.center, c2.center) <= c1.radius + c2.radius;

/** Check if two bounding boxes overlap */
export const doBoxesOverlap = (b1: BoundingBox, b2: BoundingBox): boolean =>
  b1.x < b2.x + b2.width &&
  b1.x + b1.width > b2.x &&
  b1.y < b2.y + b2.height &&
  b1.y + b1.height > b2.y;

/** Check if a circle overlaps with a bounding box */
export const doesCircleOverlapBox = (circle: Circle, box: BoundingBox): boolean => {
  // Find the closest point on the box to the circle center
  const closestX = Math.max(box.x, Math.min(circle.center.x, box.x + box.width));
  const closestY = Math.max(box.y, Math.min(circle.center.y, box.y + box.height));

  // Check if that point is within the circle
  const dx = circle.center.x - closestX;
  const dy = circle.center.y - closestY;
  return dx * dx + dy * dy <= circle.radius * circle.radius;
};

/** Create a bounding box from center and size */
export const createBoxFromCenter = (
  center: Vector2,
  width: number,
  height: number
): BoundingBox => ({
  x: center.x - width / 2,
  y: center.y - height / 2,
  width,
  height,
});

/** Create a circle from position and radius */
export const createCircle = (center: Vector2, radius: number): Circle => ({
  center,
  radius,
});

/** Get the center of a bounding box */
export const getBoxCenter = (box: BoundingBox): Vector2 => ({
  x: box.x + box.width / 2,
  y: box.y + box.height / 2,
});

/** Clamp a point to stay within bounds */
export const clampToBounds = (
  point: Vector2,
  bounds: BoundingBox
): Vector2 => ({
  x: Math.max(bounds.x, Math.min(point.x, bounds.x + bounds.width)),
  y: Math.max(bounds.y, Math.min(point.y, bounds.y + bounds.height)),
});

/** Check if a point is within canvas bounds */
export const isInBounds = (
  point: Vector2,
  width: number,
  height: number
): boolean =>
  point.x >= 0 && point.x <= width && point.y >= 0 && point.y <= height;

/** Wrap position around canvas edges (toroidal) */
export const wrapPosition = (
  point: Vector2,
  width: number,
  height: number
): Vector2 => ({
  x: ((point.x % width) + width) % width,
  y: ((point.y % height) + height) % height,
});
