# Development Setup & Quick Start Guide - Ant Simulator

## Project Setup

### Initial Setup
```bash
# Create new React + TypeScript project with Vite
npm create vite@latest ant-simulator -- --template react-ts
cd ant-simulator

# Install dependencies
npm install

# Start development server
npm run dev
```

### Alternative: Create React App
```bash
npx create-react-app ant-simulator --template typescript
cd ant-simulator
npm start
```

## Project Structure
```
ant-simulator/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SimulationCanvas.tsx
│   │   ├── Header.tsx
│   │   ├── ControlStrip.tsx
│   │   ├── PlayPauseButton.tsx
│   │   ├── ResetButton.tsx
│   │   ├── SpeedControl.tsx
│   │   ├── StatsPanel.tsx
│   │   ├── SettingsModal.tsx
│   │   ├── ParameterSlider.tsx
│   │   ├── MainLayout.tsx
│   │   └── Button.tsx
│   ├── simulation/
│   │   ├── Ant.ts
│   │   ├── AntColony.ts
│   │   ├── Environment.ts
│   │   ├── PheromoneField.ts
│   │   └── Physics.ts
│   ├── rendering/
│   │   ├── CanvasRenderer.ts
│   │   └── colors.ts
│   ├── hooks/
│   │   ├── useSimulation.ts
│   │   ├── useAnimationLoop.ts
│   │   ├── useCanvas.ts
│   │   ├── usePerformanceMonitor.ts
│   │   ├── useWindowResize.ts
│   │   └── useLocalStorage.ts
│   ├── context/
│   │   ├── SimulationContext.tsx
│   │   └── SettingsContext.tsx
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── vectorUtils.ts
│   │   ├── geometryUtils.ts
│   │   ├── colorUtils.ts
│   │   └── formatters.ts
│   ├── styles/
│   │   ├── index.css
│   │   ├── components.css
│   │   └── canvas.css
│   ├── App.tsx
│   └── main.tsx
├── .env
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## Package Dependencies

### Core Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

### Development Dependencies
```json
{
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.0.0"
  }
}
```

### Optional: Styling
```json
{
  "devDependencies": {
    "tailwindcss": "^3.0.0",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0"
  }
}
```

## File Creation Checklist

### Phase 1: Types & Utilities
- [ ] `src/types/index.ts` - All TypeScript type definitions
- [ ] `src/utils/vectorUtils.ts` - Vector math utilities
- [ ] `src/utils/geometryUtils.ts` - Geometry helpers
- [ ] `src/utils/colorUtils.ts` - Color manipulation
- [ ] `src/utils/formatters.ts` - Number/time formatters

### Phase 2: Simulation Logic
- [ ] `src/simulation/Ant.ts` - Ant class/factory
- [ ] `src/simulation/AntColony.ts` - Colony manager
- [ ] `src/simulation/Environment.ts` - World state
- [ ] `src/simulation/PheromoneField.ts` - Pheromone system
- [ ] `src/simulation/Physics.ts` - Movement & collision

### Phase 3: Rendering
- [ ] `src/rendering/CanvasRenderer.ts` - Canvas drawing logic
- [ ] `src/rendering/colors.ts` - Color definitions

### Phase 4: Hooks & Context
- [ ] `src/hooks/useSimulation.ts` - Simulation context hook
- [ ] `src/hooks/useAnimationLoop.ts` - Animation loop hook
- [ ] `src/hooks/useCanvas.ts` - Canvas management hook
- [ ] `src/hooks/usePerformanceMonitor.ts` - FPS tracking
- [ ] `src/hooks/useWindowResize.ts` - Resize detection
- [ ] `src/context/SimulationContext.tsx` - Simulation provider
- [ ] `src/context/SettingsContext.tsx` - Settings provider

### Phase 5: UI Components - Layout
- [ ] `src/components/MainLayout.tsx` - Layout wrapper
- [ ] `src/styles/index.css` - Global styles
- [ ] `src/styles/components.css` - Component styles
- [ ] `src/styles/canvas.css` - Canvas styles

### Phase 6: UI Components - Controls
- [ ] `src/components/Header.tsx` - Top bar
- [ ] `src/components/ControlStrip.tsx` - Bottom controls
- [ ] `src/components/PlayPauseButton.tsx` - Play/pause
- [ ] `src/components/ResetButton.tsx` - Reset button
- [ ] `src/components/SpeedControl.tsx` - Speed adjuster
- [ ] `src/components/Button.tsx` - Base button component

### Phase 7: UI Components - Canvas & Stats
- [ ] `src/components/SimulationCanvas.tsx` - Canvas wrapper
- [ ] `src/components/StatsPanel.tsx` - Statistics display
- [ ] `src/components/SettingsModal.tsx` - Settings dialog
- [ ] `src/components/ParameterSlider.tsx` - Slider component

### Phase 8: App Root
- [ ] `src/App.tsx` - Root component with providers
- [ ] `src/main.tsx` - Application entry point

## Development Workflow with Claude Code

### Starting a Session
1. Open project in VS Code
2. Activate Claude Code
3. Reference the documentation:
   ```
   I've created markdown documentation for this ant colony simulator:
   - PROJECT_OVERVIEW.md (architecture overview)
   - SIMULATION_MECHANICS.md (ant behaviors and physics)
   - MOBILE_UI_UX.md (smartphone interface design)
   - COMPONENT_ARCHITECTURE.md (React structure)
   - TYPESCRIPT_TYPES.md (type definitions)
   
   Use these for architectural decisions and consistency.
   ```

### File Creation Requests
Structure requests clearly:
```
Create src/simulation/Ant.ts with the Ant class/factory functions
and all ant-related utilities from TYPESCRIPT_TYPES.md.
Include proper TypeScript types and JSDoc comments.
```

### Code Review Requests
```
Review src/components/SimulationCanvas.tsx against:
1. Mobile viewport requirements in MOBILE_UI_UX.md
2. Canvas rendering best practices
3. Touch interaction handling for smartphones
```

## ESLint & Prettier Setup (Optional)

### ESLint Configuration
```bash
npm install --save-dev eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser
```

Create `.eslintrc.json`:
```json
{
  "parser": "@typescript-eslint/parser",
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended"
  ],
  "settings": {
    "react": { "version": "detect" }
  },
  "rules": {
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/explicit-function-return-types": "warn",
    "react/react-in-jsx-scope": "off"
  }
}
```

### Prettier Configuration
```bash
npm install --save-dev prettier
```

Create `.prettierrc`:
```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2
}
```

## Git Setup
```bash
git init
touch .gitignore
```

Add to `.gitignore`:
```
node_modules/
dist/
build/
.env
.env.local
.DS_Store
*.log
```

## Testing the Build

### Local Development
```bash
npm run dev
# Vite opens http://localhost:5173
# CRA opens http://localhost:3000
```

### Production Build
```bash
npm run build
npm run preview
```

### Mobile Device Testing
```bash
# Get local IP
ipconfig getifaddr en0    # Mac
ipconfig               # Windows

