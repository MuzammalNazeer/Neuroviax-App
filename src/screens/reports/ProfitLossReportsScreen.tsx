import React from 'react';
import { ReportTemplateView } from './ReportTemplateView';

export const ProfitLossReportsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <ReportTemplateView
    navigation={navigation}
    title="Profit & Loss Reports"
    subtitle="Audited Net Margin Statement"
    kpi1Title="Net Profit"
    kpi1Value="+$36,450"
    kpi2Title="Net Margin"
    kpi2Value="28.4%"
    rows={[
      { label: 'Gross Sales Revenue', value: '+$128,450', badge: 'INCOME' },
      { label: 'Cost of Goods Sold (COGS)', value: '-$52,180' },
      { label: 'Gross Profit', value: '$76,270', badge: '59.4%' },
      { label: 'Total Operating Expenses', value: '-$39,820' },
      { label: 'Net Operating Profit', value: '+$36,450', badge: 'AUDITED' },
    ]}
  />
);
