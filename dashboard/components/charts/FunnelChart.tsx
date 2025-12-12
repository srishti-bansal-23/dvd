'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5percent from '@amcharts/amcharts5/percent'

interface FunnelChartProps {
  data: Array<{
    category: string
    value: number
    color?: string
  }>
}

export default function FunnelChart({ data }: FunnelChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current || !data || data.length === 0) return

    const root = am5.Root.new(chartRef.current)

    const chart = root.container.children.push(
      am5percent.SlicedChart.new(root, {
        layout: root.verticalLayout
      })
    )

    const series = chart.series.push(
      am5percent.FunnelSeries.new(root, {
        alignLabels: true,
        orientation: 'vertical',
        valueField: 'value',
        categoryField: 'category'
      })
    )

    series.labels.template.setAll({
      fontSize: 14,
      fill: am5.color('#1D1D1F')
    })

    series.slices.template.setAll({
      stroke: am5.color('#FFFFFF'),
      strokeWidth: 2,
      tooltipText: '{category}: {value} ({valuePercentTotal.formatNumber("#.0")}%)'
    })

    // Apple Blue/Green gradient colors
    const colors = [
      { from: '#007AFF', to: '#5AC8FA' }, // Blue gradient
      { from: '#34C759', to: '#5FD97A' }, // Green gradient
      { from: '#5AC8FA', to: '#8DD4F5' }, // Teal gradient
      { from: '#5856D6', to: '#7B7AE0' }, // Indigo gradient
      { from: '#32D74B', to: '#5FE5A8' }  // Cyan gradient
    ]

    series.slices.template.adapters.add('fillGradient', (fillGradient, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        const index = dataItem.index || 0
        const colorPair = colors[index % colors.length]
        return am5.LinearGradient.new(root, {
          stops: [
            { color: am5.color(colorPair.from) },
            { color: am5.color(colorPair.to) }
          ],
          rotation: 90
        })
      }
      return fillGradient
    })

    series.data.setAll(data)
    series.appear(1000, 100)

    return () => {
      root.dispose()
    }
  }, [data])

  return (
    <div
      ref={chartRef}
      style={{
        width: '100%',
        height: '500px'
      }}
    />
  )
}

