import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const PaymentReconciliationScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [items, setItems] = useState([
    { id: 'r1', ref: 'INV-4821 ⇄ Stripe #441', diff: '$0.00', status: 'MATCHED' },
    { id: 'r2', ref: 'PO-891 ⇄ Bank Wire #902', diff: '$0.00', status: 'MATCHED' },
    { id: 'r3', ref: 'POS-Shift #11 ⇄ Cash Vault', diff: '$12.50', status: 'UNRECONCILED' },
  ]);

  const reconcileAll = () => {
    setItems((prev) => prev.map((i) => ({ ...i, status: 'MATCHED', diff: '$0.00' })));
    showAlert('Reconciliation Complete', 'All bank, gateway, and ERP ledger entries matched.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payment Reconciliation" subtitle="Automated Ledger Matching" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListFooterComponent={
          <Button title="Auto-Reconcile Unmatched Entries" variant="primary" size="lg" onPress={reconcileAll} style={{ marginTop: 12 }} />
        }
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ref}>{item.ref}</Text>
                <Text style={styles.diff}>Variance: {item.diff}</Text>
              </View>
              <Badge label={item.status} variant={item.status === 'MATCHED' ? 'success' : 'warning'} size="sm" />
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
  ref: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  diff: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
