import React from 'react';
import { DomainCopilotView } from './DomainCopilotView';

export const SalesCopilotScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <DomainCopilotView
    navigation={navigation}
    title="Sales Copilot"
    subtitle="Revenue & Pipeline Intelligence"
    domain="Sales"
    greeting="Sales Copilot active. Ask me about Q4 revenue forecasts, top SKUs, or conversion trends."
    prompts={['Forecast next month sales', 'Top performing SKUs', 'Conversion rate audit']}
  />
);
