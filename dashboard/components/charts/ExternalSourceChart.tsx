'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'

interface ExternalSourceChartProps {
  data: Array<{
    source: string
    data: Array<{
      scoreRange: string
      total: number
      defaults: number
      defaultRate: string
    }>
  }>
}

export default function ExternalSourceChart({ data }: ExternalSourceChartProps) {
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
        layout: root.verticalLayout,
        stacked: false
      })
    )

    const yAxis = chart.yAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: 'scoreRange',
        renderer: am5xy.AxisRendererY.new(root, {
          inversed: true,
          cellStartLocation: 0.1,
          cellEndLocation: 0.9
        })
      })
    )

    yAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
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

    // Apple Blue/Green/Teal gradient colors
    const colorGradients = [
      { from: '#007AFF', to: '#5AC8FA' }, // Blue gradient
      { from: '#34C759', to: '#5FD97A' }, // Green gradient
      { from: '#5AC8FA', to: '#8DD4F5' }  // Teal gradient
    ]

    // Collect all unique score ranges for the y-axis (use first source's ranges as they should be similar)
    const scoreRanges = data[0]?.data.map(item => item.scoreRange) || []

    // Set y-axis data
    yAxis.data.setAll(scoreRanges.map(range => ({ scoreRange: range })))

    // Create series for each source
    data.forEach((sourceData, idx) => {
      if (!sourceData.data || sourceData.data.length === 0) return

      const series = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: sourceData.source.replace('EXT_SOURCE_', 'Source '),
          xAxis: xAxis,
          yAxis: yAxis,
          valueXField: 'value',
          categoryYField: 'scoreRange',
          sequencedInterpolation: true,
          tooltip: am5.Tooltip.new(root, {
            pointerOrientation: 'horizontal',
            labelText: `{name} {categoryY}: {valueX}%`
          })
        })
      )

      series.columns.template.setAll({
        cornerRadiusBR: 6,
        cornerRadiusTR: 6,
        strokeOpacity: 0,
        tooltipText: `{name} {categoryY}: {valueX}%`,
        tooltipY: 0,
        width: am5.percent(80)
      })

      const colorPair = colorGradients[idx % colorGradients.length]
      
      // Apply gradient
      series.columns.template.adapters.add('fillGradient', (fillGradient, target) => {
        return am5.LinearGradient.new(root, {
          stops: [
            { color: am5.color(colorPair.from) },
            { color: am5.color(colorPair.to) }
          ],
          rotation: 90
        })
      })
      
      series.columns.template.adapters.add('fill', () => am5.color(colorPair.from))

      series.columns.template.states.create('hover', {
        fill: am5.color(colorPair.from),
        scale: 1.1
      })

      // Map data to match score ranges
      const chartData = sourceData.data.map(item => ({
        scoreRange: item.scoreRange,
        value: parseFloat(item.defaultRate)
      }))

      series.data.setAll(chartData)
      series.appear(1000, 100 + idx * 100)
    })

    // Add legend
    const legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.percent(50),
        x: am5.percent(50),
        marginTop: 15,
        marginBottom: 15
      })
    )

    legend.labels.template.setAll({
      fontSize: 14,
      fill: am5.color('#1d1d1f')
    })

    legend.data.setAll(chart.series.values)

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

