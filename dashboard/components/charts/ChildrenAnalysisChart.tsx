'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'

interface ChildrenAnalysisChartProps {
  data: Array<{
    children: number
    total: number
    defaults: number
    defaultRate: string
  }>
}

export default function ChildrenAnalysisChart({ data }: ChildrenAnalysisChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current || !data || data.length === 0) return

    const root = am5.Root.new(chartRef.current)

    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: false,
        panY: false,
        wheelX: 'panX',
        wheelY: 'zoomX',
        layout: root.verticalLayout
      })
    )

    const yAxis = chart.yAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: 'children',
        renderer: am5xy.AxisRendererY.new(root, {
          inversed: true,
          cellStartLocation: 0.1,
          cellEndLocation: 0.9
        })
      })
    )

    yAxis.get('renderer').labels.template.setAll({
      fontSize: 14,
      fill: am5.color('#1d1d1f')
    })

    const xAxis = chart.xAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererX.new(root, {})
      })
    )

    xAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#8E8E93')
    })

    const series = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        name: 'Default Rate',
        xAxis: xAxis,
        yAxis: yAxis,
        valueXField: 'value',
        categoryYField: 'children',
        sequencedInterpolation: true,
        tooltip: am5.Tooltip.new(root, {
          pointerOrientation: 'horizontal',
          labelText: '{categoryY} children: {valueX}%'
        })
      })
    )

    series.columns.template.setAll({
      cornerRadiusBR: 10,
      cornerRadiusTR: 10,
      strokeOpacity: 0,
      tooltipText: '{categoryY} children: {valueX}%',
      tooltipY: 0
    })

    // Linear Chart Colors - Blue
    series.columns.template.adapters.add('fill', (fill, target) => {
      return am5.color('#3B82F6')
    })

    series.columns.template.states.create('hover', {
      fillOpacity: 0.8,
      scale: 1.05
    })

    const chartData = data.map(item => ({
      children: `${item.children}`,
      value: parseFloat(item.defaultRate)
    }))

    yAxis.data.setAll(chartData)
    series.data.setAll(chartData)

    // Enhanced animations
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

