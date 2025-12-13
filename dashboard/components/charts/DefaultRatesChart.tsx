'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'

interface DefaultRatesChartProps {
  data: {
    [key: string]: Array<{
      category: string
      total: number
      defaults: number
      defaultRate: string
    }>
  }
}

export default function DefaultRatesChart({ data }: DefaultRatesChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current) return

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
        categoryField: 'category',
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
      fill: am5.color('#86868b')
    })

    const series = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        name: 'Default Rate',
        xAxis: xAxis,
        yAxis: yAxis,
        valueXField: 'value',
        categoryYField: 'category',
        sequencedInterpolation: true,
        tooltip: am5.Tooltip.new(root, {
          pointerOrientation: 'horizontal',
          labelText: '{categoryY}: {valueX}%'
        })
      })
    )

    series.columns.template.setAll({
      cornerRadiusBR: 8,
      cornerRadiusTR: 8,
      strokeOpacity: 0,
      tooltipText: '{categoryY}: {valueX}%',
      tooltipY: 0
    })

    // Apple Blue/Green gradient
    series.columns.template.adapters.add('fillGradient', (fillGradient, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        const rate = parseFloat(dataItem.get('valueX') as string)
        if (rate >= 10) {
          return am5.LinearGradient.new(root, {
            stops: [
              { color: am5.color('#5AC8FA') },
              { color: am5.color('#8DD4F5') }
            ],
            rotation: 90
          })
        } else if (rate >= 8) {
          return am5.LinearGradient.new(root, {
            stops: [
              { color: am5.color('#007AFF') },
              { color: am5.color('#5AC8FA') }
            ],
            rotation: 90
          })
        } else {
          return am5.LinearGradient.new(root, {
            stops: [
              { color: am5.color('#34C759') },
              { color: am5.color('#5FD97A') }
            ],
            rotation: 90
          })
        }
      }
      return fillGradient
    })

    series.columns.template.adapters.add('fill', (fill, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        const rate = parseFloat(dataItem.get('valueX') as string)
        if (rate >= 10) return am5.color('#5AC8FA')
        if (rate >= 8) return am5.color('#007AFF')
        return am5.color('#34C759')
      }
      return am5.color('#007AFF')
    })

    series.columns.template.states.create('hover', {
      fillOpacity: 0.8,
      scale: 1.05
    })

    // Process data for all categories
    const chartData: any[] = []
    Object.entries(data).forEach(([categoryName, items]) => {
      items.slice(0, 5).forEach(item => {
        chartData.push({
          category: `${categoryName.replace(/_/g, ' ')}: ${item.category}`,
          value: parseFloat(item.defaultRate)
        })
      })
    })

    // Sort by default rate in descending order
    chartData.sort((a, b) => b.value - a.value)

    yAxis.data.setAll(chartData)
    series.data.setAll(chartData)

    series.appear()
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
        height: '600px'
      }}
    />
  )
}

