import React from 'react';
import { DomainCopilotView } from './DomainCopilotView';

export const InventoryCopilotScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <DomainCopilotView
    navigation={navigation}
    title="Inventory Copilot"
    subtitle="Stockout Prevention & EOQ"
    domain="Inventory"
    greeting="Inventory Copilot active. Ask me about low-stock alerts, EOQ reorder sizes, or warehouse transfers."
    prompts={['Which items need reorder?', 'Optimal EOQ for Gateways', 'Warehouse stock health']}
  />
);
