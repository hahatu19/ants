# Mobile UI/UX Specifications - Ant Colony Simulator

## Design Objectives
- **Full Screen Visualization**: Maximize canvas area for viewing the simulation
- **Unobtrusive Controls**: Minimal UI that doesn't block the view
- **Touch-Friendly**: Large tap targets for mobile interaction
- **Performance-Focused**: Smooth 60fps animation on smartphone hardware
- **Information Accessibility**: Quick access to statistics without disrupting view

## Viewport & Screen Considerations

### Target Devices
- iPhone SE (375px width)
- iPhone 12/13/14 (390px width)
- iPhone XR/Max (414px width)
- Android phones (375-450px typical)
- iPad/tablets (graceful degradation)

### Viewport Meta Tag
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
```

### Safe Area Handling
- Account for notches and home indicators
- Use CSS safe-area-inset for edge controls
- Leave breathing room for interactive elements

## Layout Architecture

### Primary Layout Zones
```
┌─────────────────────────┐
│    Header/Status Bar    │  ~8-10% height
├─────────────────────────┤
│                         │
│  Simulation Canvas      │  ~80-85% height
│   (Main Visualization) │
│                         │
├─────────────────────────┤
│ Controls & Info Strip   │  ~7-10% height
└─────────────────────────┘
```

## Component Layout Details

### Header Bar (Top ~35-45px)
- **Left**: Simulation title or preset name
- **Center**: FPS counter (optional performance indicator)
- **Right**: Settings/menu icon
- **Style**: Semi-transparent overlay or solid background
- **Content**: Keep minimal, non-intrusive

### Simulation Canvas (Center, Flexible)
- **Aspect Ratio**: Fill available screen space
- **Responsive**: Adapt to portrait/landscape
- **Clear Rendering**: Crisp anti-aliasing for ants and pheromones
- **Zoom Support**: Pinch-to-zoom or scroll wheel
- **Pan Support**: Drag to move around (optional)

#### Canvas Rendering Guidelines
- **Ant Size**: 3-5px radius (visible but not cluttered)
- **Nest**: Larger circular indicator (10-15px radius)
- **Food**: Distinct color/marker (5-8px)
- **Pheromone Visualization**: Heatmap overlay or intensity glow
- **Grid Lines**: Optional overlay for spatial reference

### Control Strip (Bottom ~40-50px)
Horizontally organized for mobile:

```
┌──────────────────────────────────────┐
│ [►/⏸] [↺]  [🔧]  [📊]  [⏵]       │
│ Play   Reset Settings Stats Speed    │
└──────────────────────────────────────┘
```

#### Button Layout Options

**Option 1: Compact (375px width)**
```
[►] [↺] [⏵] [📊] [⋮]
```

**Option 2: Standard (414px width)**
```
[►/⏸] [↺ Reset] [Speed] [📊 Stats] [⋮ Menu]
```

#### Control Buttons
- **Play/Pause**: Toggle simulation
- **Reset**: Clear simulation, reset to initial state
- **Speed Control**: Speed up/down (0.5x, 1x, 2x, 4x)
- **Statistics**: Show/hide metrics panel
- **Settings**: Open advanced options menu

### Speed Control UI
- **Visual Display**: Current speed indicator (text or icon)
- **Increment**: -/+ buttons or slider
- **Presets**: 0.5x, 1x, 2x, 4x
- **Tooltip**: Show selected speed briefly

### Statistics Panel (Overlay/Side Panel)

Can be toggled on/off:
```
┌─────────────────────┐
│ SIMULATION STATS    │
├─────────────────────┤
│ FPS: 60             │
│ Ants: 247/500       │
│ Food Collected: 1245│
│ Efficiency: 89%     │
│ Time: 3m 45s        │
├─────────────────────┤
│ [Close]             │
└─────────────────────┘
```

### Settings Modal
Accessible from menu or dedicated button:
- **Ant Count**: Slider or input (10-5000)
- **Pheromone Decay**: Slider (0.95-0.999)
- **Detection Range**: Slider (20-200px)
- **Ant Speed**: Slider (0.5-5 px/frame)
- **Food Respawn**: Time selector
- **Visualization Options**: Toggle pheromone view, grid, etc.
- **Presets**: Dropdown for saved configurations

## Tap Target Sizes

### Minimum Tap Areas
- Buttons: 44x44px (iOS recommendation)
- Canvas area: Full screen minus headers/controls
- Menu items: 44px minimum height

### Spacing
- Button spacing: 8-12px between controls
- Edge padding: 8-10px from screen edges
- Vertical padding: 6-10px for controls area

## Visual Design

### Color Scheme

#### Background
- **Canvas**: Dark background (dark gray or black) for visibility
- **Ants**: Bright contrasting color (red, blue, or orange)
- **Nest**: Distinct color (green or yellow)
- **Food**: Contrasting to ants (yellow, white, or inverse)

#### Pheromone Visualization
- **Heatmap**: Green → Yellow → Red intensity
- **Glow**: Subtle glow effect around trails (optional)
- **Opacity**: Semi-transparent overlay (50-70%)

#### UI Elements
- **Header/Controls**: Semi-transparent dark with light text
- **Buttons**: Primary color with hover feedback
- **Active State**: Highlighted or different shade

### Typography
- **Title**: 16-18px, bold
- **Labels**: 12-14px, regular
- **Stats**: 11-13px, monospace for numbers
- **Font**: System fonts (SF Pro, Roboto) for performance

### Visual Feedback
- **Tap Feedback**: Button scale/color change on touch (50ms)
- **Play/Pause**: Icon changes immediately
- **Speed Change**: Smooth animation of speed indicator
- **Stats Update**: Real-time number updates (no animation lag)

## Responsive Behaviors

### Portrait Mode (Primary)
```
┌────────────┐
│  Header    │ ~10%
├────────────┤
│            │
│   Canvas   │ ~80%
│            │
├────────────┤
│ Controls   │ ~10%
└────────────┘
```

### Landscape Mode (Tablet)
```
┌─────────────────────────────┐
│ Header                      │ ~8%
├──────────────┬──────────────┤
│              │              │
│   Canvas     │   Canvas     │ ~85%
│   (wider)    │   or Sidebar │
│              │   (stats)    │
├──────────────┴──────────────┤
│ Controls                    │ ~7%
└─────────────────────────────┘
```

## Touch Interactions

### Canvas Interactions
- **Tap**: Focus/select area (optional)
- **Pinch**: Zoom in/out
- **Drag**: Pan around canvas (with momentum)
- **Double-tap**: Reset zoom to fit

### Control Interactions
- **Tap Button**: Activate immediately
- **Long Press**: Show tooltip (optional)
- **Swipe**: Page navigation between views (optional)

## Animation & Transitions

### Smooth Interactions
- **Button Press**: 100ms color/scale animation
- **Modal Appearance**: 200ms slide-in or fade-in
- **Statistics Update**: Real-time no animation (keep 60fps)

### Performance Considerations
- Use CSS transforms for animations (GPU accelerated)
- Avoid JavaScript animations that block render
- Keep canvas rendering separate from UI animations

## Accessibility

### Color Contrast
- **WCAG AA**: 4.5:1 minimum for text
- **Distinct Colors**: Don't rely solely on color for ants/food
- **Icon Labels**: All buttons have text labels or clear icons

### Touch Targets
- Minimum 44x44px for all interactive elements
- Sufficient spacing to prevent accidental taps
- Feedback for all interactions

### Text Readability
- Minimum 12px font size
- High contrast with background
- Respect user text-size preferences

## Performance Optimization

### Canvas Rendering
- **Clear Efficiently**: Use clearRect only for changed area (optional)
- **Batch Drawing**: Group similar operations
- **Avoid Reflow**: Keep canvas size constant if possible
- **RequestAnimationFrame**: Single RAF per frame

### UI Rendering
- React optimizations (useMemo, useCallback)
- Avoid unnecessary re-renders
- Throttle frequent updates (FPS counter)

## State Indicators

### Visual Status
- **Running**: Animation playing, smooth movement
- **Paused**: Static display, play button highlighted
- **Resetting**: Brief animation/flash

### Information Display
- **FPS**: Top right corner (subtle, light color)
- **Ant Count**: Bottom control area or stats panel
- **Food Counter**: Running total, easy to see

## Dark Mode Support
- Use system dark mode detection
- Default to dark for simulation (better visibility)
- Optional light mode theme if requested
