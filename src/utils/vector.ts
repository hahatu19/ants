import type { Vector2 } from '../types';

/** Create a new vector */
export const createVector = (x: number, y: number): Vector2 => ({ x, y });

/** Add two vectors */
export const addVector = (v1: Vector2, v2: Vector2): Vector2 => ({
  x: v1.x + v2.x,
  y: v1.y + v2.y,
});

/** Subtract v2 from v1 */
export const subtractVector = (v1: Vector2, v2: Vector2): Vector2 => ({
  x: v1.x - v2.x,
  y: v1.y - v2.y,
});

/** Multiply vector by scalar */
export const scaleVector = (v: Vector2, scalar: number): Vector2 => ({
  x: v.x * scalar,
  y: v.y * scalar,
});

/** Get vector magnitude (length) */
export const magnitude = (v: Vector2): number =>
  Math.sqrt(v.x * v.x + v.y * v.y);

/** Get squared magnitude (avoids sqrt for performance) */
export const magnitudeSquared = (v: Vector2): number =>
  v.x * v.x + v.y * v.y;

/** Normalize vector to unit length */
export const normalize = (v: Vector2): Vector2 => {
  const mag = magnitude(v);
  return mag === 0 ? v : { x: v.x / mag, y: v.y / mag };
};

/** Get distance between two points */
export const distance = (v1: Vector2, v2: Vector2): number =>
  magnitude(subtractVector(v1, v2));

/** Get squared distance (avoids sqrt for performance) */
export const distanceSquared = (v1: Vector2, v2: Vector2): number =>
  magnitudeSquared(subtractVector(v1, v2));

/** Get angle of vector in radians */
export const angle = (v: Vector2): number => Math.atan2(v.y, v.x);

/** Create vector from angle and magnitude */
export const fromAngle = (radians: number, length: number = 1): Vector2 => ({
  x: Math.cos(radians) * length,
  y: Math.sin(radians) * length,
});

/** Rotate vector by angle in radians */
export const rotate = (v: Vector2, radians: number): Vector2 => {
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return {
    x: v.x * cos - v.y * sin,
    y: v.x * sin + v.y * cos,
  };
};

/** Dot product of two vectors */
export const dot = (v1: Vector2, v2: Vector2): number =>
  v1.x * v2.x + v1.y * v2.y;

/** Clamp vector magnitude to max value */
export const clampMagnitude = (v: Vector2, maxMag: number): Vector2 => {
  const magSq = magnitudeSquared(v);
  if (magSq > maxMag * maxMag) {
    const mag = Math.sqrt(magSq);
    return { x: (v.x / mag) * maxMag, y: (v.y / mag) * maxMag };
  }
  return v;
};

/** Linear interpolation between two vectors */
export const lerp = (v1: Vector2, v2: Vector2, t: number): Vector2 => ({
  x: v1.x + (v2.x - v1.x) * t,
  y: v1.y + (v2.y - v1.y) * t,
});

/** Check if two vectors are equal */
export const equals = (v1: Vector2, v2: Vector2): boolean =>
  v1.x === v2.x && v1.y === v2.y;

/** Zero vector constant */
export const ZERO: Readonly<Vector2> = { x: 0, y: 0 };
