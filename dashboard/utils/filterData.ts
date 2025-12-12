import { FilterState } from '@/components/FilterPanel'

export function filterDashboardData(data: any, filters: FilterState): any {
  // If no filters are active, return original data
  const hasActiveFilters = Object.values(filters).some(arr => arr.length > 0)
  if (!hasActiveFilters) {
    return data
  }

  // For now, we'll filter the defaultRatesByCategory data
  // In a real implementation, you'd filter the raw data and recalculate all metrics
  // This is a simplified version that filters the categorical breakdowns
  
  const filtered = { ...data }

  // Filter defaultRatesByCategory based on selected filters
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

  // Recalculate key metrics based on filtered data
  // This is a simplified calculation - in production, you'd want to recalculate from raw data
  if (hasActiveFilters) {
    // Calculate totals from filtered categories
    let totalApplications = 0
    let totalDefaults = 0

    // Sum up from all category arrays
    Object.values(filtered.defaultRatesByCategory || {}).forEach((categoryArray: any) => {
      if (Array.isArray(categoryArray)) {
        categoryArray.forEach((item: any) => {
          totalApplications += item.total || 0
          totalDefaults += item.defaults || 0
        })
      }
    })

    // Update key metrics (simplified - in production, recalculate from raw filtered data)
    if (totalApplications > 0) {
      filtered.keyMetrics = {
        ...filtered.keyMetrics,
        totalApplications,
        totalDefaults,
        defaultRate: ((totalDefaults / totalApplications) * 100).toFixed(2)
      }
    }
  }

  return filtered
}

