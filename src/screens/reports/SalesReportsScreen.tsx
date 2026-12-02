import React from 'react';
import { ReportTemplateView } from './ReportTemplateView';

export const SalesReportsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <ReportTemplateView
    navigation={navigation}
    title="Sales Reports"
    subtitle="Channel & SKU Revenue Audit"
    kpi1Title="Gross Sales"
    kpi1Value="$128,450"
    kpi2Title="Orders"
    kpi2Value="375"
    rows={[
      { label: 'Direct POS Terminal', value: '$54,200', badge: '42%' },
      { label: 'Shopify & E-Commerce', value: '$38,900', badge: '30%' },
      { label: 'B2B Wholesale Invoices', value: '$24,150', badge: '19%' },
      { label: 'Mobile App Checkout', value: '$11,200', badge: '9%' },
    ]}
  />
);
