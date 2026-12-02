import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const TXNS = [
  { id: 'tx1', ref: 'PAY-99412', customer: 'Solaris Energy Global', amount: 4250, method: 'Stripe Card', status: 'SETTLED', date: 'Today, 11:20 AM' },
  { id: 'tx2', ref: 'PAY-99411', customer: 'Apex Retail Logistics', amount: 1890, method: 'Bank Wire', status: 'SETTLED', date: 'Yesterday' },
  { id: 'tx3', ref: 'PAY-99410', customer: 'CyberLink Telecoms', amount: 3120, method: 'Stripe Card', status: 'PENDING', date: 'Nov 28, 2026' },
];

export const PaymentTransactionsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Payment Transactions" subtitle="All Inbound & Outbound Settlements" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={TXNS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('PaymentDetails', { txn: item })}>
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ref}>{item.ref}</Text>
                <Text style={styles.cust}>{item.customer}</Text>
                <Text style={styles.meta}>{item.method} • {item.date}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.amt}>+${item.amount.toLocaleString()}</Text>
                <Badge label={item.status} variant={item.status === 'SETTLED' ? 'success' : 'warning'} size="sm" />
              </View>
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
  ref: { fontSize: 12, fontWeight: '800', color: colors.primaryLight, fontFamily: 'monospace' },
  cust: { fontSize: 15, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  meta: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginBottom: 4 },
});
