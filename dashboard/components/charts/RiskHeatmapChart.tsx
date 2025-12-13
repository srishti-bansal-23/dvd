'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'
import * as am5heatmap from '@amcharts/amcharts5/xy'

interface RiskHeatmapChartProps {
  data: Array<{
    ageGroup: string
    gender: string
    total: number
    defaults: number
    defaultRate: string
  }>
}

export default function RiskHeatmapChart({ data }: RiskHeatmapChartProps) {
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
        categoryField: 'ageGroup',
        renderer: am5xy.AxisRendererY.new(root, {
          inversed: true,
          cellStartLocation: 0.1,
          cellEndLocation: 0.9
        })
      })
    )

    yAxis.get('renderer').labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#1D1D1F')
    })

    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: 'gender',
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

    // Chart Color Palette - using Linear Blue with variations for heatmap
    const getRiskColor = (rate: number) => {
      // Use Linear Blue with varying intensity for heatmap effect
      if (rate >= 12) return '#5E6AD2' // High risk - Full Linear Blue
      if (rate >= 9) return '#4C5BC4'  // Medium-high - Darker Linear Blue
      if (rate >= 7) return '#7B85E0'  // Medium - Lighter Linear Blue
      if (rate >= 5) return '#9CA4ED'  // Low-medium - Even lighter Linear Blue
      return '#BDC3F5' // Low risk - Lightest Linear Blue
    }

    const series = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        xAxis: xAxis,
        yAxis: yAxis,
        valueXField: 'value',
        categoryXField: 'gender',
        categoryYField: 'ageGroup',
        tooltip: am5.Tooltip.new(root, {
          pointerOrientation: 'horizontal',
          labelText: '{categoryY} / {categoryX}: {value}% default rate\n{total} applications, {defaults} defaults'
        })
      })
    )

    series.columns.template.setAll({
      stroke: am5.color('#FFFFFF'),
      strokeWidth: 2,
      cornerRadiusTL: 4,
      cornerRadiusTR: 4,
      cornerRadiusBL: 4,
      cornerRadiusBR: 4,
      tooltipText: '{categoryY} / {categoryX}: {value}%'
    })

    // Prepare data
    const chartData = data.map(item => ({
      ageGroup: item.ageGroup,
      gender: item.gender,
      value: parseFloat(item.defaultRate),
      total: item.total,
      defaults: item.defaults
    }))

    // Set up color adapter to dynamically set fill based on value
    series.columns.template.adapters.add('fill', (fill, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        // Get value from dataContext (most reliable)
        const dataContext = dataItem.dataContext as any
        if (dataContext) {
          const rate = dataContext.value
          if (typeof rate === 'number' && !isNaN(rate)) {
            return am5.color(getRiskColor(rate))
          }
        }
        // Fallback: try valueX (since we use valueXField)
        const valueX = dataItem.get('valueX')
        if (valueX !== undefined) {
          const rate = typeof valueX === 'number' ? valueX : parseFloat(String(valueX))
          if (!isNaN(rate)) {
            return am5.color(getRiskColor(rate))
          }
        }
      }
      return fill
    })

    yAxis.data.setAll([...new Set(chartData.map(d => d.ageGroup))].map(age => ({ ageGroup: age })))
    xAxis.data.setAll([...new Set(chartData.map(d => d.gender))].map(gender => ({ gender: gender })))
    series.data.setAll(chartData)

    series.appear(1000, 100)
    chart.appear(1000, 100)

    return () => {
      root.dispose()
    }
  }, [data])

  return (
    <div style={{ width: '100%' }}>
      <div
        ref={chartRef}
        style={{
          width: '100%',
          height: '500px'
        }}
      />
      {/* Color Scale Legend */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        marginTop: '20px',
        flexWrap: 'wrap'
      }}>
        <span style={{
          fontSize: '13px',
          color: '#86868B',
          marginRight: '8px',
          fontWeight: 500
        }}>
          Risk Level:
        </span>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: '#5E6AD2',
            borderRadius: '4px',
            border: '1px solid #E5E5E7'
          }} />
          <span style={{ fontSize: '12px', color: '#1D1D1F' }}>≥12% (High)</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: '#4C5BC4',
            borderRadius: '4px',
            border: '1px solid #E5E5E7'
          }} />
          <span style={{ fontSize: '12px', color: '#1D1D1F' }}>9-12% (Med-High)</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: '#7B85E0',
            borderRadius: '4px',
            border: '1px solid #E5E5E7'
          }} />
          <span style={{ fontSize: '12px', color: '#1D1D1F' }}>7-9% (Medium)</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: '#9CA4ED',
            borderRadius: '4px',
            border: '1px solid #E5E5E7'
          }} />
          <span style={{ fontSize: '12px', color: '#1D1D1F' }}>5-7% (Low-Med)</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: '#BDC3F5',
            borderRadius: '4px',
            border: '1px solid #E5E5E7'
          }} />
          <span style={{ fontSize: '12px', color: '#1D1D1F' }}>&lt;5% (Low)</span>
        </div>
      </div>
    </div>
  )
}

