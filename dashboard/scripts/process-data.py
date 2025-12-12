#!/usr/bin/env python3
"""
Data processing script for DVD Dashboard
Processes CSV data and generates JSON for the dashboard
"""

import pandas as pd
import json
import os
from pathlib import Path

DATA_DIR = Path(__file__).parent.parent.parent / 'data_dvd'
OUTPUT_DIR = Path(__file__).parent.parent / 'public' / 'data'

# Ensure output directory exists
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

print('Processing application data...')

# Read application data
app_data = pd.read_csv(DATA_DIR / 'application_data.csv', low_memory=False)
print(f'Loaded {len(app_data):,} records')

# Process target distribution
target_counts = app_data['TARGET'].value_counts()
target_distribution = {
    'noDefault': {
        'count': int(target_counts.get(0, 0)),
        'percentage': f'{(target_counts.get(0, 0) / len(app_data) * 100):.2f}'
    },
    'default': {
        'count': int(target_counts.get(1, 0)),
        'percentage': f'{(target_counts.get(1, 0) / len(app_data) * 100):.2f}'
    },
    'total': len(app_data)
}

# Process default rates by categorical variables
categorical_vars = ['CODE_GENDER', 'NAME_CONTRACT_TYPE', 'NAME_INCOME_TYPE',
                   'NAME_EDUCATION_TYPE', 'NAME_FAMILY_STATUS', 'NAME_HOUSING_TYPE']

default_rates_by_category = {}

for col in categorical_vars:
    if col in app_data.columns:
        grouped = app_data.groupby(col)['TARGET'].agg(['count', 'sum', 'mean'])
        grouped.columns = ['total', 'defaults', 'defaultRate']
        grouped['defaultRate'] = (grouped['defaultRate'] * 100).round(2)
        grouped = grouped.sort_values('defaultRate', ascending=False)
        
        default_rates_by_category[col] = [
            {
                'category': str(idx),
                'total': int(row['total']),
                'defaults': int(row['defaults']),
                'defaultRate': f'{row["defaultRate"]:.2f}'
            }
            for idx, row in grouped.iterrows()
        ]

# Process age analysis
app_data['AGE'] = -app_data['DAYS_BIRTH'] / 365.25
age_bins = [0, 25, 30, 35, 40, 45, 50, 55, 60, 100]
age_labels = ['<25', '25-30', '30-35', '35-40', '40-45', '45-50', '50-55', '55-60', '60+']
app_data['AGE_GROUP'] = pd.cut(app_data['AGE'], bins=age_bins, labels=age_labels)

age_analysis = []
for group in age_labels:
    group_data = app_data[app_data['AGE_GROUP'] == group]
    if len(group_data) > 0:
        total = len(group_data)
        defaults = int(group_data['TARGET'].sum())
        default_rate = (defaults / total * 100) if total > 0 else 0
        age_analysis.append({
            'ageGroup': group,
            'total': total,
            'defaults': defaults,
            'defaultRate': f'{default_rate:.2f}'
        })

# Process credit amount analysis
credit_bins = [0, 200000, 400000, 600000, 800000, 1000000, float('inf')]
credit_labels = ['<200K', '200-400K', '400-600K', '600-800K', '800K-1M', '>1M']
app_data['CREDIT_GROUP'] = pd.cut(app_data['AMT_CREDIT'], bins=credit_bins, labels=credit_labels)

credit_analysis = []
for group in credit_labels:
    group_data = app_data[app_data['CREDIT_GROUP'] == group]
    if len(group_data) > 0:
        total = len(group_data)
        defaults = int(group_data['TARGET'].sum())
        default_rate = (defaults / total * 100) if total > 0 else 0
        credit_analysis.append({
            'creditGroup': group,
            'total': total,
            'defaults': defaults,
            'defaultRate': f'{default_rate:.2f}'
        })

# Process children analysis
children_analysis = []
if 'CNT_CHILDREN' in app_data.columns:
    children_groups = app_data.groupby('CNT_CHILDREN')['TARGET'].agg(['count', 'sum', 'mean'])
    for children, row in children_groups.iterrows():
        if row['count'] > 0:
            children_analysis.append({
                'children': int(children),
                'total': int(row['count']),
                'defaults': int(row['sum']),
                'defaultRate': f'{(row["mean"] * 100):.2f}'
            })
    children_analysis = sorted(children_analysis, key=lambda x: x['children'])[:10]  # Top 10

# Process income distribution
income_analysis = []
if 'AMT_INCOME_TOTAL' in app_data.columns:
    income_bins = [0, 100000, 150000, 200000, 250000, 300000, 500000, float('inf')]
    income_labels = ['<100K', '100-150K', '150-200K', '200-250K', '250-300K', '300-500K', '>500K']
    app_data['INCOME_GROUP'] = pd.cut(app_data['AMT_INCOME_TOTAL'], bins=income_bins, labels=income_labels)
    
    for group in income_labels:
        group_data = app_data[app_data['INCOME_GROUP'] == group]
        if len(group_data) > 0:
            total = len(group_data)
            defaults = int(group_data['TARGET'].sum())
            default_rate = (defaults / total * 100) if total > 0 else 0
            income_analysis.append({
                'incomeGroup': group,
                'total': total,
                'defaults': defaults,
                'defaultRate': f'{default_rate:.2f}'
            })

