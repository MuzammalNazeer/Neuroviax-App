import React from 'react';
import { DomainCopilotView } from './DomainCopilotView';

export const SupportCopilotScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <DomainCopilotView
    navigation={navigation}
    title="Support Copilot"
    subtitle="Ticket Triage & Sentiment"
    domain="Support"
    greeting="Support Copilot active. Ask me about customer sentiment, open RMAs, or SLA resolution times."
    prompts={['Summarize customer feedback', 'Open RMA requests', 'Average ticket resolution']}
  />
);
