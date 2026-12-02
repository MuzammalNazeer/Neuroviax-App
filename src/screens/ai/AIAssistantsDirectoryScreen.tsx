import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const COPILOTS = [
  { id: 'c1', name: 'Sales Copilot', route: 'SalesCopilot', desc: 'Revenue forecasts & conversion optimization', icon: 'trending-up', color: colors.primary },
  { id: 'c2', name: 'Procurement Copilot', route: 'ProcurementCopilot', desc: 'Auto-PO & supplier SLA negotiation', icon: 'cart', color: colors.secondaryLight },
  { id: 'c3', name: 'Inventory Copilot', route: 'InventoryCopilot', desc: 'Stockout prevention & EOQ sizing', icon: 'cube', color: '#f59e0b' },
  { id: 'c4', name: 'Marketing Copilot', route: 'MarketingCopilot', desc: 'Campaign targeting & churn win-back', icon: 'megaphone', color: '#f472b6' },
  { id: 'c5', name: 'Support Copilot', route: 'SupportCopilot', desc: 'Ticket triage & RMA sentiment analysis', icon: 'headset', color: '#38bdf8' },
  { id: 'c6', name: 'Finance Copilot', route: 'FinanceCopilot', desc: 'Cash flow runway & anomaly audits', icon: 'wallet', color: '#a78bfa' },
];

export const AIAssistantsDirectoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="AI Assistants Directory" subtitle="6 Autonomous Domain Copilots" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={COPILOTS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate(item.route)}>
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={[styles.iconBox, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon as any} size={22} color={item.color} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.desc}>{item.desc}</Text>
              </View>
              <Badge label="ONLINE" variant="success" size="sm" />
            </View>
          </Card>
        </TouchableOpacity>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  desc: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