# Visit on phone: http://<your-ip>:5173
# Test touch interactions and performance
```

## Performance Checklist

- [ ] Canvas rendering runs at 60fps on target devices
- [ ] Ant count scales smoothly (test with 100, 500, 1000 ants)
- [ ] No memory leaks in animation loop
- [ ] Pheromone grid updates efficiently
- [ ] React components memoized appropriately
- [ ] No unnecessary re-renders of canvas components
- [ ] Bundle size optimized (check with `npm run build`)
- [ ] Mobile viewport works properly
- [ ] Touch interactions are responsive (< 100ms tap feedback)

## Debugging Tips

### Chrome DevTools
1. Open DevTools (F12)
2. Check Console for TypeScript errors
3. Use Performance tab to profile rendering
4. Check Network tab for bundle size

### React DevTools
- Install React DevTools extension
- Profile component renders
- Check context changes
- Monitor hook dependencies

### Canvas Debugging
```typescript
// Add debug grid overlay
const drawDebugGrid = (
  context: CanvasRenderingContext2D,
  gridSize: number,
  width: number,
  height: number
): void => {
  context.strokeStyle = 'rgba(255, 0, 0, 0.1)';
  context.lineWidth = 1;
  
  for (let x = 0; x <= width; x += gridSize) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  
  for (let y = 0; y <= height; y += gridSize) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
};
```

### Performance Monitoring
```typescript
const logPerformance = (label: string, duration: number): void => {
  console.log(`${label}: ${duration.toFixed(2)}ms`);
};

// Usage
const start = performance.now();
colonyUpdate();
const duration = performance.now() - start;
logPerformance('Colony Update', duration);
```

## Common Issues & Solutions

### Issue: Canvas is blurry on high-DPI displays
**Solution**: Scale canvas for device pixel ratio
```typescript
const dpr = window.devicePixelRatio || 1;
canvas.width = width * dpr;
canvas.height = height * dpr;
context.scale(dpr, dpr);
```

### Issue: Touch events not responding
**Solution**: Ensure canvas has proper touch event listeners
```typescript
canvas.addEventListener('touchstart', handleTouch, { passive: false });
canvas.addEventListener('touchmove', handleTouch, { passive: false });
canvas.addEventListener('touchend', handleTouch);
```

### Issue: Poor performance with many ants
**Solutions**:
- Increase pheromone grid cell size
- Run multiple simulation steps per frame
- Reduce ant detection radius
- Implement spatial partitioning for collision checks
- Use WebGL renderer for GPU acceleration

### Issue: Pheromones disappear too quickly
**Solution**: Adjust decay rate in settings
```typescript
const PHEROMONE_DECAY = 0.98; // 98% retention per frame
// Adjust to 0.99 for slower decay, 0.95 for faster
```

## Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
# In package.json add:
"homepage": "https://yourusername.github.io/ant-simulator"

npm run build
npm run deploy
```

## Development Commands Reference

```bash
# Start dev server
npm run dev

# Type check
npx tsc --noEmit

# Build for production
npm run build

# Preview production build
npm run preview

# Lint (if ESLint configured)
npm run lint

# Format code (if Prettier configured)
npm run format
```

## Reference Files Location
Keep markdown files accessible during development:
- Keep in project root or `/docs` folder
- Open in VS Code split panel while developing
- Reference specific files when asking Claude Code for help