# Process external source scores
external_source_analysis = []
for source in ['EXT_SOURCE_1', 'EXT_SOURCE_2', 'EXT_SOURCE_3']:
    if source in app_data.columns:
        # Create bins for external source scores
        source_data = app_data[app_data[source].notna()].copy()
        if len(source_data) > 0:
            bins = [0, 0.2, 0.4, 0.6, 0.8, 1.0]
            labels = ['0-0.2', '0.2-0.4', '0.4-0.6', '0.6-0.8', '0.8-1.0']
            source_data.loc[:, 'SOURCE_GROUP'] = pd.cut(source_data[source], bins=bins, labels=labels)
            
            source_groups = []
            for label in labels:
                group_data = source_data[source_data['SOURCE_GROUP'] == label]
                if len(group_data) > 0:
                    total = len(group_data)
                    defaults = int(group_data['TARGET'].sum())
                    default_rate = (defaults / total * 100) if total > 0 else 0
                    source_groups.append({
                        'scoreRange': label,
                        'total': total,
                        'defaults': defaults,
                        'defaultRate': f'{default_rate:.2f}'
                    })
            external_source_analysis.append({
                'source': source,
                'data': source_groups
            })

# Process employment duration
employment_analysis = []
if 'DAYS_EMPLOYED' in app_data.columns:
    app_data['YEARS_EMPLOYED'] = -app_data['DAYS_EMPLOYED'] / 365.25
    app_data.loc[app_data['YEARS_EMPLOYED'] < 0, 'YEARS_EMPLOYED'] = 0
    
    emp_bins = [0, 1, 3, 5, 10, 20, float('inf')]
    emp_labels = ['<1', '1-3', '3-5', '5-10', '10-20', '20+']
    app_data['EMP_GROUP'] = pd.cut(app_data['YEARS_EMPLOYED'], bins=emp_bins, labels=emp_labels)
    
    for group in emp_labels:
        group_data = app_data[app_data['EMP_GROUP'] == group]
        if len(group_data) > 0:
            total = len(group_data)
            defaults = int(group_data['TARGET'].sum())
            default_rate = (defaults / total * 100) if total > 0 else 0
            employment_analysis.append({
                'empGroup': group,
                'total': total,
                'defaults': defaults,
                'defaultRate': f'{default_rate:.2f}'
            })

# Process income to credit ratio
income_credit_analysis = []
if 'AMT_INCOME_TOTAL' in app_data.columns and 'AMT_CREDIT' in app_data.columns:
    app_data['INCOME_CREDIT_RATIO'] = app_data['AMT_INCOME_TOTAL'] / app_data['AMT_CREDIT']
    ratio_bins = [0, 0.2, 0.3, 0.4, 0.5, 1.0, float('inf')]
    ratio_labels = ['<0.2', '0.2-0.3', '0.3-0.4', '0.4-0.5', '0.5-1.0', '>1.0']
    app_data['RATIO_GROUP'] = pd.cut(app_data['INCOME_CREDIT_RATIO'], bins=ratio_bins, labels=ratio_labels)
    
    for group in ratio_labels:
        group_data = app_data[app_data['RATIO_GROUP'] == group]
        if len(group_data) > 0:
            total = len(group_data)
            defaults = int(group_data['TARGET'].sum())
            default_rate = (defaults / total * 100) if total > 0 else 0
            income_credit_analysis.append({
                'ratioGroup': group,
                'total': total,
                'defaults': defaults,
                'defaultRate': f'{default_rate:.2f}'
            })

# Risk stratification based on multiple factors
risk_segments = []
if 'AGE' in app_data.columns and 'CODE_GENDER' in app_data.columns:
    # Age x Gender risk matrix
    age_gender_risk = []
    for age_group in age_labels:
        age_data = app_data[app_data['AGE_GROUP'] == age_group]
        for gender in ['M', 'F']:
            if gender in age_data['CODE_GENDER'].values:
                gender_data = age_data[age_data['CODE_GENDER'] == gender]
                if len(gender_data) > 100:  # Minimum sample size
                    total = len(gender_data)
                    defaults = int(gender_data['TARGET'].sum())
                    default_rate = (defaults / total * 100) if total > 0 else 0
                    age_gender_risk.append({
                        'ageGroup': age_group,
                        'gender': gender,
                        'total': total,
                        'defaults': defaults,
                        'defaultRate': f'{default_rate:.2f}'
                    })
    risk_segments.append({
        'type': 'ageGender',
        'data': age_gender_risk
    })

# Portfolio risk analysis (Credit Amount with volume)
portfolio_risk = []
for credit_item in credit_analysis:
    portfolio_risk.append({
        'creditGroup': credit_item['creditGroup'],
        'total': credit_item['total'],
        'defaults': credit_item['defaults'],
        'defaultRate': credit_item['defaultRate'],
        'portfolioShare': f'{(credit_item["total"] / len(app_data) * 100):.2f}',
        'riskContribution': f'{(credit_item["defaults"] / target_counts.get(1, 1) * 100):.2f}'
    })

