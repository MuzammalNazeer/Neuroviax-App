import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const BANK_TXNS = [
  { id: 'bt1', desc: 'Stripe Merchant Payout #441', amount: '+$14,200.00', type: 'CREDIT', date: 'Nov 30, 2026' },
  { id: 'bt2', desc: 'Apex Semiconductor Wire Transfer', amount: '-$18,400.00', type: 'DEBIT', date: 'Nov 28, 2026' },
  { id: 'bt3', desc: 'Enterprise SaaS Annual Invoice', amount: '+$9,600.00', type: 'CREDIT', date: 'Nov 26, 2026' },
];

export const BankTransactionsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Bank Transactions" subtitle="Verified Bank Feed Ledger" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={BANK_TXNS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.desc}>{item.desc}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.amt, item.type === 'DEBIT' && { color: '#f87171' }]}>{item.amount}</Text>
              <Badge label={item.type} variant={item.type === 'CREDIT' ? 'success' : 'warning'} size="sm" />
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
  desc: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  date: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginBottom: 4 },
});
