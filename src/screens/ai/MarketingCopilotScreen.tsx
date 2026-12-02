import React from 'react';
import { DomainCopilotView } from './DomainCopilotView';

export const MarketingCopilotScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <DomainCopilotView
    navigation={navigation}
    title="Marketing Copilot"
    subtitle="Campaign & Churn Intelligence"
    domain="Marketing"
    greeting="Marketing Copilot active. Ask me to draft VIP campaigns or analyze customer retention."
    prompts={['Draft VIP upgrade campaign', 'At-risk customer win-back', 'Best channel ROI']}
  />
);
