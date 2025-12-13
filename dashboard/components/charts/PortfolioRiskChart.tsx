'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'

interface PortfolioRiskChartProps {
  data: Array<{
    creditGroup: string
    total: number
    defaults: number
    defaultRate: string
    portfolioShare: string
    riskContribution: string
  }>
}

export default function PortfolioRiskChart({ data }: PortfolioRiskChartProps) {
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
        categoryField: 'creditGroup',
        renderer: am5xy.AxisRendererX.new(root, {
          cellStartLocation: 0.1,
          cellEndLocation: 0.9
        })
      })
    )

    xAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#1D1D1F'),
      rotation: -45
    })

    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        name: 'Default Rate (%)',
        renderer: am5xy.AxisRendererY.new(root, {})
      })
    )

    yAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#86868B')
    })

    // Default rate series
    const defaultRateSeries = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        name: 'Default Rate',
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: 'defaultRate',
        categoryXField: 'creditGroup',
        tooltip: am5.Tooltip.new(root, {
          pointerOrientation: 'horizontal',
          labelText: '{categoryX}\nDefault Rate: {valueY}%\nPortfolio Share: {portfolioShare}%\nRisk Contribution: {riskContribution}%'
        })
      })
    )

    defaultRateSeries.columns.template.setAll({
      cornerRadiusTL: 6,
      cornerRadiusTR: 6,
      strokeOpacity: 0,
      tooltipText: '{categoryX}: {valueY}% default rate'
    })

    // Linear Chart Colors - Blue
    defaultRateSeries.columns.template.adapters.add('fill', (fill, target) => {
      return am5.color('#3B82F6')
    })

    // Volume series (secondary axis)
    const yAxis2 = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        name: 'Volume',
        renderer: am5xy.AxisRendererY.new(root, {
          opposite: true
        })
      })
    )

    yAxis2.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#86868B')
    })

    const volumeSeries = chart.series.push(
      am5xy.LineSeries.new(root, {
        name: 'Volume',
        xAxis: xAxis,
        yAxis: yAxis2,
        valueYField: 'total',
        categoryXField: 'creditGroup',
        stroke: am5.color('#10B981'), // Green for line series
        fill: am5.color('#10B981')
      })
    )

    volumeSeries.strokes.template.setAll({
      strokeWidth: 3,
      strokeOpacity: 0.6
    })

    volumeSeries.bullets.push(() => {
      return am5.Bullet.new(root, {
        sprite: am5.Circle.new(root, {
          radius: 4,
          fill: am5.color('#10B981')
        })
      })
    })

    const chartData = data.map(item => ({
      creditGroup: item.creditGroup,
      defaultRate: parseFloat(item.defaultRate),
      total: item.total,
      portfolioShare: item.portfolioShare,
      riskContribution: item.riskContribution
    }))

    xAxis.data.setAll(chartData)
    defaultRateSeries.data.setAll(chartData)
    volumeSeries.data.setAll(chartData)

    // Add legend
    const legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.percent(50),
        x: am5.percent(50),
        marginTop: 15
      })
    )

    legend.labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#1D1D1F')
    })

    legend.data.setAll([defaultRateSeries, volumeSeries])

    defaultRateSeries.appear(1000, 100)
    volumeSeries.appear(1000, 100)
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
        height: '450px'
      }}
    />
  )
}

