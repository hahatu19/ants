import { useState } from 'react';
import type { FC } from 'react';
import type { SimulationStats } from '../types';

interface ControlPanelProps {
  isRunning: boolean;
  onToggleRunning: () => void;
  onReset: () => void;
  onNewGame: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  stats: SimulationStats;
}

const SPEED_PRESETS = [0.5, 1, 2, 4];

const ControlPanel: FC<ControlPanelProps> = ({
  isRunning,
  onToggleRunning,
  onReset,
  onNewGame,
  speed,
  onSpeedChange,
  stats,
}) => {
  const [showStats, setShowStats] = useState(false);

  const handleSpeedChange = (delta: number) => {
    const currentIndex = SPEED_PRESETS.indexOf(speed);
    const newIndex = Math.max(0, Math.min(SPEED_PRESETS.length - 1, currentIndex + delta));
    onSpeedChange(SPEED_PRESETS[newIndex]);
  };

  return (
    <div style={styles.container}>
      {/* Main Controls */}
      <div style={styles.controls}>
        {/* Play/Pause Button */}
        <button style={styles.button} onClick={onToggleRunning}>
          {isRunning ? '⏸ Pause' : '▶ Play'}
        </button>

        {/* Reset Button */}
        <button style={styles.button} onClick={onReset}>
          ↺ Reset
        </button>

        {/* New Game Button */}
        <button style={styles.button} onClick={onNewGame}>
          + New
        </button>

        {/* Speed Controls */}
        <div style={styles.speedControl}>
          <button
            style={styles.smallButton}
            onClick={() => handleSpeedChange(-1)}
            disabled={speed === SPEED_PRESETS[0]}
          >
            -
          </button>
          <span style={styles.speedDisplay}>{speed}x</span>
          <button
            style={styles.smallButton}
            onClick={() => handleSpeedChange(1)}
            disabled={speed === SPEED_PRESETS[SPEED_PRESETS.length - 1]}
          >
            +
          </button>
        </div>

        {/* Stats Toggle */}
        <button
          style={{
            ...styles.button,
            backgroundColor: showStats ? '#444' : '#222',
          }}
          onClick={() => setShowStats(!showStats)}
        >
          📊 Stats
        </button>
      </div>

      {/* Stats Panel */}
      {showStats && (
        <div style={styles.statsPanel}>
          <div style={styles.statRow}>
            <span>FPS:</span>
            <span>{stats.fps.toFixed(0)}</span>
          </div>
          <div style={styles.statRow}>
            <span>Ants:</span>
            <span>{stats.antCount}/{stats.maxAnts}</span>
          </div>
          <div style={styles.statRow}>
            <span>Food Collected:</span>
            <span>{stats.foodCollected}</span>
          </div>
          <div style={styles.statRow}>
            <span>Food Sources:</span>
            <span>{stats.foodSources}</span>
          </div>
          <div style={styles.statRow}>
            <span>Searching:</span>
            <span>{stats.searchingAnts}</span>
          </div>
          <div style={styles.statRow}>
            <span>Returning:</span>
            <span>{stats.workingAnts}</span>
          </div>
          <div style={styles.statRow}>
            <span>Efficiency:</span>
            <span>{(stats.efficiency * 100).toFixed(1)}%</span>
          </div>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: '10px',
    marginTop: '10px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  controls: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  button: {
    padding: '10px 16px',
    fontSize: '14px',
    backgroundColor: '#222',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '6px',
    cursor: 'pointer',
    minWidth: '80px',
    minHeight: '44px',
  },
  smallButton: {
    padding: '8px 12px',
    fontSize: '16px',
    backgroundColor: '#222',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '4px',
    cursor: 'pointer',
    minWidth: '36px',
    minHeight: '36px',
  },
  speedControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  speedDisplay: {
    color: '#fff',
    fontSize: '14px',
    minWidth: '40px',
    textAlign: 'center' as const,
  },
  statsPanel: {
    backgroundColor: 'rgba(30, 30, 30, 0.95)',
    borderRadius: '8px',
    padding: '12px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '8px',
  },
  statRow: {
    display: 'flex',
    justifyContent: 'space-between',
    color: '#fff',
    fontSize: '13px',
    padding: '4px 8px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '4px',
  },
};

export default ControlPanel;
