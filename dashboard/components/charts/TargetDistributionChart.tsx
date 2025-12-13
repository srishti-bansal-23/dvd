'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5percent from '@amcharts/amcharts5/percent'

interface TargetDistributionChartProps {
  data: {
    noDefault: { count: number; percentage: string }
    default: { count: number; percentage: string }
    total: number
  }
}

export default function TargetDistributionChart({ data }: TargetDistributionChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current) return

    const root = am5.Root.new(chartRef.current)

    const chart = root.container.children.push(
      am5percent.PieChart.new(root, {
        layout: root.verticalLayout,
        innerRadius: am5.percent(50),
        radius: am5.percent(90)
      })
    )

    const series = chart.series.push(
      am5percent.PieSeries.new(root, {
        valueField: 'value',
        categoryField: 'category',
        alignLabels: false
      })
    )

    series.labels.template.setAll({
      textType: 'circular',
      centerX: 0,
      centerY: 0,
      fontSize: 14,
      fill: am5.color('#1d1d1f')
    })

    series.ticks.template.setAll({
      stroke: am5.color('#86868b'),
      strokeWidth: 1
    })

    // Add hover effects
    series.slices.template.setAll({
      stroke: am5.color('#ffffff'),
      strokeWidth: 2,
      tooltipText: '{category}: {value} ({valuePercentTotal.formatNumber("#.0")}%)'
    })

    series.slices.template.states.create('hover', {
      scale: 1.05
    })

    series.data.setAll([
      {
        category: 'No Default',
        value: data.noDefault.count,
        fill: am5.color('#10B981') // Emerald Green
      },
      {
        category: 'Default',
        value: data.default.count,
        fill: am5.color('#EF4444') // Red
      }
    ])

    const legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.percent(50),
        x: am5.percent(50),
        marginTop: 15,
        marginBottom: 15
      })
    )

    legend.labels.template.setAll({
      fontSize: 15,
      fill: am5.color('#1d1d1f')
    })

    legend.data.setAll(series.dataItems)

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
        height: '400px'
      }}
    />
  )
}