# Risk score distribution (combine all external sources)
risk_score_distribution = []
if all(col in app_data.columns for col in ['EXT_SOURCE_1', 'EXT_SOURCE_2', 'EXT_SOURCE_3']):
    # Create composite risk score (average of available sources)
    app_data['COMPOSITE_RISK_SCORE'] = app_data[['EXT_SOURCE_1', 'EXT_SOURCE_2', 'EXT_SOURCE_3']].mean(axis=1, skipna=True)
    risk_bins = [0, 0.2, 0.4, 0.6, 0.8, 1.0]
    risk_labels = ['Very High Risk (0-0.2)', 'High Risk (0.2-0.4)', 'Medium Risk (0.4-0.6)', 
                   'Low Risk (0.6-0.8)', 'Very Low Risk (0.8-1.0)']
    app_data['RISK_CATEGORY'] = pd.cut(app_data['COMPOSITE_RISK_SCORE'], bins=risk_bins, labels=risk_labels)
    
    for label in risk_labels:
        group_data = app_data[app_data['RISK_CATEGORY'] == label]
        if len(group_data) > 0:
            total = len(group_data)
            defaults = int(group_data['TARGET'].sum())
            default_rate = (defaults / total * 100) if total > 0 else 0
            risk_score_distribution.append({
                'riskCategory': label,
                'total': total,
                'defaults': defaults,
                'defaultRate': f'{default_rate:.2f}',
                'avgScore': f'{group_data["COMPOSITE_RISK_SCORE"].mean():.3f}'
            })

# Education x Housing risk matrix
education_housing_risk = []
if 'NAME_EDUCATION_TYPE' in app_data.columns and 'NAME_HOUSING_TYPE' in app_data.columns:
    top_education = ['Higher education', 'Secondary / secondary special', 'Incomplete higher']
    top_housing = ['House / apartment', 'Rented apartment', 'With parents', 'Municipal apartment']
    
    for edu in top_education:
        edu_data = app_data[app_data['NAME_EDUCATION_TYPE'] == edu]
        for housing in top_housing:
            if housing in edu_data['NAME_HOUSING_TYPE'].values:
                housing_data = edu_data[edu_data['NAME_HOUSING_TYPE'] == housing]
                if len(housing_data) > 50:  # Minimum sample size
                    total = len(housing_data)
                    defaults = int(housing_data['TARGET'].sum())
                    default_rate = (defaults / total * 100) if total > 0 else 0
                    education_housing_risk.append({
                        'education': edu,
                        'housing': housing,
                        'total': total,
                        'defaults': defaults,
                        'defaultRate': f'{default_rate:.2f}'
                    })

# Calculate key metrics
key_metrics = {
    'totalApplications': len(app_data),
    'defaultRate': f'{(target_counts.get(1, 0) / len(app_data) * 100):.2f}',
    'avgIncome': float(app_data['AMT_INCOME_TOTAL'].mean()) if 'AMT_INCOME_TOTAL' in app_data.columns else 0,
    'avgCredit': float(app_data['AMT_CREDIT'].mean()) if 'AMT_CREDIT' in app_data.columns else 0,
    'avgAge': float(app_data['AGE'].mean()) if 'AGE' in app_data.columns else 0,
    'totalDefaults': int(target_counts.get(1, 0)),
    'totalNonDefaults': int(target_counts.get(0, 0))
}

# Prepare final data
processed_data = {
    'targetDistribution': target_distribution,
    'defaultRatesByCategory': default_rates_by_category,
    'ageAnalysis': age_analysis,
    'creditAnalysis': credit_analysis,
    'childrenAnalysis': children_analysis,
    'incomeAnalysis': income_analysis,
    'externalSourceAnalysis': external_source_analysis,
    'employmentAnalysis': employment_analysis,
    'incomeCreditAnalysis': income_credit_analysis,
    'riskSegments': risk_segments,
    'portfolioRisk': portfolio_risk,
    'riskScoreDistribution': risk_score_distribution,
    'educationHousingRisk': education_housing_risk,
    'keyMetrics': key_metrics,
    'timestamp': pd.Timestamp.now().isoformat()
}

# Save processed data
output_file = OUTPUT_DIR / 'dashboard-data.json'
with open(output_file, 'w') as f:
    json.dump(processed_data, f, indent=2)

print(f'Data processing complete!')
print(f'Output saved to: {output_file}')
print(f'\nSummary:')
print(f'  Total Applications: {key_metrics["totalApplications"]:,}')
print(f'  Default Rate: {key_metrics["defaultRate"]}%')
print(f'  Average Income: ${key_metrics["avgIncome"]:,.0f}')
print(f'  Average Credit: ${key_metrics["avgCredit"]:,.0f}')
print(f'  Average Age: {key_metrics["avgAge"]:.1f} years')

