import { useState, useEffect } from 'react';
import SimulationCanvas from './components/SimulationCanvas';
import './App.css';

// Padding around the playground area
const PLAYGROUND_PADDING = 16;
// Height reserved for the control panel at the bottom
const CONTROL_PANEL_HEIGHT = 120;

function App() {
  const [dimensions, setDimensions] = useState(() => ({
    width: window.innerWidth - PLAYGROUND_PADDING * 2,
    height: window.innerHeight - PLAYGROUND_PADDING * 2 - CONTROL_PANEL_HEIGHT,
  }));

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth - PLAYGROUND_PADDING * 2,
        height: window.innerHeight - PLAYGROUND_PADDING * 2 - CONTROL_PANEL_HEIGHT,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCanvasReady = (canvas: HTMLCanvasElement) => {
    console.log('Canvas ready:', canvas.width, canvas.height);
  };

  return (
    <div className="app">
      <div
        style={{
          padding: PLAYGROUND_PADDING,
          paddingBottom: 0,
          boxSizing: 'border-box',
        }}
      >
        <SimulationCanvas
          width={dimensions.width}
          height={dimensions.height}
          onCanvasReady={handleCanvasReady}
        />
      </div>
    </div>
  );
}

export default App;
