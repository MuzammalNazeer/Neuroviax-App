import React from 'react';
import { ReportTemplateView } from './ReportTemplateView';

export const TaxReportsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <ReportTemplateView
    navigation={navigation}
    title="Tax Reports"
    subtitle="GST / VAT & Corporate Tax Filing"
    kpi1Title="Collected Tax"
    kpi1Value="$10,276"
    kpi2Title="Input Credits"
    kpi2Value="$4,120"
    rows={[
      { label: 'Sales VAT / GST Collected (8%)', value: '$10,276', badge: 'FILED' },
      { label: 'Input Tax Credit (Purchases)', value: '-$4,120', badge: 'VERIFIED' },
      { label: 'Net Tax Liability Payable', value: '$6,156', badge: 'DUE DEC 15' },
    ]}
  />
);
