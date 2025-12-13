'use client'

import { useState, useMemo, useEffect } from 'react'
import MetricCard from './MetricCard'
import FilterSidebar from './FilterSidebar'
import { FilterState } from './FilterPanel'
import { BarChart3, Users, DollarSign, Briefcase, Sparkles, ChevronDown, LucideProps } from 'lucide-react'
import TargetDistributionChart from './charts/TargetDistributionChart'
import DefaultRatesChart from './charts/DefaultRatesChart'
import AgeAnalysisChart from './charts/AgeAnalysisChart'
import CreditAnalysisChart from './charts/CreditAnalysisChart'
import ChildrenAnalysisChart from './charts/ChildrenAnalysisChart'
import IncomeAnalysisChart from './charts/IncomeAnalysisChart'
import ExternalSourceChart from './charts/ExternalSourceChart'
import EmploymentAnalysisChart from './charts/EmploymentAnalysisChart'
import IncomeCreditRatioChart from './charts/IncomeCreditRatioChart'
import RiskHeatmapChart from './charts/RiskHeatmapChart'
import PortfolioRiskChart from './charts/PortfolioRiskChart'
import RadarChart from './charts/RadarChart'
import AreaChart from './charts/AreaChart'
import FunnelChart from './charts/FunnelChart'
import TreeMapChart from './charts/TreeMapChart'
import { filterDashboardData } from '@/utils/filterData'

interface DashboardProps {
  data: any
}

interface CategorySectionProps {
  title: string
  description: string
  defaultExpanded?: boolean
  children: React.ReactNode
  icon?: React.ComponentType<LucideProps>
}

function CategorySection({ title, description, defaultExpanded = true, children, icon: IconComponent }: CategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)

  return (
    <div style={{
      background: '#ffffff',
      borderRadius: '12px',
      padding: '0',
      marginBottom: '20px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(0, 0, 0, 0.05)',
      overflow: 'hidden',
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
    }}>
      <div 
        style={{
          padding: '20px 24px',
          borderBottom: isExpanded ? '1px solid rgba(0, 0, 0, 0.05)' : 'none',
          cursor: 'pointer',
          userSelect: 'none',
          background: isExpanded ? '#FAFAFA' : '#ffffff',
          transition: 'all 0.2s ease',
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
        }}
        onClick={() => setIsExpanded(!isExpanded)}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = isExpanded ? '#F5F5F7' : '#FAFAFA'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = isExpanded ? '#FAFAFA' : '#ffffff'
        }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {IconComponent && (
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: '#F5F5F7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <IconComponent size={18} color="#1D1D1F" />
              </div>
            )}
            <div>
              <h2 style={{
                fontSize: '20px',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: '#1D1D1F',
                margin: '0 0 4px 0',
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
              }}>
                {title}
              </h2>
              <p style={{
                fontSize: '13px',
                color: '#86868B',
                margin: 0,
                fontWeight: 400,
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
              }}>
                {description}
              </p>
            </div>
          </div>
          <ChevronDown 
            size={20} 
            color="#86868B"
            style={{
              transition: 'transform 0.2s ease',
              transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)'
            }}
          />
        </div>
      </div>
      {isExpanded && (
        <div style={{ padding: '24px', background: '#ffffff' }}>
          {children}
        </div>
      )}
    </div>
  )
}

