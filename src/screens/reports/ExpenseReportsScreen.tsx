import React from 'react';
import { ReportTemplateView } from './ReportTemplateView';

export const ExpenseReportsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <ReportTemplateView
    navigation={navigation}
    title="Expense Reports"
    subtitle="Operating Cost Breakdown"
    kpi1Title="Total Expenses"
    kpi1Value="$39,820"
    kpi2Title="Budget Used"
    kpi2Value="78%"
    rows={[
      { label: 'Payroll & Operations', value: '$22,400', badge: '56%' },
      { label: 'Logistics & Warehousing', value: '$9,850', badge: '25%' },
      { label: 'Cloud & AI Infrastructure', value: '$4,120', badge: '10%' },
      { label: 'Marketing & Growth', value: '$3,450', badge: '9%' },
    ]}
  />
);
