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

    // Chart Color Palette - cycling through palette
    const colors = [
      { from: '#5E6AD2', to: '#4C5BC4' }, // Linear Blue
      { from: '#10B981', to: '#059669' }, // Emerald Green
      { from: '#F59E0B', to: '#D97706' }, // Amber Orange
      { from: '#EF4444', to: '#DC2626' }, // Red
      { from: '#8B5CF6', to: '#7C3AED' }  // Violet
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

