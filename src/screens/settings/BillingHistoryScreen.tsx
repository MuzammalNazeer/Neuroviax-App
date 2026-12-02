import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const INVOICES = [
  { id: 'inv1', ref: 'INV-2026-11', plan: 'Enterprise Tier — Monthly', amount: '$149.00', date: 'Nov 28, 2026', status: 'PAID' },
  { id: 'inv2', ref: 'INV-2026-10', plan: 'Enterprise Tier — Monthly', amount: '$149.00', date: 'Oct 28, 2026', status: 'PAID' },
  { id: 'inv3', ref: 'INV-2026-09', plan: 'Pro Growth — Monthly', amount: '$149.00', date: 'Sep 28, 2026', status: 'PAID' },
];

export const BillingHistoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Billing History" subtitle="Subscription Invoices & Receipts" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={INVOICES}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.ref}>{item.ref}</Text>
              <Text style={styles.plan}>{item.plan}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amt}>{item.amount}</Text>
              <Badge label={item.status} variant="success" size="sm" />
            </View>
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
  ref: { fontSize: 12, fontWeight: '800', color: colors.primaryLight, fontFamily: 'monospace' },
  plan: { fontSize: 14, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  date: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginBottom: 4 },
});
