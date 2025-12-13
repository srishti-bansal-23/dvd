'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5radar from '@amcharts/amcharts5/radar'
import * as am5xy from '@amcharts/amcharts5/xy'

interface RadarChartProps {
  data: Array<{
    category: string
    value: number
  }>
}

export default function RadarChart({ data }: RadarChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current || !data || data.length === 0) return

    const root = am5.Root.new(chartRef.current)

    const chart = root.container.children.push(
      am5radar.RadarChart.new(root, {
        panX: false,
        panY: false,
        wheelX: 'panX',
        wheelY: 'zoomX',
        innerRadius: am5.percent(20),
        startAngle: -90,
        endAngle: 270
      })
    )

    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: 'category',
        renderer: am5radar.AxisRendererCircular.new(root, {
          minGridDistance: 30
        })
      })
    )

    xAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#1D1D1F')
    })

    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5radar.AxisRendererRadial.new(root, {})
      })
    )

    yAxis.get('renderer').labels.template.setAll({
      fontSize: 12,
      fill: am5.color('#86868B')
    })

    const series = chart.series.push(
      am5radar.RadarLineSeries.new(root, {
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
      stroke: am5.color('#5E6AD2') // Linear Blue
    })

    series.fills.template.setAll({
      fill: am5.color('#5E6AD2'),
      fillOpacity: 0.3
    })

    // Chart Color Palette - Linear Blue gradient fill
    const gradient = am5.LinearGradient.new(root, {
      stops: [
        { color: am5.color('#5E6AD2') },
        { color: am5.color('#4C5BC4') }
      ],
      rotation: 90
    })
    series.fills.template.set('fill', gradient)

    series.data.setAll(data)
    series.appear(1000, 100)

    xAxis.data.setAll(data)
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
        height: '500px'
      }}
    />
  )
}

