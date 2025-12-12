'use client'

import { useState } from 'react'

export interface FilterState {
  gender: string[]
  contractType: string[]
  incomeType: string[]
  educationType: string[]
  familyStatus: string[]
  housingType: string[]
}

interface FilterPanelProps {
  data: any
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
}

export default function FilterPanel({ data, filters, onFiltersChange }: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true)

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
  }

  const getFilterOptions = (categoryKey: string) => {
    if (!data?.defaultRatesByCategory?.[categoryKey]) return []
    return data.defaultRatesByCategory[categoryKey].map((item: any) => item.category)
  }

  const activeFilterCount = Object.values(filters).reduce((sum, arr) => sum + arr.length, 0)

  return (
    <div style={{
      background: '#ffffff',
      borderRadius: '18px',
      padding: '24px',
      marginBottom: '32px',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
      border: '1px solid rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: isExpanded ? '24px' : '0',
        cursor: 'pointer',
        userSelect: 'none'
      }} onClick={() => setIsExpanded(!isExpanded)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            color: '#1D1D1F',
            margin: 0
          }}>
            Filters
          </h3>
          {activeFilterCount > 0 && (
            <span style={{
              background: '#007AFF',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 600,
              padding: '4px 8px',
              borderRadius: '12px',
              minWidth: '24px',
              textAlign: 'center'
            }}>
              {activeFilterCount}
            </span>
          )}
        </div>
        <div style={{
          fontSize: '14px',
          color: '#86868B',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {activeFilterCount > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                clearAllFilters()
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#007AFF',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: '6px',
                marginRight: '8px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 122, 255, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
              }}
            >
              Clear All
            </button>
          )}
          <span>{isExpanded ? '▼' : '▶'}</span>
        </div>
      </div>

      {isExpanded && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {/* Gender Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1D1D1F',
              marginBottom: '12px'
            }}>
              Gender
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {getFilterOptions('CODE_GENDER').map((option: string) => (
                <label key={option} style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#1D1D1F'
                }}>
                  <input
                    type="checkbox"
                    checked={filters.gender.includes(option)}
                    onChange={() => updateFilter('gender', option)}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer'
                    }}
                  />
                  <span>{option === 'M' ? 'Male' : option === 'F' ? 'Female' : option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Contract Type Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1D1D1F',
              marginBottom: '12px'
            }}>
              Contract Type
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {getFilterOptions('NAME_CONTRACT_TYPE').map((option: string) => (
                <label key={option} style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#1D1D1F'
                }}>
                  <input
                    type="checkbox"
                    checked={filters.contractType.includes(option)}
                    onChange={() => updateFilter('contractType', option)}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer'
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Income Type Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1D1D1F',
              marginBottom: '12px'
            }}>
              Income Type
            </label>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '8px',
              maxHeight: '200px',
              overflowY: 'auto',
              paddingRight: '8px'
            }}>
              {getFilterOptions('NAME_INCOME_TYPE').map((option: string) => (
                <label key={option} style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#1D1D1F'
                }}>
                  <input
                    type="checkbox"
                    checked={filters.incomeType.includes(option)}
                    onChange={() => updateFilter('incomeType', option)}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer'
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Education Type Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1D1D1F',
              marginBottom: '12px'
            }}>
              Education
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {getFilterOptions('NAME_EDUCATION_TYPE').map((option: string) => (
                <label key={option} style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#1D1D1F'
                }}>
                  <input
                    type="checkbox"
                    checked={filters.educationType.includes(option)}
                    onChange={() => updateFilter('educationType', option)}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer'
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Family Status Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1D1D1F',
              marginBottom: '12px'
            }}>
              Family Status
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {getFilterOptions('NAME_FAMILY_STATUS').map((option: string) => (
                <label key={option} style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#1D1D1F'
                }}>
                  <input
                    type="checkbox"
                    checked={filters.familyStatus.includes(option)}
                    onChange={() => updateFilter('familyStatus', option)}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer'
                    }}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Housing Type Filter */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1D1D1F',
              marginBottom: '12px'
            }}>
              Housing Type
            </label>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '8px',
              maxHeight: '200px',
              overflowY: 'auto',
              paddingRight: '8px'
            }}>
              {getFilterOptions('NAME_HOUSING_TYPE').map((option: string) => (
                <label key={option} style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#1D1D1F'
                }}>
                  <input
                    type="checkbox"
                    checked={filters.housingType.includes(option)}
                    onChange={() => updateFilter('housingType', option)}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      cursor: 'pointer'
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
  )
}

