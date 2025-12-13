'use client'

import { Filter } from 'lucide-react'

interface NavbarProps {
  onFilterToggle: () => void
  isSidebarOpen: boolean
  activeFilterCount: number
}

export default function Navbar({ onFilterToggle, isSidebarOpen, activeFilterCount }: NavbarProps) {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '64px',
      background: '#ffffff',
      borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      zIndex: 999,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '20px'
      }}>
        <button
          onClick={onFilterToggle}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            background: 'transparent',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            color: isSidebarOpen ? '#007AFF' : '#1D1D1F'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#F5F5F7'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <Filter size={20} />
          {activeFilterCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              background: '#FF3B30',
              color: '#ffffff',
              borderRadius: '10px',
              padding: '2px 6px',
              fontSize: '10px',
              fontWeight: 600,
              minWidth: '18px',
              textAlign: 'center',
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif',
              lineHeight: '14px'
            }}>
              {activeFilterCount}
            </span>
          )}
        </button>
        <h1 style={{
          fontSize: '24px',
          fontWeight: 600,
          letterSpacing: '-0.02em',
          color: '#1D1D1F',
          margin: 0,
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
        }}>
          Risk Analytics Dashboard
        </h1>
      </div>
    </nav>
  )
}

