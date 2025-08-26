import * as d3 from "d3";
import { AI_MODEL_DATA } from "../data/aiModelData";

interface ChartScales {
  x0: d3.ScaleBand<string>;
  x1: d3.ScaleBand<string>;
  y: d3.ScaleLinear<number, number>;
  margin: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  width: number;
  height: number;
}

export function useChartScales(dimensions: {
  width: number;
  height: number;
}): ChartScales {
  const margin = {
    top: 60,
    right: dimensions.width < 700 ? 40 : 80,
    bottom: dimensions.width < 700 ? 120 : 90,
    left: dimensions.width < 700 ? 60 : 80,
  };

  const width = dimensions.width - margin.left - margin.right;
  const height = dimensions.height - margin.top - margin.bottom;

  const x0 = d3
    .scaleBand()
    .range([0, width])
    .domain(AI_MODEL_DATA.map((d) => d.model))
    .padding(0.2);

  const x1 = d3
    .scaleBand()
    .domain(["input", "output"])
    .range([0, x0.bandwidth()])
    .padding(0.05);

  const y = d3
    .scaleLinear()
    .range([height, 0])
    .domain([
      0,
      d3.max(AI_MODEL_DATA, (d) => Math.max(d.input, d.output))! + 1,
    ]);

  return { x0, x1, y, margin, width, height };
}
