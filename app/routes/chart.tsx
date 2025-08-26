import { useRef } from "react";
import {
  useChartDimensions,
  useChartRenderer,
  useChartScales,
  useChartTooltip,
} from "../hooks";

export function meta() {
  return [
    { title: "AI Model Usage Chart" },
    {
      name: "description",
      content: "D3.js bar chart showing AI model token usage",
    },
  ];
}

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
