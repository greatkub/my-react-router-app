import * as d3 from "d3";

export function useChartTooltip(
  chartRef: React.RefObject<HTMLDivElement | null>
) {
  const onCreateTooltip = () => {
    if (!chartRef.current) {
      throw new Error("Chart ref is not available");
    }

    return d3
      .select(chartRef.current)
      .append("div")
      .attr("class", "tooltip")
      .style("opacity", 0)
      .style("position", "absolute")
      .style("background", "rgba(255, 255, 255, 0.95)")
      .style("border", "1px solid #ddd")
      .style("border-radius", "8px")
      .style("padding", "12px")
      .style("pointer-events", "none")
      .style("box-shadow", "0 4px 12px rgba(0, 0, 0, 0.15)")
      .style("font-family", "Arial, sans-serif")
      .style("z-index", "1000");
  };

  const onShowTooltip = (
    tooltip: d3.Selection<HTMLDivElement, unknown, null, undefined>,
    event: MouseEvent,
    data: { model: string; type: string; value: number; color: string }
  ) => {
    tooltip.transition().duration(200).style("opacity", 1);
    tooltip
      .html(
        `<div style="text-align:center;">
           <div style="font-size:16px;font-weight:bold;color:#333;margin-bottom:8px;">${data.model}</div>
           <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
             <div style="width:12px;height:12px;border-radius:50%;background-color:${data.color};"></div>
             <span style="color:#666;">${data.type === "input" ? "Input" : "Output"} Token</span>
           </div>
           <div style="font-size:14px;font-weight:bold;color:#333;margin-top:4px;">${data.value}M</div>
         </div>`
      )
      .style("left", event.pageX + 10 + "px")
      .style("top", event.pageY - 28 + "px");
  };

  const onHideTooltip = (
    tooltip: d3.Selection<HTMLDivElement, unknown, null, undefined>
  ) => {
    tooltip.transition().duration(500).style("opacity", 0);
  };

  return { onCreateTooltip, onShowTooltip, onHideTooltip };
}
