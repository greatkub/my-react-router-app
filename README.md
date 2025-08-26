# Chart Custom Hooks

![D3 Chart Result](public/d3-chart.png)

This directory contains custom hooks that follow functional thinking principles to separate concerns and improve code reusability.

## Hooks Overview

### `useChartDimensions`

- **Purpose**: Manages chart dimensions and responsive behavior
- **Responsibilities**:
  - Tracks container dimensions
  - Handles window resize events
  - Ensures minimum chart width for readability
- **Returns**: `{ width: number, height: number }`

### `useChartScales`

- **Purpose**: Creates and manages D3.js scales
- **Responsibilities**:
  - Calculates margins based on screen size
  - Creates x0, x1, and y scales
  - Handles responsive margin adjustments
- **Returns**: Scales object with margins and dimensions

### `useChartTooltip`

- **Purpose**: Manages chart tooltip functionality
- **Responsibilities**:
  - Creates tooltip DOM elements
  - Shows/hides tooltips on hover
  - Handles tooltip positioning and content
- **Returns**: Tooltip creation and control functions

### `useChartRenderer`

- **Purpose**: Handles the actual chart rendering logic
- **Responsibilities**:
  - Renders SVG elements
  - Manages chart components (axes, grid, bars, legend)
  - Coordinates between different chart parts
- **Returns**: `renderChart` function

## Functional Thinking Benefits

1. **Separation of Concerns**: Each hook has a single, well-defined responsibility
2. **Reusability**: Hooks can be used in other chart components
3. **Testability**: Each hook can be tested independently
4. **Maintainability**: Changes to one aspect don't affect others
5. **Composability**: Hooks can be combined in different ways

## Usage Example

```tsx
export default function Chart() {
  const chartRef = useRef<HTMLDivElement>(null);

  // Custom hooks for functional separation of concerns
  const dimensions = useChartDimensions(chartRef);

  const scales = useChartScales(dimensions);

  const tooltip = useChartTooltip(chartRef);

  const { onRenderChart } = useChartRenderer({
    dimensions,
    scales,
    tooltip,
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
      {/* Chart container with horizontal scroll for small screens */}
      <div className="overflow-x-auto overflow-y-hidden">
        <div
          ref={(el) => {
            if (!chartRef.current) {
              chartRef.current = el;
              onRenderChart(chartRef);
            }
          }}
          className="flex justify-center"
          style={{ minWidth: "600px" }}
        ></div>
      </div>
    </div>
  );
}
```

## Data Structure

The chart data is stored in `../data/aiModelData.ts` to keep data separate from presentation logic.
