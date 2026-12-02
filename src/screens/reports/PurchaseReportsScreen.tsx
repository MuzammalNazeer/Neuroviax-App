import React from 'react';
import { ReportTemplateView } from './ReportTemplateView';

export const PurchaseReportsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <ReportTemplateView
    navigation={navigation}
    title="Purchase Reports"
    subtitle="Procurement & Vendor Spend"
    kpi1Title="Total PO Spend"
    kpi1Value="$92,150"
    kpi2Title="Issued POs"
    kpi2Value="24"
    rows={[
      { label: 'Apex Semiconductor Supply', value: '$42,500', badge: '99% SLA' },
      { label: 'Global Vision Optics Ltd', value: '$28,550', badge: '95% SLA' },
      { label: 'Titan Industrial Logistics', value: '$21,100', badge: '91% SLA' },
    ]}
  />
);
