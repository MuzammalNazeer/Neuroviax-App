import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { StatCard } from '../../components/StatCard';

export const PaymentsDashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const modules = [
    { label: 'Transactions', route: 'PaymentTransactions', icon: 'swap-horizontal-outline', color: colors.primary },
    { label: 'Methods', route: 'PaymentMethods', icon: 'card-outline', color: colors.secondaryLight },
    { label: 'Cash Mgmt', route: 'CashManagement', icon: 'cash-outline', color: '#10b981' },
    { label: 'Bank Accounts', route: 'BankAccounts', icon: 'business-outline', color: '#38bdf8' },
    { label: 'Bank Ledger', route: 'BankTransactions', icon: 'list-outline', color: '#f59e0b' },
    { label: 'Reconcile', route: 'PaymentReconciliation', icon: 'checkmark-done-outline', color: '#a78bfa' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payments Dashboard" subtitle="Gateways, Settlement & Cash Flow" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="Settled Volume" value="$128,450" change={14.2} isPositive icon="cash-outline" iconColor={colors.primary} />
          <StatCard title="Pending Payouts" value="$6,420" change={-4.0} isPositive icon="time-outline" iconColor="#f59e0b" />
        </View>

        <Text style={styles.secTitle}>Payment Modules</Text>
        <View style={styles.grid}>
          {modules.map((m) => (
            <TouchableOpacity key={m.route} style={styles.cardBtn} onPress={() => navigation.navigate(m.route)}>
              <View style={[styles.iconBox, { backgroundColor: `${m.color}20` }]}>
                <Ionicons name={m.icon as any} size={22} color={m.color} />
              </View>
              <Text style={styles.lbl}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cardBtn: { width: '31%', minWidth: 105, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 14, alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  lbl: { fontSize: 12, fontWeight: '700', color: '#ffffff', textAlign: 'center' },
});
