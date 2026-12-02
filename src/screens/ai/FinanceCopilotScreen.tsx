import React from 'react';
import { DomainCopilotView } from './DomainCopilotView';

export const FinanceCopilotScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <DomainCopilotView
    navigation={navigation}
    title="Finance Copilot"
    subtitle="Cash Flow & Anomaly Audits"
    domain="Finance"
    greeting="Finance Copilot active. Ask me about 30-day cash flow, expense anomalies, or net profit margins."
    prompts={['30-day cash flow forecast', 'Check expense anomalies', 'Net profit margin summary']}
  />
);
