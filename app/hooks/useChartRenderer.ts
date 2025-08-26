import * as d3 from "d3";
import { AI_MODEL_DATA } from "../data/aiModelData";

interface ChartRendererProps {
  dimensions: { width: number; height: number };
  scales: {
    x0: d3.ScaleBand<string>;
    x1: d3.ScaleBand<string>;
    y: d3.ScaleLinear<number, number>;
    margin: { top: number; right: number; bottom: number; left: number };
    width: number;
    height: number;
  };
  tooltip: {
    onCreateTooltip: () => d3.Selection<
      HTMLDivElement,
      unknown,
      null,
      undefined
    >;
    onShowTooltip: (
      tooltip: d3.Selection<HTMLDivElement, unknown, null, undefined>,
      event: MouseEvent,
      data: { model: string; type: string; value: number; color: string }
    ) => void;
    onHideTooltip: (
      tooltip: d3.Selection<HTMLDivElement, unknown, null, undefined>
    ) => void;
  };
}

export function useChartRenderer({
  dimensions,
  scales,
  tooltip,
}: ChartRendererProps) {
  const onRenderChart = (chartRef: React.RefObject<HTMLDivElement | null>) => {
    if (!chartRef.current || dimensions.width === 0) return;
    console.log("onRenderChart");
    // Clear any existing chart
    d3.select(chartRef.current).selectAll("*").remove();

    // Create tooltip
    const tooltipElement = tooltip.onCreateTooltip();

    // SVG container with responsive sizing
    const svg = d3
      .select(chartRef.current)
      .append("svg")
      .attr(
        "width",
        Math.max(scales.width + scales.margin.left + scales.margin.right, 600)
      )
      .attr("height", scales.height + scales.margin.top + scales.margin.bottom)
      .style("min-width", "600px")
      .append("g")
      .attr(
        "transform",
        `translate(${scales.margin.left},${scales.margin.top})`
      );

    // Render axes
    renderAxes(svg, scales);

    // Render grid
    renderGrid(svg, scales);

    // Render labels and title
    renderLabels(svg, scales, dimensions);

    // Render bars
    renderBars(svg, scales, tooltipElement, tooltip);

    // Render legend
    renderLegend(svg, scales, dimensions);
  };

  return { onRenderChart };
}

const renderAxes = (
  svg: d3.Selection<SVGGElement, unknown, null, undefined>,
  scales: ChartRendererProps["scales"]
) => {
  // X axis
  const xAxisG = svg
    .append("g")
    .attr("transform", `translate(0,${scales.height})`)
    .call(d3.axisBottom(scales.x0));

  // Map for logos
  const logoByModel = new Map(AI_MODEL_DATA.map((d) => [d.model, d.logo]));

  // Remove default tick text
  xAxisG.selectAll("text").remove();

  // Rebuild each tick: [logo] + ModelName side by side
  xAxisG.selectAll<SVGGElement, string>(".tick").each(function (d) {
    const g = d3.select(this);
    g.selectAll("*").remove();

    // Add logo
    g.append("image")
      .attr("href", logoByModel.get(d) ?? "")
      .attr("x", -36)
      .attr("y", 14)
      .attr("width", 18)
      .attr("height", 18)
      .style("pointer-events", "none");

    // Add text right after logo
    g.append("text")
      .attr("x", -14)
      .attr("y", 23)
      .attr("dy", "0.35em")
      .attr("text-anchor", "start")
      .style("font-size", "12px")
      .style("font-weight", "500")
      .style("fill", "#333")
      .text(d);
  });

  // Y axis
  svg
    .append("g")
    .call(
      d3
        .axisLeft(scales.y)
        .ticks(6)
        .tickFormat((d) => `${d}` as any)
    )
    .selectAll("text")
    .style("fill", "#333")
    .style("font-size", "12px")
    .style("font-weight", "500");
};

const renderGrid = (
  svg: d3.Selection<SVGGElement, unknown, null, undefined>,
  scales: ChartRendererProps["scales"]
) => {
  svg
    .append("g")
    .attr("class", "grid")
    .call(
      d3
        .axisLeft(scales.y)
        .ticks(6)
        .tickSize(-scales.width)
        .tickFormat(() => "" as any)
    )
    .selectAll("line")
    .style("stroke", "#e0e0e0")
    .style("stroke-width", "1")
    .style("stroke-dasharray", "3,3");
};

const renderLabels = (
  svg: d3.Selection<SVGGElement, unknown, null, undefined>,
  scales: ChartRendererProps["scales"],
  dimensions: { width: number; height: number }
) => {
  // Y label
  svg
    .append("text")
    .attr("y", -scales.margin.top / 2 + 30)
    .attr("x", 0 - scales.margin.left / 2 + 34)
    .attr("dy", "0.35em")
    .style("text-anchor", "middle")
    .style("font-size", "14px")
    .style("font-weight", "500")
    .style("fill", "#333")
    .text("M Tokens");
};

const renderBars = (
  svg: d3.Selection<SVGGElement, unknown, null, undefined>,
  scales: ChartRendererProps["scales"],
  tooltipElement: d3.Selection<HTMLDivElement, unknown, null, undefined>,
  tooltip: ChartRendererProps["tooltip"]
) => {
  svg
    .selectAll(".model-group")
    .data(AI_MODEL_DATA)
    .enter()
    .append("g")
    .attr("class", "model-group")
    .attr("transform", (d) => `translate(${scales.x0(d.model)},0)`)
    .selectAll("rect")
    .data((d) => [
      { type: "input", value: d.input, color: "#FFD700", model: d.model },
      { type: "output", value: d.output, color: "#FF8C00", model: d.model },
    ])
    .enter()
    .append("rect")
    .attr("x", (d) => scales.x1(d.type)!)
    .attr("y", (d) => scales.y(d.value))
    .attr("width", scales.x1.bandwidth())
    .attr("height", (d) => scales.height - scales.y(d.value))
    .attr("fill", (d) => d.color)
    .attr("rx", 3)
    .style("cursor", "pointer")
    .on("mouseover", function (event, d: any) {
      tooltip.onShowTooltip(tooltipElement, event, d);
    })
    .on("mouseout", () => tooltip.onHideTooltip(tooltipElement));
};

const renderLegend = (
  svg: d3.Selection<SVGGElement, unknown, null, undefined>,
  scales: ChartRendererProps["scales"],
  dimensions: { width: number; height: number }
) => {
  const legendX =
    dimensions.width < 700 ? scales.width - 200 : scales.width - 250;
  const legend = svg.append("g").attr("transform", `translate(${legendX}, 0)`);

  // Input tokens legend item
  legend
    .append("circle")
    .attr("cx", 0)
    .attr("cy", 0)
    .attr("r", 6)
    .attr("fill", "#FFD700");
  legend
    .append("text")
    .attr("x", 15)
    .attr("y", 4)
    .style("font-size", "12px")
    .text("Input tokens");

  // Output tokens legend item (positioned to the right)
  legend
    .append("circle")
    .attr("cx", 120)
    .attr("cy", 0)
    .attr("r", 6)
    .attr("fill", "#FF8C00");
  legend
    .append("text")
    .attr("x", 135)
    .attr("y", 4)
    .style("font-size", "12px")
    .text("Output tokens");
};
