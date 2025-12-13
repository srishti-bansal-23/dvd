'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'

interface AreaChartProps {
  data: Array<{
    category: string
    value: number
  }>
}

export default function AreaChart({ data }: AreaChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current || !data || data.length === 0) return

    const root = am5.Root.new(chartRef.current)

    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: false,
        panY: false,
        wheelX: 'panX',
        wheelY: 'zoomX'
      })
    )

    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: 'category',
        renderer: am5xy.AxisRendererX.new(root, {
          cellStartLocation: 0.1,
          cellEndLocation: 0.9
        })
      })
    )

    xAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#1D1D1F')
    })

    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {})
      })
    )

    yAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#86868B')
    })

    const series = chart.series.push(
      am5xy.SmoothedXLineSeries.new(root, {
        name: 'Default Rate',
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: 'value',
        categoryXField: 'category',
        tooltip: am5.Tooltip.new(root, {
          labelText: '{categoryX}: {valueY}%'
        })
      })
    )

    series.strokes.template.setAll({
      strokeWidth: 3,
      stroke: am5.color('#3B82F6')
    })

    series.fills.template.setAll({
      fill: am5.color('#3B82F6'),
      fillOpacity: 0.3
    })

    // Linear Chart Colors - Blue gradient fill
    const gradient = am5.LinearGradient.new(root, {
      stops: [
        { color: am5.color('#3B82F6') },
        { color: am5.color('#2563EB') }
      ],
      rotation: 90
    })
    series.fills.template.set('fill', gradient)

    series.data.setAll(data)
    xAxis.data.setAll(data)

    series.appear(1000, 100)
    chart.appear(1000, 100)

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

