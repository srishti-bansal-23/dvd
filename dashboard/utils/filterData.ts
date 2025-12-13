import { FilterState } from '@/components/FilterPanel'

export function filterDashboardData(data: any, filters: FilterState): any {
  // If no filters are active, return original data
  const hasActiveFilters = Object.values(filters).some(arr => arr.length > 0)
  if (!hasActiveFilters) {
    return data
  }

  const filtered = { ...data }

  // Filter defaultRatesByCategory based on selected filters
  // Only show categories that match the selected filters
  if (filters.gender.length > 0) {
    filtered.defaultRatesByCategory = {
      ...filtered.defaultRatesByCategory,
      CODE_GENDER: filtered.defaultRatesByCategory.CODE_GENDER?.filter((item: any) =>
        filters.gender.includes(item.category)
      ) || []
    }
  }

  if (filters.contractType.length > 0) {
    filtered.defaultRatesByCategory = {
      ...filtered.defaultRatesByCategory,
      NAME_CONTRACT_TYPE: filtered.defaultRatesByCategory.NAME_CONTRACT_TYPE?.filter((item: any) =>
        filters.contractType.includes(item.category)
      ) || []
    }
  }

  if (filters.incomeType.length > 0) {
    filtered.defaultRatesByCategory = {
      ...filtered.defaultRatesByCategory,
      NAME_INCOME_TYPE: filtered.defaultRatesByCategory.NAME_INCOME_TYPE?.filter((item: any) =>
        filters.incomeType.includes(item.category)
      ) || []
    }
  }

  if (filters.educationType.length > 0) {
    filtered.defaultRatesByCategory = {
      ...filtered.defaultRatesByCategory,
      NAME_EDUCATION_TYPE: filtered.defaultRatesByCategory.NAME_EDUCATION_TYPE?.filter((item: any) =>
        filters.educationType.includes(item.category)
      ) || []
    }
  }

  if (filters.familyStatus.length > 0) {
    filtered.defaultRatesByCategory = {
      ...filtered.defaultRatesByCategory,
      NAME_FAMILY_STATUS: filtered.defaultRatesByCategory.NAME_FAMILY_STATUS?.filter((item: any) =>
        filters.familyStatus.includes(item.category)
      ) || []
    }
  }

  if (filters.housingType.length > 0) {
    filtered.defaultRatesByCategory = {
      ...filtered.defaultRatesByCategory,
      NAME_HOUSING_TYPE: filtered.defaultRatesByCategory.NAME_HOUSING_TYPE?.filter((item: any) =>
        filters.housingType.includes(item.category)
      ) || []
    }
  }

  // Recalculate key metrics based on filtered categorical data
  // Since categories overlap (e.g., a person can be both "Male" and "Working"),
  // we estimate the intersection by using the most specific filter (smallest total)
  // and calculating a weighted average default rate across all active filters
  const categoryTotals: Record<string, { total: number; defaults: number }> = {}

  // Collect totals from each filtered category
  Object.entries(filtered.defaultRatesByCategory || {}).forEach(([categoryKey, categoryArray]: [string, any]) => {
    if (Array.isArray(categoryArray) && categoryArray.length > 0) {
      categoryTotals[categoryKey] = categoryArray.reduce((acc: { total: number; defaults: number }, item: any) => {
        return {
          total: acc.total + (item.total || 0),
          defaults: acc.defaults + (item.defaults || 0)
        }
      }, { total: 0, defaults: 0 })
    }
  })

  // Calculate metrics from filtered categories
  const activeCategoryKeys = Object.keys(categoryTotals)
  
  if (activeCategoryKeys.length > 0) {
    const categoryValues = activeCategoryKeys.map(key => ({
      key,
      ...categoryTotals[key]
    }))
    
    // Use the most specific category (smallest total) as base for counts
    // This is closest to the actual intersection when multiple filters are active
    const mostSpecific = categoryValues.reduce((min, curr) => 
      curr.total < min.total ? curr : min
    )

    const totalApplications = mostSpecific.total

    // Calculate weighted average default rate across all active filtered categories
    // Weight by total applications in each category
    const totalWeight = categoryValues.reduce((sum, cat) => sum + cat.total, 0)
    const weightedDefaultRate = totalWeight > 0
      ? categoryValues.reduce((sum, cat) => {
          const rate = cat.total > 0 ? (cat.defaults / cat.total) * 100 : 0
          return sum + (rate * cat.total)
        }, 0) / totalWeight
      : 0

    // Estimate defaults based on weighted rate and total applications
    const estimatedDefaults = Math.round((totalApplications * weightedDefaultRate) / 100)

    // Update key metrics
    filtered.keyMetrics = {
      ...filtered.keyMetrics,
      totalApplications,
      totalDefaults: estimatedDefaults,
      defaultRate: weightedDefaultRate.toFixed(2)
    }

    // Update target distribution based on filtered data
    filtered.targetDistribution = {
      noDefault: {
        count: totalApplications - estimatedDefaults,
        percentage: totalApplications > 0 
          ? (((totalApplications - estimatedDefaults) / totalApplications) * 100).toFixed(2)
          : '0.00'
      },
      default: {
        count: estimatedDefaults,
        percentage: totalApplications > 0 
          ? ((estimatedDefaults / totalApplications) * 100).toFixed(2)
          : '0.00'
      },
      total: totalApplications
    }
  }

  // Filter risk segments (age x gender) based on gender filter
  if (filters.gender.length > 0 && filtered.riskSegments && filtered.riskSegments.length > 0) {
    filtered.riskSegments = filtered.riskSegments.map((segment: any) => {
      if (segment.type === 'ageGender' && segment.data) {
        return {
          ...segment,
          data: segment.data.filter((item: any) => 
            filters.gender.includes(item.gender)
          )
        }
      }
      return segment
    })
  }

  // Filter portfolio risk based on contract type filter
  if (filters.contractType.length > 0 && filtered.portfolioRisk) {
    // Portfolio risk is based on credit groups, which don't directly map to contract type
    // So we'll keep it as is, but the overall metrics will reflect the filtered data
  }

  return filtered
}

