const fs = require('fs');
const path = require('path');
const Papa = require('papaparse');

const DATA_DIR = path.join(__dirname, '../../data_dvd');
const OUTPUT_DIR = path.join(__dirname, '../public/data');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('Processing application data...');

// Read and process application data
const csvContent = fs.readFileSync(path.join(DATA_DIR, 'application_data.csv'), 'utf-8');
const parsed = Papa.parse(csvContent, {
  header: true,
  skipEmptyLines: true,
  dynamicTyping: true
});

const data = parsed.data;
console.log(`Loaded ${data.length} records`);

// Process target distribution
const targetCounts = data.reduce((acc, row) => {
  const target = row.TARGET || 0;
  acc[target] = (acc[target] || 0) + 1;
  return acc;
}, {});

const targetDistribution = {
  noDefault: { count: targetCounts[0] || 0, percentage: ((targetCounts[0] || 0) / data.length * 100).toFixed(2) },
  default: { count: targetCounts[1] || 0, percentage: ((targetCounts[1] || 0) / data.length * 100).toFixed(2) },
  total: data.length
};

// Process default rates by categorical variables
const categoricalVars = ['CODE_GENDER', 'NAME_CONTRACT_TYPE', 'NAME_INCOME_TYPE', 
                        'NAME_EDUCATION_TYPE', 'NAME_FAMILY_STATUS', 'NAME_HOUSING_TYPE'];

const defaultRatesByCategory = {};

categoricalVars.forEach(col => {
  const grouped = {};
  data.forEach(row => {
    if (row[col] && row.TARGET !== undefined) {
      const key = String(row[col]);
      if (!grouped[key]) {
        grouped[key] = { total: 0, defaults: 0 };
      }
      grouped[key].total++;
      if (row.TARGET === 1) {
        grouped[key].defaults++;
      }
    }
  });
  
  defaultRatesByCategory[col] = Object.entries(grouped).map(([key, value]) => ({
    category: key,
    total: value.total,
    defaults: value.defaults,
    defaultRate: ((value.defaults / value.total) * 100).toFixed(2)
  })).sort((a, b) => parseFloat(b.defaultRate) - parseFloat(a.defaultRate));
});

// Process age analysis
const ageData = data
  .filter(row => row.DAYS_BIRTH && row.TARGET !== undefined)
  .map(row => ({
    age: Math.round(-row.DAYS_BIRTH / 365.25),
    target: row.TARGET
  }));

const ageGroups = {
  '<25': { total: 0, defaults: 0 },
  '25-30': { total: 0, defaults: 0 },
  '30-35': { total: 0, defaults: 0 },
  '35-40': { total: 0, defaults: 0 },
  '40-45': { total: 0, defaults: 0 },
  '45-50': { total: 0, defaults: 0 },
  '50-55': { total: 0, defaults: 0 },
  '55-60': { total: 0, defaults: 0 },
  '60+': { total: 0, defaults: 0 }
};

ageData.forEach(row => {
  let group;
  if (row.age < 25) group = '<25';
  else if (row.age < 30) group = '25-30';
  else if (row.age < 35) group = '30-35';
  else if (row.age < 40) group = '35-40';
  else if (row.age < 45) group = '40-45';
  else if (row.age < 50) group = '45-50';
  else if (row.age < 55) group = '50-55';
  else if (row.age < 60) group = '55-60';
  else group = '60+';
  
  ageGroups[group].total++;
  if (row.target === 1) ageGroups[group].defaults++;
});

const ageAnalysis = Object.entries(ageGroups).map(([group, value]) => ({
  ageGroup: group,
  total: value.total,
  defaults: value.defaults,
  defaultRate: value.total > 0 ? ((value.defaults / value.total) * 100).toFixed(2) : '0.00'
}));

// Process credit amount analysis
const creditData = data
  .filter(row => row.AMT_CREDIT && row.TARGET !== undefined)
  .map(row => ({
    credit: row.AMT_CREDIT,
    target: row.TARGET
  }));

const creditGroups = {
  '<200K': { total: 0, defaults: 0 },
  '200-400K': { total: 0, defaults: 0 },
  '400-600K': { total: 0, defaults: 0 },
  '600-800K': { total: 0, defaults: 0 },
  '800K-1M': { total: 0, defaults: 0 },
  '>1M': { total: 0, defaults: 0 }
};

creditData.forEach(row => {
  let group;
  const credit = row.credit;
  if (credit < 200000) group = '<200K';
  else if (credit < 400000) group = '200-400K';
  else if (credit < 600000) group = '400-600K';
  else if (credit < 800000) group = '600-800K';
  else if (credit < 1000000) group = '800K-1M';
  else group = '>1M';
  
  creditGroups[group].total++;
  if (row.target === 1) creditGroups[group].defaults++;
});

const creditAnalysis = Object.entries(creditGroups).map(([group, value]) => ({
  creditGroup: group,
  total: value.total,
  defaults: value.defaults,
  defaultRate: value.total > 0 ? ((value.defaults / value.total) * 100).toFixed(2) : '0.00'
}));

// Calculate key metrics
const keyMetrics = {
  totalApplications: data.length,
  defaultRate: targetDistribution.default.percentage,
  avgIncome: data.filter(r => r.AMT_INCOME_TOTAL).reduce((sum, r) => sum + (r.AMT_INCOME_TOTAL || 0), 0) / data.filter(r => r.AMT_INCOME_TOTAL).length,
  avgCredit: data.filter(r => r.AMT_CREDIT).reduce((sum, r) => sum + (r.AMT_CREDIT || 0), 0) / data.filter(r => r.AMT_CREDIT).length,
  avgAge: ageData.length > 0 ? ageData.reduce((sum, r) => sum + r.age, 0) / ageData.length : 0
};

// Save processed data
const processedData = {
  targetDistribution,
  defaultRatesByCategory,
  ageAnalysis,
  creditAnalysis,
  keyMetrics,
  timestamp: new Date().toISOString()
};

fs.writeFileSync(
  path.join(OUTPUT_DIR, 'dashboard-data.json'),
  JSON.stringify(processedData, null, 2)
);

console.log('Data processing complete!');
console.log(`Output saved to: ${path.join(OUTPUT_DIR, 'dashboard-data.json')}`);

