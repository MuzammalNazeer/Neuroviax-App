import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const ACTIONS = [
  { id: 'act1', action: 'Dispatched Auto-PO #PO-891 (Apex Semiconductor)', copilot: 'Procurement Copilot', time: '2 hours ago', status: 'EXECUTED' },
  { id: 'act2', action: 'Flagged Marketing Spend Spike (+32%)', copilot: 'Finance Copilot', time: 'Yesterday', status: 'LOGGED' },
  { id: 'act3', action: 'Sent Win-Back Offer to 19 At-Risk Customers', copilot: 'Marketing Copilot', time: '3 days ago', status: 'EXECUTED' },
];

export const AIActionHistoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="AI Action Execution History" subtitle="Autonomous ABOP Audit Trail" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={ACTIONS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.action}>{item.action}</Text>
              <Text style={styles.sub}>{item.copilot} • {item.time}</Text>
            </View>
            <Badge label={item.status} variant="success" size="sm" />
          </View>
        </Card>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  action: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