export default function Dashboard({ data }: DashboardProps) {
  const [filters, setFilters] = useState<FilterState>({
    gender: [],
    contractType: [],
    incomeType: [],
    educationType: [],
    familyStatus: [],
    housingType: []
  })
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 768) {
        setSidebarOpen(false)
      }
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const filteredData = useMemo(() => {
    return filterDashboardData(data, filters)
  }, [data, filters])

  const { 
    targetDistribution, 
    defaultRatesByCategory, 
    ageAnalysis, 
    creditAnalysis,
    childrenAnalysis,
    incomeAnalysis,
    externalSourceAnalysis,
    employmentAnalysis,
    incomeCreditAnalysis,
    riskSegments,
    portfolioRisk,
    riskScoreDistribution,
    keyMetrics 
  } = filteredData

  const activeFilterCount = Object.values(filters).reduce((sum, arr) => sum + arr.length, 0)
  const hasActiveFilters = activeFilterCount > 0

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F5F5F7',
      padding: 0,
      margin: 0,
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
    }}>
      {/* Filter Sidebar */}
      <FilterSidebar 
        data={data}
        filters={filters}
        onFiltersChange={setFilters}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <div style={{
        marginLeft: sidebarOpen && !isMobile ? '320px' : '0',
        transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        padding: '32px 24px',
        maxWidth: sidebarOpen && !isMobile ? 'calc(100% - 320px)' : '100%'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {/* Header */}
          <div style={{
            marginBottom: '32px',
            paddingBottom: '24px',
            borderBottom: '1px solid rgba(0, 0, 0, 0.06)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '16px'
            }}>
              <div>
                <h1 style={{
                  fontSize: '40px',
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  color: '#1D1D1F',
                  margin: '0 0 8px 0',
                  lineHeight: 1.1,
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                }}>
                  Risk Analytics Dashboard
                </h1>
                <p style={{
                  fontSize: '17px',
                  color: '#86868B',
                  fontWeight: 400,
                  margin: 0,
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                }}>
                  Comprehensive loan application risk analysis and portfolio insights
                </p>
              </div>
              {activeFilterCount > 0 && (
                <div style={{
                  background: '#007AFF',
                  color: '#ffffff',
                  padding: '10px 18px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 500,
                  boxShadow: '0 2px 8px rgba(0, 122, 255, 0.25)',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                }}>
                  {activeFilterCount} {activeFilterCount === 1 ? 'Filter' : 'Filters'} Active
                </div>
              )}
            </div>
          </div>

          {/* Key Metrics */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '40px'
          }}>
            <MetricCard
              title="Total Applications"
              value={keyMetrics?.totalApplications?.toLocaleString() || '0'}
              subtitle="All time"
              color="#1D1D1F"
            />
            <MetricCard
              title="Default Rate"
              value={`${parseFloat(keyMetrics?.defaultRate || '0').toFixed(2)}%`}
              subtitle="Overall default percentage"
              color="#1D1D1F"
            />
            <MetricCard
              title="Total Defaults"
              value={keyMetrics?.totalDefaults?.toLocaleString() || '0'}
              subtitle="Applications in default"
              color="#1D1D1F"
            />
            <MetricCard
              title="Avg Income"
              value={`$${Math.round(keyMetrics?.avgIncome || 0).toLocaleString()}`}
              subtitle="Average applicant income"
              color="#1D1D1F"
            />
            <MetricCard
              title="Avg Credit"
              value={`$${Math.round(keyMetrics?.avgCredit || 0).toLocaleString()}`}
              subtitle="Average credit amount"
              color="#1D1D1F"
            />
            <MetricCard
              title="Avg Age"
              value={`${Math.round(keyMetrics?.avgAge || 0)} years`}
              subtitle="Average applicant age"
              color="#1D1D1F"
            />
          </div>

          {/* 1. OVERVIEW & PORTFOLIO ANALYSIS */}
          <CategorySection
            title="Overview & Portfolio Analysis"
            description="High-level portfolio metrics and distribution analysis"
            defaultExpanded={true}
            icon={BarChart3}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Target Distribution Chart */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px'
                }}>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    margin: 0,
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Target Distribution
                  </h3>
                  {hasActiveFilters && (
                    <span style={{
                      fontSize: '12px',
                      color: '#007AFF',
                      fontWeight: 500,
                      padding: '4px 8px',
                      background: 'rgba(0, 122, 255, 0.1)',
                      borderRadius: '6px',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}>
                      Filtered
                    </span>
                  )}
                </div>
                <TargetDistributionChart data={targetDistribution} />
              </div>

              {/* Portfolio Risk Analysis - Hide when filters are active */}
              {!hasActiveFilters && portfolioRisk && portfolioRisk.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '8px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Portfolio Risk Analysis
                  </h3>
                  <p style={{
                    fontSize: '13px',
                    color: '#86868B',
                    marginBottom: '20px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default rate by credit amount with portfolio volume (bars = default rate, line = volume)
                  </p>
                  <PortfolioRiskChart data={portfolioRisk} />
                </div>
              )}

              {/* TreeMap - Portfolio Distribution - Hide when filters are active */}
              {!hasActiveFilters && portfolioRisk && portfolioRisk.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '8px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Portfolio Distribution TreeMap
                  </h3>
                  <p style={{
                    fontSize: '13px',
                    color: '#86868B',
                    marginBottom: '20px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Credit amount distribution (size = volume, color = risk level)
                  </p>
                  <TreeMapChart data={[{
                    name: 'Portfolio',
                    value: portfolioRisk.reduce((sum: number, item: any) => sum + item.total, 0),
                    children: portfolioRisk.map((item: any) => ({
                      name: item.creditGroup,
                      value: item.total
                    }))
                  }]} />
                </div>
              )}
            </div>
          </CategorySection>

          {/* 2. DEMOGRAPHIC ANALYSIS */}
          <CategorySection
            title="Demographic Analysis"
            description="Risk patterns across demographic segments including age, gender, family status, and housing"
            defaultExpanded={true}
            icon={Users}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Risk Heatmap - Age x Gender */}
              {riskSegments && riskSegments.length > 0 && riskSegments[0]?.data && riskSegments[0].data.length > 0 && (
                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    <h3 style={{
                      fontSize: '17px',
                      fontWeight: 600,
                      letterSpacing: '-0.01em',
                      color: '#1D1D1F',
                      margin: 0,
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}>
                      Risk Heatmap: Age × Gender
                    </h3>
                    {hasActiveFilters && filters.gender.length > 0 && (
                      <span style={{
                        fontSize: '12px',
                        color: '#007AFF',
                        fontWeight: 500,
                        padding: '4px 8px',
                        background: 'rgba(0, 122, 255, 0.1)',
                        borderRadius: '6px',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                      }}>
                        Filtered
                      </span>
                    )}
                  </div>
                  <p style={{
                    fontSize: '13px',
                    color: '#86868B',
                    marginBottom: '20px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default rates across age groups and gender (darker colors = higher risk)
                  </p>
                  <RiskHeatmapChart data={riskSegments[0].data} />
                </div>
              )}

              {/* Age Analysis - Hide when filters are active (cross-dimensional analysis) */}
              {!hasActiveFilters && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '16px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rate by Age Group
                  </h3>
                  <AgeAnalysisChart data={ageAnalysis} />
                </div>
              )}

              {/* Children Analysis - Hide when filters are active */}
              {!hasActiveFilters && childrenAnalysis && childrenAnalysis.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '16px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rate by Number of Children
                  </h3>
                  <ChildrenAnalysisChart data={childrenAnalysis} />
                </div>
              )}

              {/* Default Rates by Category */}
              <div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px'
                }}>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    margin: 0,
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rates by Demographic Categories
                  </h3>
                  {hasActiveFilters && (
                    <span style={{
                      fontSize: '12px',
                      color: '#007AFF',
                      fontWeight: 500,
                      padding: '4px 8px',
                      background: 'rgba(0, 122, 255, 0.1)',
                      borderRadius: '6px',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                    }}>
                      Filtered
                    </span>
                  )}
                </div>
                <DefaultRatesChart data={defaultRatesByCategory} />
              </div>
              
              {/* Message when filters are active */}
              {hasActiveFilters && (
                <div style={{
                  padding: '16px',
                  background: '#F5F5F7',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 122, 255, 0.2)',
                  marginTop: '16px'
                }}>
                  <p style={{
                    fontSize: '13px',
                    color: '#1D1D1F',
                    margin: 0,
                    lineHeight: 1.5,
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    <strong>Note:</strong> Some charts are hidden when filters are active because they represent cross-dimensional analyses that cannot be accurately filtered with pre-aggregated data. Clear filters to view all charts.
                  </p>
                </div>
              )}
            </div>
          </CategorySection>

          {/* 3. FINANCIAL ANALYSIS */}
          <CategorySection
            title="Financial Analysis"
            description="Credit risk assessment based on income, credit amounts, and financial ratios"
            defaultExpanded={true}
            icon={DollarSign}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Credit Analysis - Hide when filters are active */}
              {!hasActiveFilters && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '16px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rate by Credit Amount
                  </h3>
                  <CreditAnalysisChart data={creditAnalysis} />
                </div>
              )}

              {/* Income Analysis - Hide when filters are active */}
              {!hasActiveFilters && incomeAnalysis && incomeAnalysis.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '16px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rate by Income Level
                  </h3>
                  <IncomeAnalysisChart data={incomeAnalysis} />
                </div>
              )}

              {/* Income-Credit Ratio - Hide when filters are active */}
              {!hasActiveFilters && incomeCreditAnalysis && incomeCreditAnalysis.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '16px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rate by Income-to-Credit Ratio
                  </h3>
                  <IncomeCreditRatioChart data={incomeCreditAnalysis} />
                </div>
              )}

              {/* External Source Scores - Hide when filters are active */}
              {!hasActiveFilters && externalSourceAnalysis && externalSourceAnalysis.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '16px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rate by External Source Scores
                  </h3>
                  <ExternalSourceChart data={externalSourceAnalysis} />
                </div>
              )}
            </div>
          </CategorySection>

          {/* 4. EMPLOYMENT & OCCUPATION ANALYSIS */}
          <CategorySection
            title="Employment & Occupation Analysis"
            description="Risk assessment based on employment status, duration, and occupation type"
            defaultExpanded={false}
            icon={Briefcase}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Employment Analysis - Hide when filters are active */}
              {!hasActiveFilters && employmentAnalysis && employmentAnalysis.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '16px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default Rate by Employment Duration
                  </h3>
                  <EmploymentAnalysisChart data={employmentAnalysis} />
                </div>
              )}
            </div>
          </CategorySection>

          {/* 5. ADVANCED RISK VISUALIZATIONS */}
          <CategorySection
            title="Advanced Risk Visualizations"
            description="Multi-dimensional risk analysis using advanced charting techniques"
            defaultExpanded={false}
            icon={Sparkles}
          >
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
              gap: '32px'
            }}>
              {/* Radar Chart - Multi-dimensional Risk - Hide when filters are active */}
              {!hasActiveFilters && ageAnalysis && ageAnalysis.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '8px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Risk Profile Radar
                  </h3>
                  <p style={{
                    fontSize: '13px',
                    color: '#86868B',
                    marginBottom: '20px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Multi-dimensional risk analysis by age groups
                  </p>
                  <RadarChart data={ageAnalysis.map((item: any) => ({
                    category: item.ageGroup,
                    value: parseFloat(item.defaultRate)
                  }))} />
                </div>
              )}

              {/* Area Chart - Trend Visualization - Hide when filters are active */}
              {!hasActiveFilters && creditAnalysis && creditAnalysis.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '8px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Credit Risk Trend
                  </h3>
                  <p style={{
                    fontSize: '13px',
                    color: '#86868B',
                    marginBottom: '20px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Default rate trend across credit amounts
                  </p>
                  <AreaChart data={creditAnalysis.map((item: any) => ({
                    category: item.creditGroup,
                    value: parseFloat(item.defaultRate)
                  }))} />
                </div>
              )}

              {/* Funnel Chart - Risk Segmentation - Hide when filters are active */}
              {!hasActiveFilters && riskScoreDistribution && riskScoreDistribution.length > 0 && (
                <div>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: '#1D1D1F',
                    marginBottom: '8px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Risk Segmentation Funnel
                  </h3>
                  <p style={{
                    fontSize: '13px',
                    color: '#86868B',
                    marginBottom: '20px',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif'
                  }}>
                    Portfolio distribution across risk categories
                  </p>
                  <FunnelChart data={riskScoreDistribution.map((item: any) => ({
                    category: item.riskCategory,
                    value: item.total
                  }))} />
                </div>
              )}
            </div>
          </CategorySection>
        </div>
      </div>
    </div>
  )
}
