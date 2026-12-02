import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { showAlert } from '../../utils/alert';

export const CustomerCampaignsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [campaigns, setCampaigns] = useState([
    { id: 'cp1', name: 'Q4 VIP Hardware Upgrade Offer', channel: 'Email + WhatsApp', openRate: '64%', status: 'ACTIVE' },
    { id: 'cp2', name: 'At-Risk Win-Back Automation', channel: 'AI Personalized Email', openRate: '48%', status: 'RUNNING' },
    { id: 'cp3', name: 'New Year Enterprise Bundle', channel: 'Omnichannel', openRate: '—', status: 'DRAFT' },
  ]);

  const launchNew = () => {
    const item = { id: `cp_${Date.now()}`, name: 'Flash Loyalty Rewards', channel: 'WhatsApp + Email', openRate: '0%', status: 'ACTIVE' };
    setCampaigns([item, ...campaigns]);
    showAlert('Campaign Launched', 'Flash Loyalty Rewards dispatched to VIP Champions.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Customer Campaigns"
        subtitle="AI-Targeted Retention & Upsell"
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'add-circle-outline', onPress: launchNew }}
      />
      <FlatList
        data={campaigns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>{item.channel} • Open Rate: {item.openRate}</Text>
              </View>
              <Badge label={item.status} variant={item.status === 'DRAFT' ? 'warning' : 'success'} size="sm" />
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
