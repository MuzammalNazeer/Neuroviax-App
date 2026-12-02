import React from 'react';
import { ReportTemplateView } from './ReportTemplateView';

export const InventoryReportsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <ReportTemplateView
    navigation={navigation}
    title="Inventory Reports"
    subtitle="Valuation & Stock Turnover"
    kpi1Title="Stock Valuation"
    kpi1Value="$186,200"
    kpi2Title="Turnover Rate"
    kpi2Value="6.4x"
    rows={[
      { label: 'Main Branch — HQ', value: '1,240 units', badge: '96% HEALTH' },
      { label: 'Central Fulfillment Hub', value: '3,820 units', badge: '89% HEALTH' },
      { label: 'Low Stock Threshold Items', value: '2 SKUs', badge: 'ACTION' },
      { label: 'Dead Stock Ratio', value: '1.2%', badge: 'OPTIMAL' },
    ]}
  />
);
