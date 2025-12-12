'use client'

import { useEffect, useState } from 'react'
import Dashboard from '@/components/Dashboard'

export default function Home() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/data/dashboard-data.json')
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading data:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#f5f5f7'
      }}>
        <div style={{
          fontSize: '17px',
          color: '#86868b',
          fontWeight: 400
        }}>Loading dashboard...</div>
      </div>
    )
  }

  if (!data) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#f5f5f7'
      }}>
        <div style={{
          fontSize: '17px',
          color: '#ff3b30',
          fontWeight: 400
        }}>Error loading data. Please run the data processing script first.</div>
      </div>
    )
  }

  return <Dashboard data={data} />
}

