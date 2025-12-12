/**
 * Apple-Inspired Color Schemes with Blue/Green Gradients
 * Professional, modern, and visually appealing
 */

export const appleColors = {
  // Apple System Colors (Blue/Green focused)
  blue: {
    primary: '#007AFF',      // System Blue
    light: '#5AC8FA',        // System Teal
    dark: '#0051D5',         // Dark Blue
    gradient: ['#007AFF', '#5AC8FA', '#A8E6FF'] // Blue gradient
  },
  
  green: {
    primary: '#34C759',       // System Green
    light: '#5FD97A',        // Light Green
    dark: '#28A745',         // Dark Green
    gradient: ['#34C759', '#5FD97A', '#A8F5C0'] // Green gradient
  },
  
  teal: {
    primary: '#5AC8FA',       // System Teal
    light: '#8DD4F5',        // Light Teal
    dark: '#3498DB',         // Dark Teal
    gradient: ['#5AC8FA', '#8DD4F5', '#B8E6FF'] // Teal gradient
  },
  
  indigo: {
    primary: '#5856D6',       // System Indigo
    light: '#7B7AE0',        // Light Indigo
    dark: '#3D3BB8',         // Dark Indigo
    gradient: ['#5856D6', '#7B7AE0', '#A5A4E8'] // Indigo gradient
  },
  
  cyan: {
    primary: '#32D74B',       // System Cyan
    light: '#5FE5A8',        // Light Cyan
    dark: '#1ABC9C',         // Dark Cyan
    gradient: ['#32D74B', '#5FE5A8', '#8FEDC4'] // Cyan gradient
  },
  
  // Risk-based colors (Blue/Green spectrum)
  risk: {
    veryHigh: '#FF3B30',     // Red (only for very high risk)
    high: '#FF9500',          // Orange
    mediumHigh: '#FFCC00',    // Yellow
    medium: '#5AC8FA',        // Teal
    mediumLow: '#34C759',     // Green
    low: '#30D158',           // Light Green
    veryLow: '#32D74B'        // Cyan Green
  },
  
  // Neutral colors
  dark: '#1D1D1F',           // Apple Dark
  medium: '#86868B',         // Apple Gray
  light: '#F5F5F7',          // Apple Light Gray
  
  // Multi-series colors (Blue/Green spectrum)
  series: [
    '#007AFF',  // System Blue
    '#5AC8FA',  // System Teal
    '#34C759',  // System Green
    '#5856D6',  // System Indigo
    '#32D74B',  // System Cyan
    '#30D158',  // Light Green
    '#1ABC9C',  // Turquoise
    '#3498DB'   // Blue
  ],
  
  // Gradient definitions for AmCharts
  gradients: {
    blue: { from: '#007AFF', to: '#5AC8FA' },
    green: { from: '#34C759', to: '#5FD97A' },
    teal: { from: '#5AC8FA', to: '#8DD4F5' },
    indigo: { from: '#5856D6', to: '#7B7AE0' },
    cyan: { from: '#32D74B', to: '#5FE5A8' }
  }
}

/**
 * Get risk color based on default rate
 */
export const getRiskColor = (rate: number): string => {
  if (rate >= 12) return professionalColors.risk.veryHigh
  if (rate >= 10) return professionalColors.risk.high
  if (rate >= 8) return professionalColors.risk.mediumHigh
  if (rate >= 7) return professionalColors.risk.medium
  if (rate >= 5) return professionalColors.risk.mediumLow
  if (rate >= 3) return professionalColors.risk.low
  return professionalColors.risk.veryLow
}

/**
 * Get series color by index
 */
export const getSeriesColor = (index: number): string => {
  return professionalColors.series[index % professionalColors.series.length]
}

