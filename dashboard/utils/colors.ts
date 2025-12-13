/**
 * Color palette for bar, line, and area charts.
 * Starts with classic blue and green, extends with additional colors for charts with more than 2 series.
 */
export const LINEAR_CHART_COLORS = [
  "#3B82F6", // Blue - classic, professional
  "#10B981", // Green - fresh, modern
  "#F59E0B", // Amber Orange - warm, energetic
  "#EF4444", // Red - clear, attention-grabbing
  "#8B5CF6", // Violet - elegant, premium
  "#06B6D4", // Cyan - cool, refreshing
] as const;

/**
 * Shared Apple/Linear color palette for other chart components.
 * Refined, sophisticated colors with excellent contrast that combine
 * Apple's design principles with Linear's modern aesthetic.
 */
export const CHART_COLOR_PALETTE = [
  "#5E6AD2", // Linear Blue - sophisticated, professional
  "#10B981", // Emerald Green - fresh, modern
  "#F59E0B", // Amber Orange - warm, energetic
  "#EF4444", // Red - clear, attention-grabbing
  "#8B5CF6", // Violet - elegant, premium
  "#06B6D4", // Cyan - cool, refreshing
] as const;

// For single-series charts, use primary blue from LINEAR_CHART_COLORS
export const primaryChartColor = LINEAR_CHART_COLORS[0]
export const primaryChartHoverColor = "#2563EB" // Darker blue for hover

// Get color by index (cycles through palette)
export const getLinearChartColor = (index: number): string => {
  return LINEAR_CHART_COLORS[index % LINEAR_CHART_COLORS.length]
}

export const getChartColor = (index: number): string => {
  return CHART_COLOR_PALETTE[index % CHART_COLOR_PALETTE.length]
}

// For risk-based coloring (low to high risk)
export const riskColors = {
  low: "#10B981", // Green
  medium: "#F59E0B", // Amber Orange
  high: "#EF4444", // Red
}

// For binary states (default/no default)
export const binaryColors = {
  positive: "#10B981", // Green
  negative: "#EF4444", // Red
}
