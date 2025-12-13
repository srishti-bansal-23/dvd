'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'

interface EmploymentAnalysisChartProps {
  data: Array<{
    empGroup: string
    total: number
    defaults: number
    defaultRate: string
  }>
}

export default function EmploymentAnalysisChart({ data }: EmploymentAnalysisChartProps) {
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
        categoryField: 'empGroup',
        renderer: am5xy.AxisRendererX.new(root, {
          cellStartLocation: 0.1,
          cellEndLocation: 0.9
        })
      })
    )

    xAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#1d1d1f')
    })

    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {})
      })
    )

    yAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#8E8E93')
    })

    const series = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        name: 'Default Rate',
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: 'value',
        categoryXField: 'empGroup',
        sequencedInterpolation: true,
        tooltip: am5.Tooltip.new(root, {
          pointerOrientation: 'horizontal',
          labelText: '{categoryX} years: {valueY}%'
        })
      })
    )

    series.columns.template.setAll({
      cornerRadiusTL: 10,
      cornerRadiusTR: 10,
      strokeOpacity: 0,
      tooltipText: '{categoryX} years: {valueY}%'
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
      empGroup: item.empGroup,
      value: parseFloat(item.defaultRate)
    }))

    xAxis.data.setAll(chartData)
    series.data.setAll(chartData)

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

