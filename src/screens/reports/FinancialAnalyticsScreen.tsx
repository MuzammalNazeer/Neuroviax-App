import React from 'react';
import { ReportTemplateView } from './ReportTemplateView';

export const FinancialAnalyticsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <ReportTemplateView
    navigation={navigation}
    title="Financial Analytics"
    subtitle="Ratios, Runway & Unit Economics"
    kpi1Title="Cash Runway"
    kpi1Value="9.4 Mo"
    kpi2Title="EBITDA Margin"
    kpi2Value="31.2%"
    rows={[
      { label: 'Current Ratio (Liquidity)', value: '2.45x', badge: 'STRONG' },
      { label: 'Customer Acquisition Payback', value: '2.1 Mo', badge: 'OPTIMAL' },
      { label: 'LTV : CAC Ratio', value: '6.8 : 1', badge: 'EXCELLENT' },
      { label: 'Working Capital', value: '$165,250', badge: 'HEALTHY' },
    ]}
  />
);
