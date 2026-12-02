import React from 'react';
import { DomainCopilotView } from './DomainCopilotView';

export const ProcurementCopilotScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <DomainCopilotView
    navigation={navigation}
    title="Procurement Copilot"
    subtitle="Vendor & Auto-PO Intelligence"
    domain="Procurement"
    greeting="Procurement Copilot active. Ask me about supplier lead times, vendor SLAs, or pending POs."
    prompts={['Best vendor for Edge Gateways', 'Pending PO status', 'Negotiate lead time']}
  />
);
