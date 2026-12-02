import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { StatCard } from '../../components/StatCard';
import { MOCK_EXPENSES } from '../../services/mockData';

export const ExpenseDashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const total = MOCK_EXPENSES.reduce((s, e) => s + e.amount, 0);
  const tools = [
    { label: 'Add Expense', route: 'AddExpense', icon: 'add-circle-outline', color: colors.primary },
    { label: 'Categories', route: 'ExpenseCategories', icon: 'folder-outline', color: '#f59e0b' },
    { label: 'History', route: 'ExpenseHistory', icon: 'time-outline', color: colors.secondaryLight },
    { label: 'Cash Flow', route: 'CashFlowOverview', icon: 'pulse-outline', color: '#10b981' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Expense Dashboard"
        subtitle="Operating Outflow & Budget Control"
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'add-circle-outline', onPress: () => navigation.navigate('AddExpense') }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="Monthly Expenses" value={`$${total.toLocaleString()}`} change={-3.2} isPositive icon="trending-down-outline" iconColor={colors.warning} />
          <StatCard title="Logged Entries" value={MOCK_EXPENSES.length} change={0} isPositive icon="receipt-outline" iconColor={colors.secondaryLight} />
        </View>

        <Text style={styles.secTitle}>Expense Operations</Text>
        <View style={styles.grid}>
          {tools.map((t) => (
            <TouchableOpacity key={t.route} style={styles.cardBtn} onPress={() => navigation.navigate(t.route)}>
              <View style={[styles.iconBox, { backgroundColor: `${t.color}20` }]}>
                <Ionicons name={t.icon as any} size={22} color={t.color} />
              </View>
              <Text style={styles.lbl}>{t.label}</Text>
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
  cardBtn: { width: '48%', minWidth: 130, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 14, alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  lbl: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
});
