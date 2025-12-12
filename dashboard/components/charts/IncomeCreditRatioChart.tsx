'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'

interface IncomeCreditRatioChartProps {
  data: Array<{
    ratioGroup: string
    total: number
    defaults: number
    defaultRate: string
  }>
}

export default function IncomeCreditRatioChart({ data }: IncomeCreditRatioChartProps) {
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
        categoryField: 'ratioGroup',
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
        categoryXField: 'ratioGroup',
        sequencedInterpolation: true,
        tooltip: am5.Tooltip.new(root, {
          pointerOrientation: 'horizontal',
          labelText: 'Ratio {categoryX}: {valueY}%'
        })
      })
    )

    series.columns.template.setAll({
      cornerRadiusTL: 10,
      cornerRadiusTR: 10,
      strokeOpacity: 0,
      tooltipText: 'Ratio {categoryX}: {valueY}%'
    })

    // Apple Indigo/Blue gradient
    series.columns.template.adapters.add('fillGradient', (fillGradient, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        const rate = parseFloat(dataItem.get('valueY') as string)
        if (rate >= 8.8) {
          return am5.LinearGradient.new(root, {
            stops: [
              { color: am5.color('#5856D6') },
              { color: am5.color('#7B7AE0') }
            ],
            rotation: 0
          })
        } else if (rate >= 8.5) {
          return am5.LinearGradient.new(root, {
            stops: [
              { color: am5.color('#007AFF') },
              { color: am5.color('#5AC8FA') }
            ],
            rotation: 0
          })
        } else {
          return am5.LinearGradient.new(root, {
            stops: [
              { color: am5.color('#34C759') },
              { color: am5.color('#5FD97A') }
            ],
            rotation: 0
          })
        }
      }
      return fillGradient
    })

    series.columns.template.adapters.add('fill', (fill, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        const rate = parseFloat(dataItem.get('valueY') as string)
        if (rate >= 8.8) return am5.color('#5856D6')
        if (rate >= 8.5) return am5.color('#007AFF')
        return am5.color('#34C759')
      }
      return am5.color('#007AFF')
    })

    series.columns.template.states.create('hover', {
      fillOpacity: 0.8,
      scale: 1.05
    })

    const chartData = data.map(item => ({
      ratioGroup: item.ratioGroup,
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

