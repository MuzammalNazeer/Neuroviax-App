import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const CashManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const registers = [
    { name: 'Register #01 — Main Branch HQ', opening: '$1,000', sales: '+$2,450', closing: '$3,450', status: 'OPEN' },
    { name: 'Petty Cash Vault', opening: '$2,500', sales: '-$320', closing: '$2,180', status: 'BALANCED' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Cash Management" subtitle="Registers, Petty Cash & Drawers" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.hero} variant="glowing">
          <Text style={styles.lbl}>TOTAL CASH ON HAND</Text>
          <Text style={styles.val}>$5,630.00</Text>
        </Card>

        {registers.map((r, i) => (
          <Card key={i} style={styles.card}>
            <View style={styles.topRow}>
              <Text style={styles.rName}>{r.name}</Text>
              <Badge label={r.status} variant="success" size="sm" />
            </View>
            <View style={styles.row}><Text style={styles.sub}>Opening: {r.opening}</Text><Text style={styles.sub}>Net Flow: {r.sales}</Text><Text style={styles.bal}>Balance: {r.closing}</Text></View>
          </Card>
        ))}

        <Button title="Close & Reconcile Cash Drawer" variant="primary" size="lg" onPress={() => showAlert('Drawer Closed', 'End-of-day cash shift reconciled.')} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  hero: { padding: 18, marginBottom: 16, alignItems: 'center' },
  lbl: { fontSize: 11, fontWeight: '800', color: colors.textSecondary, letterSpacing: 1 },
  val: { fontSize: 28, fontWeight: '900', color: colors.primaryLight, marginTop: 4 },
  card: { padding: 14, marginBottom: 10 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  rName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  sub: { fontSize: 12, color: colors.textSecondary },
  bal: { fontSize: 12, fontWeight: '800', color: colors.primaryLight },
});
