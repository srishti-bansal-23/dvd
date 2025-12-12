'use client'

import { useEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5hierarchy from '@amcharts/amcharts5/hierarchy'

interface TreeMapChartProps {
  data: Array<{
    name: string
    value: number
    children?: Array<{ name: string; value: number }>
  }>
}

export default function TreeMapChart({ data }: TreeMapChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current || !data || data.length === 0) return

    const root = am5.Root.new(chartRef.current)

    const series = root.container.children.push(
      am5hierarchy.Treemap.new(root, {
        nameField: 'name',
        valueField: 'value',
        childDataField: 'children',
        paddingLeft: 0,
        paddingRight: 0,
        paddingTop: 0,
        paddingBottom: 0
      })
    )

    series.labels.template.setAll({
      fontSize: 13,
      fill: am5.color('#1D1D1F'),
      fontWeight: '500'
    })

    series.rectangleTemplate.setAll({
      stroke: am5.color('#FFFFFF'),
      strokeWidth: 2,
      cornerRadiusBL: 4,
      cornerRadiusBR: 4,
      cornerRadiusTL: 4,
      cornerRadiusTR: 4
    })

    // Apple Blue/Green gradient colors
    const colors = [
      '#007AFF', '#5AC8FA', '#34C759', '#5FD97A', 
      '#5856D6', '#7B7AE0', '#32D74B', '#5FE5A8'
    ]

    series.rectangleTemplate.adapters.add('fill', (fill, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        const index = dataItem.index || 0
        return am5.color(colors[index % colors.length])
      }
      return fill
    })

    // Add gradient fills
    series.rectangleTemplate.adapters.add('fillGradient', (fillGradient, target) => {
      const dataItem = target.dataItem
      if (dataItem) {
        const index = dataItem.index || 0
        const color = colors[index % colors.length]
        const colorObj = am5.color(color)
        
        return am5.LinearGradient.new(root, {
          stops: [
            { color: colorObj },
            { color: colorObj.brighten(0.3) }
          ],
          rotation: 90
        })
      }
      return fillGradient
    })

    series.data.setAll(data)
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
        height: '500px'
      }}
    />
  )
}

