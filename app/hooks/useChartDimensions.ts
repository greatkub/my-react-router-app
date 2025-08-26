import { useEffect, useState } from "react";

interface ChartDimensions {
  width: number;
  height: number;
}

export function useChartDimensions(
  chartRef: React.RefObject<HTMLDivElement | null>,
  minWidth: number = 600
): ChartDimensions {
  const [dimensions, setDimensions] = useState<ChartDimensions>({
    width: 800,
    height: 500,
  });

  useEffect(() => {
    const updateDimensions = () => {
      if (chartRef.current) {
        const container = chartRef.current.parentElement;
        if (container) {
          const containerWidth = container.clientWidth;
          const containerHeight = Math.min(500, window.innerHeight * 0.6);

          // Responsive width calculation
          let chartWidth = Math.max(minWidth, containerWidth - 48); // 48px for padding
          let chartHeight = containerHeight;

          // For very small screens, ensure minimum chart width for readability
          if (chartWidth < minWidth) {
            chartWidth = minWidth;
          }

          setDimensions({ width: chartWidth, height: chartHeight });
        }
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => window.removeEventListener("resize", updateDimensions);
  }, [chartRef, minWidth]);

  return dimensions;
}
