import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';
import { MOCK_CUSTOMERS } from '../../services/mockData';

export const CustomerLifetimeValueScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Customer Lifetime Value" subtitle="CLV & Retention Economics" showBack onBack={() => navigation.goBack()} />
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.kpiRow}>
        <StatCard title="Avg Enterprise CLV" value="$14,820" change={16.4} isPositive icon="cash-outline" iconColor={colors.primary} />
        <StatCard title="Retention Rate" value="91.2%" change={2.8} isPositive icon="shield-checkmark-outline" iconColor={colors.secondaryLight} />
      </View>

      <Text style={styles.secTitle}>Top Accounts by Lifetime Value</Text>
      {MOCK_CUSTOMERS.map((c) => (
        <Card key={c.id} style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{c.name}</Text>
              <Text style={styles.sub}>{c.ordersCount} Orders • {c.segment}</Text>
            </View>
            <Text style={styles.clv}>${c.totalSpent.toLocaleString()}</Text>
          </View>
        </Card>
      ))}
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  clv: { fontSize: 16, fontWeight: '800', color: colors.primaryLight },
});
