import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

export const ProfitLossScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [period, setPeriod] = useState<'Monthly' | 'Quarterly' | 'YTD'>('Monthly');

  const ledger = [
    { label: 'Gross Sales Revenue', amount: '+$128,450', type: 'income' },
    { label: 'Cost of Goods Sold (COGS)', amount: '-$52,180', type: 'expense' },
    { label: 'Gross Profit', amount: '$76,270', type: 'subtotal' },
    { label: 'Payroll & Operations', amount: '-$22,400', type: 'expense' },
    { label: 'Logistics & Warehousing', amount: '-$9,850', type: 'expense' },
    { label: 'Cloud & AI Infrastructure', amount: '-$4,120', type: 'expense' },
    { label: 'Marketing & Acquisition', amount: '-$3,450', type: 'expense' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Profit & Loss Overview"
        subtitle="Audited Financial P&L Statement"
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Period Tabs */}
        <View style={styles.tabRow}>
          {(['Monthly', 'Quarterly', 'YTD'] as const).map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.tabBtn, period === p && styles.tabBtnActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.tabText, period === p && styles.tabTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Net Profit Hero Card */}
        <Card style={styles.heroCard} variant="glowing">
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>NET PROFIT ({period.toUpperCase()})</Text>
              <Text style={styles.heroAmount}>+$36,450</Text>
            </View>
            <Badge label="28.4% MARGIN" variant="success" size="sm" />
          </View>

          <View style={styles.splitRow}>
            <View style={styles.splitBox}>
              <Text style={styles.splitLbl}>Total Income</Text>
              <Text style={[styles.splitVal, { color: colors.primaryLight }]}>$128,450</Text>
            </View>
            <View style={styles.splitDivider} />
            <View style={styles.splitBox}>
              <Text style={styles.splitLbl}>Total Outflow</Text>
              <Text style={[styles.splitVal, { color: colors.danger }]}>$92,000</Text>
            </View>
          </View>
        </Card>

        {/* P&L Ledger */}
        <Text style={styles.sectionTitle}>P&L Statement Breakdown</Text>
        <Card style={styles.ledgerCard}>
          {ledger.map((row, idx) => (
            <View
              key={idx}
              style={[
                styles.ledgerRow,
                idx < ledger.length - 1 && styles.rowBorder,
                row.type === 'subtotal' && styles.subtotalRow,
              ]}
            >
              <Text
                style={[
                  styles.ledgerLabel,
                  row.type === 'subtotal' && { color: '#ffffff', fontWeight: '800' },
                ]}
              >
                {row.label}
              </Text>
              <Text
                style={[
                  styles.ledgerAmt,
                  row.type === 'income' && { color: colors.primaryLight },
                  row.type === 'expense' && { color: '#f87171' },
                  row.type === 'subtotal' && { color: '#ffffff', fontWeight: '800' },
                ]}
              >
                {row.amount}
              </Text>
            </View>
          ))}
        </Card>

        {/* AI Margin Insight */}
        <Card style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Ionicons name="sparkles" size={18} color={colors.primary} />
            <Text style={styles.insightTitle}>AI Profitability Insight</Text>
          </View>
          <Text style={styles.insightBody}>
            Automated supplier consolidation reduced COGS by 6.2% this {period.toLowerCase()}, projecting a 31% net margin next cycle.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  tabRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  tabBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
  },
  tabBtnActive: { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: colors.primary },
  tabText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  tabTextActive: { color: colors.primaryLight },
  heroCard: { padding: 16, marginBottom: 18 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  heroLabel: { fontSize: 10, fontWeight: '800', color: colors.textSecondary, letterSpacing: 1 },
  heroAmount: { fontSize: 28, fontWeight: '900', color: colors.primaryLight, marginTop: 4 },
  splitRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  splitBox: { flex: 1, alignItems: 'center' },
  splitLbl: { fontSize: 11, color: colors.textSecondary },
  splitVal: { fontSize: 16, fontWeight: '800', marginTop: 2 },
  splitDivider: { width: 1, backgroundColor: colors.divider },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 10 },
  ledgerCard: { padding: 14, marginBottom: 16 },
  ledgerRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 11 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  subtotalRow: { backgroundColor: 'rgba(16, 185, 129, 0.08)', paddingHorizontal: 8, borderRadius: 8 },
  ledgerLabel: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  ledgerAmt: { fontSize: 13, fontWeight: '700' },
  insightCard: { padding: 14, borderColor: 'rgba(16, 185, 129, 0.3)' },
  insightHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 6 },
  insightTitle: { fontSize: 13, fontWeight: '800', color: colors.primaryLight },
  insightBody: { fontSize: 12, color: colors.textSecondary, lineHeight: 18 },
});
