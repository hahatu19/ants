import { useRef, useEffect, useState, useCallback } from 'react';
import type { FC } from 'react';
import { AntColony } from '../simulation/AntColony';
import {
  clearCanvas,
  drawAnts,
  drawNest,
  drawFoodSources,
  drawPheromones,
} from '../rendering/CanvasRenderer';
import ControlPanel from './ControlPanel';
import type { SimulationStats } from '../types';
import { createStats } from '../utils';

interface SimulationCanvasProps {
  width: number;
  height: number;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}

const SimulationCanvas: FC<SimulationCanvasProps> = ({
  width,
  height,
  onCanvasReady,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colonyRef = useRef<AntColony | null>(null);
  const rafIdRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const fpsFramesRef = useRef<number[]>([]);

  const [isRunning, setIsRunning] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [stats, setStats] = useState<SimulationStats>(createStats());

  // Refs for state values to use in animation loop
  const isRunningRef = useRef(isRunning);
  const speedRef = useRef(speed);

  // Keep refs in sync with state
  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const handleToggleRunning = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const handleReset = useCallback(() => {
    colonyRef.current?.reset();
    setStats(createStats());
  }, []);

  const handleNewGame = useCallback(() => {
    colonyRef.current?.newGame();
    setStats(createStats());
  }, []);

  const handleSpeedChange = useCallback((newSpeed: number) => {
    setSpeed(newSpeed);
  }, []);

  // Main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Create colony
    colonyRef.current = new AntColony({
      canvasWidth: width,
      canvasHeight: height,
      initialAntCount: 100,
      maxAntCount: 500,
      pheromoneGridCellSize: 20,
      foodSourceCount: 5,
    });

    // Notify parent that canvas is ready
    onCanvasReady?.(canvas);

    let frameCount = 0;

    // Animation loop
    const animate = (currentTime: number) => {
      // Calculate delta time in frames (targeting 60fps)
      const rawDelta = lastTimeRef.current
        ? currentTime - lastTimeRef.current
        : 16.67;
      lastTimeRef.current = currentTime;

      const colony = colonyRef.current;
      if (!colony) return;

      // Update simulation only if running
      if (isRunningRef.current) {
        const deltaTime = (rawDelta / 16.67) * speedRef.current;
        colony.update(deltaTime);
      }

      // Render frame
      clearCanvas(ctx, width, height);
      drawPheromones(ctx, colony.getPheromoneField());
      drawNest(ctx, colony.getNest());
      drawFoodSources(ctx, colony.getFoodSources());
      drawAnts(ctx, colony.getAnts());

      // Calculate FPS
      fpsFramesRef.current.push(rawDelta);
      if (fpsFramesRef.current.length > 60) {
        fpsFramesRef.current.shift();
      }
      const avgFrameTime =
        fpsFramesRef.current.reduce((a, b) => a + b, 0) /
        fpsFramesRef.current.length;
      const fps = 1000 / avgFrameTime;

      // Update stats periodically (every 10 frames)
      frameCount++;
      if (frameCount % 10 === 0) {
        const colonyStats = colony.getStats();
        setStats({
          ...colonyStats,
          fps,
          frameTime: avgFrameTime,
        });
      }

      // Schedule next frame
      rafIdRef.current = requestAnimationFrame(animate);
    };

    // Start animation
    rafIdRef.current = requestAnimationFrame(animate);

    // Cleanup on unmount
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [width, height, onCanvasReady]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          display: 'block',
          backgroundColor: '#000000',
          touchAction: 'none',
          borderRadius: '8px',
        }}
      />
      <ControlPanel
        isRunning={isRunning}
        onToggleRunning={handleToggleRunning}
        onReset={handleReset}
        onNewGame={handleNewGame}
        speed={speed}
        onSpeedChange={handleSpeedChange}
        stats={stats}
      />
    </div>
  );
};

export default SimulationCanvas;
