'use client'

import { useState, useEffect } from 'react'
import { FilterState } from './FilterPanel'
import { Filter, Users, DollarSign, Briefcase, Home, Search, X, ChevronDown } from 'lucide-react'

interface FilterSidebarProps {
  data: any
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  isOpen: boolean
  onToggle: () => void
}

export default function FilterSidebar({ data, filters, onFiltersChange, isOpen, onToggle }: FilterSidebarProps) {
  const [activeTab, setActiveTab] = useState<string>('demographic')
  const [searchTerms, setSearchTerms] = useState<Record<string, string>>({})
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const updateFilter = (key: keyof FilterState, value: string) => {
    const currentValues = filters[key]
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value]
    
    onFiltersChange({
      ...filters,
      [key]: newValues
    })
  }

  const clearAllFilters = () => {
    onFiltersChange({
      gender: [],
      contractType: [],
      incomeType: [],
      educationType: [],
      familyStatus: [],
      housingType: []
    })
    setSearchTerms({})
  }

  const clearFilterCategory = (key: keyof FilterState) => {
    onFiltersChange({
      ...filters,
      [key]: []
    })
    setSearchTerms({
      ...searchTerms,
      [key]: ''
    })
  }

  const getFilterOptions = (categoryKey: string) => {
    if (!data?.defaultRatesByCategory?.[categoryKey]) return []
    return data.defaultRatesByCategory[categoryKey].map((item: any) => item.category)
  }

  const filterOptions = (options: string[], searchTerm: string) => {
    if (!searchTerm) return options
    return options.filter(opt => 
      opt.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const activeFilterCount = Object.values(filters).reduce((sum, arr) => sum + arr.length, 0)

  const tabs = [
    { id: 'demographic', label: 'Demographic', icon: Users },
    { id: 'financial', label: 'Financial', icon: DollarSign },
    { id: 'employment', label: 'Employment', icon: Briefcase },
    { id: 'housing', label: 'Housing', icon: Home }
  ]

  return (
    <>
      {/* Backdrop Overlay for Mobile */}
      {isOpen && isMobile && (
        <div
          onClick={onToggle}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.4)',
            zIndex: 999
          }}
        />
      )}

      {/* Mobile Toggle Button */}
      <button
        onClick={onToggle}
        style={{
          position: 'fixed',
          top: '20px',
          left: isOpen ? (isMobile ? '20px' : '340px') : '20px',
          zIndex: 1001,
          background: '#007AFF',
          color: '#ffffff',
          border: 'none',
          borderRadius: '10px',
          padding: '10px 16px',
          fontSize: '13px',
          fontWeight: 500,
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0, 122, 255, 0.25)',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#0051D5'
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 122, 255, 0.35)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#007AFF'
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 122, 255, 0.25)'
        }}
      >
        <Search size={16} />
        <span>{isOpen ? 'Hide Filters' : 'Show Filters'}</span>
        {activeFilterCount > 0 && !isOpen && (
          <span style={{
            background: '#ffffff',
            color: '#007AFF',
            borderRadius: '10px',
            padding: '2px 6px',
            fontSize: '11px',
            fontWeight: 600,
            marginLeft: '4px',
            minWidth: '18px',
            textAlign: 'center'
          }}>
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Sidebar */}
      <div
        style={{
          position: 'fixed',
          left: isOpen ? '0' : '-320px',
          top: '0',
          width: isMobile ? '280px' : '320px',
          height: '100vh',
          background: '#ffffff',
          boxShadow: '1px 0 20px rgba(0, 0, 0, 0.08)',
          zIndex: 1000,
          transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          borderRight: '1px solid rgba(0, 0, 0, 0.06)'
        }}
      >
        {/* Sidebar Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
          background: '#ffffff'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Filter size={20} color="#1D1D1F" />
              <h2 style={{
                fontSize: '20px',
                fontWeight: 600,
                color: '#1D1D1F',
                margin: 0,
                letterSpacing: '-0.01em',
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
              }}>
                Filters
              </h2>
            </div>
            {activeFilterCount > 0 && (
              <span style={{
                background: '#007AFF',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 600,
                padding: '4px 8px',
                borderRadius: '10px',
                minWidth: '24px',
                textAlign: 'center',
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
              }}>
                {activeFilterCount}
              </span>
            )}
          </div>
          {activeFilterCount > 0 && (
            <button
              onClick={clearAllFilters}
              style={{
                width: '100%',
                background: '#F5F5F7',
                border: 'none',
                color: '#1D1D1F',
                borderRadius: '8px',
                padding: '8px 16px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#E5E5E7'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#F5F5F7'
              }}
            >
              <X size={14} />
              Clear All Filters
            </button>
          )}
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
          background: '#FAFAFA'
        }}>
          {tabs.map(tab => {
            const IconComponent = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1,
                  padding: '12px 8px',
                  border: 'none',
                  background: activeTab === tab.id ? '#ffffff' : 'transparent',
                  borderBottom: activeTab === tab.id ? '2px solid #007AFF' : '2px solid transparent',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: activeTab === tab.id ? 600 : 500,
                  color: activeTab === tab.id ? '#1D1D1F' : '#86868B',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                }}
              >
                <IconComponent size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Filter Content */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px',
          background: '#ffffff'
        }}>
          {/* Demographic Tab */}
          {activeTab === 'demographic' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Gender */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <label style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1D1D1F',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Gender
                  </label>
                  {filters.gender.length > 0 && (
                    <button
                      onClick={() => clearFilterCategory('gender')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#007AFF',
                        fontSize: '11px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        padding: '2px 6px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {getFilterOptions('CODE_GENDER').map((option: string) => (
                    <label key={option} style={{
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: '#1D1D1F',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      transition: 'background 0.15s ease',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F5F5F7'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                    >
                      <input
                        type="checkbox"
                        checked={filters.gender.includes(option)}
                        onChange={() => updateFilter('gender', option)}
                        style={{
                          marginRight: '10px',
                          width: '18px',
                          height: '18px',
                          cursor: 'pointer',
                          accentColor: '#007AFF'
                        }}
                      />
                      <span>{option === 'M' ? 'Male' : option === 'F' ? 'Female' : option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <label style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1D1D1F',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Education
                  </label>
                  {filters.educationType.length > 0 && (
                    <button
                      onClick={() => clearFilterCategory('educationType')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#007AFF',
                        fontSize: '11px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        padding: '2px 6px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Search education..."
                  value={searchTerms.educationType || ''}
                  onChange={(e) => setSearchTerms({ ...searchTerms, educationType: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    borderRadius: '8px',
                    fontSize: '13px',
                    marginBottom: '8px',
                    outline: 'none',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif',
                    background: '#F5F5F7'
                  }}
                />
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '4px',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}>
                  {filterOptions(getFilterOptions('NAME_EDUCATION_TYPE'), searchTerms.educationType || '').map((option: string) => (
                    <label key={option} style={{
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: '#1D1D1F',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      transition: 'background 0.15s ease',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F5F5F7'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                    >
                      <input
                        type="checkbox"
                        checked={filters.educationType.includes(option)}
                        onChange={() => updateFilter('educationType', option)}
                        style={{
                          marginRight: '10px',
                          width: '18px',
                          height: '18px',
                          cursor: 'pointer',
                          accentColor: '#007AFF'
                        }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Family Status */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <label style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1D1D1F',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Family Status
                  </label>
                  {filters.familyStatus.length > 0 && (
                    <button
                      onClick={() => clearFilterCategory('familyStatus')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#007AFF',
                        fontSize: '11px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        padding: '2px 6px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {getFilterOptions('NAME_FAMILY_STATUS').map((option: string) => (
                    <label key={option} style={{
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: '#1D1D1F',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      transition: 'background 0.15s ease',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F5F5F7'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                    >
                      <input
                        type="checkbox"
                        checked={filters.familyStatus.includes(option)}
                        onChange={() => updateFilter('familyStatus', option)}
                        style={{
                          marginRight: '10px',
                          width: '18px',
                          height: '18px',
                          cursor: 'pointer',
                          accentColor: '#007AFF'
                        }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Financial Tab */}
          {activeTab === 'financial' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Contract Type */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <label style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1D1D1F',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Contract Type
                  </label>
                  {filters.contractType.length > 0 && (
                    <button
                      onClick={() => clearFilterCategory('contractType')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#007AFF',
                        fontSize: '11px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        padding: '2px 6px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {getFilterOptions('NAME_CONTRACT_TYPE').map((option: string) => (
                    <label key={option} style={{
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: '#1D1D1F',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      transition: 'background 0.15s ease',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F5F5F7'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                    >
                      <input
                        type="checkbox"
                        checked={filters.contractType.includes(option)}
                        onChange={() => updateFilter('contractType', option)}
                        style={{
                          marginRight: '10px',
                          width: '18px',
                          height: '18px',
                          cursor: 'pointer',
                          accentColor: '#007AFF'
                        }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Employment Tab */}
          {activeTab === 'employment' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Income Type */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <label style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1D1D1F',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Income Type
                  </label>
                  {filters.incomeType.length > 0 && (
                    <button
                      onClick={() => clearFilterCategory('incomeType')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#007AFF',
                        fontSize: '11px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        padding: '2px 6px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Search income type..."
                  value={searchTerms.incomeType || ''}
                  onChange={(e) => setSearchTerms({ ...searchTerms, incomeType: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    borderRadius: '8px',
                    fontSize: '13px',
                    marginBottom: '8px',
                    outline: 'none',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif',
                    background: '#F5F5F7'
                  }}
                />
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '4px',
                  maxHeight: '300px',
                  overflowY: 'auto'
                }}>
                  {filterOptions(getFilterOptions('NAME_INCOME_TYPE'), searchTerms.incomeType || '').map((option: string) => (
                    <label key={option} style={{
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: '#1D1D1F',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      transition: 'background 0.15s ease',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F5F5F7'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                    >
                      <input
                        type="checkbox"
                        checked={filters.incomeType.includes(option)}
                        onChange={() => updateFilter('incomeType', option)}
                        style={{
                          marginRight: '10px',
                          width: '18px',
                          height: '18px',
                          cursor: 'pointer',
                          accentColor: '#007AFF'
                        }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Housing Tab */}
          {activeTab === 'housing' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Housing Type */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <label style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1D1D1F',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Housing Type
                  </label>
                  {filters.housingType.length > 0 && (
                    <button
                      onClick={() => clearFilterCategory('housingType')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#007AFF',
                        fontSize: '11px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        padding: '2px 6px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Search housing type..."
                  value={searchTerms.housingType || ''}
                  onChange={(e) => setSearchTerms({ ...searchTerms, housingType: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    borderRadius: '8px',
                    fontSize: '13px',
                    marginBottom: '8px',
                    outline: 'none',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif',
                    background: '#F5F5F7'
                  }}
                />
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '4px',
                  maxHeight: '300px',
                  overflowY: 'auto'
                }}>
                  {filterOptions(getFilterOptions('NAME_HOUSING_TYPE'), searchTerms.housingType || '').map((option: string) => (
                    <label key={option} style={{
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: '#1D1D1F',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      transition: 'background 0.15s ease',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F5F5F7'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent'
                    }}
                    >
                      <input
                        type="checkbox"
                        checked={filters.housingType.includes(option)}
                        onChange={() => updateFilter('housingType', option)}
                        style={{
                          marginRight: '10px',
                          width: '18px',
                          height: '18px',
                          cursor: 'pointer',
                          accentColor: '#007AFF'
                        }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
