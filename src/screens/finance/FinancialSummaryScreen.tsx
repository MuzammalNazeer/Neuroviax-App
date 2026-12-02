import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const FinancialSummaryScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Financial Summary" subtitle="Executive Balance & Treasury Snapshot" showBack onBack={() => navigation.goBack()} />
    <ScrollView contentContainerStyle={styles.content}>
      <Card style={styles.hero} variant="glowing">
        <View style={styles.topRow}>
          <View>
            <Text style={styles.lbl}>TOTAL LIQUID ASSETS</Text>
            <Text style={styles.val}>$249,350.00</Text>
          </View>
          <Badge label="HEALTHY" variant="success" size="sm" />
        </View>
        <View style={styles.grid}>
          <View style={styles.box}><Text style={styles.bLbl}>Receivables</Text><Text style={styles.bVal}>$84,100</Text></View>
          <View style={styles.box}><Text style={styles.bLbl}>Payables</Text><Text style={[styles.bVal, { color: '#f87171' }]}>$38,900</Text></View>
          <View style={styles.box}><Text style={styles.bLbl}>Net Margin</Text><Text style={[styles.bVal, { color: colors.primaryLight }]}>28.4%</Text></View>
        </View>
      </Card>

      <Button title="Open Profit & Loss Statement" variant="primary" size="lg" onPress={() => navigation.navigate('ProfitLoss')} style={{ marginBottom: 10 }} />
      <Button title="View Bank Accounts" variant="secondary" size="md" onPress={() => navigation.navigate('BankAccounts')} />
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  hero: { padding: 18, marginBottom: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  lbl: { fontSize: 11, fontWeight: '800', color: colors.textSecondary, letterSpacing: 1 },
  val: { fontSize: 28, fontWeight: '900', color: colors.primaryLight, marginTop: 4 },
  grid: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  box: { flex: 1, alignItems: 'center' },
  bLbl: { fontSize: 11, color: colors.textMuted },
  bVal: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginTop: 2 },
});
