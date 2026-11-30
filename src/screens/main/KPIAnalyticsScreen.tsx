import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';
import { Badge } from '../../components/Badge';

export const KPIAnalyticsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [period, setPeriod] = useState<'7D' | '30D' | '90D' | 'YTD'>('30D');

  const kpiTargets = [
    { name: 'Order Fulfillment SLA', current: 97.4, target: 95, unit: '%', color: colors.primary },
    { name: 'Customer Retention Rate', current: 88.2, target: 85, unit: '%', color: colors.secondaryLight },
    { name: 'Inventory Turnover Ratio', current: 82, target: 80, unit: '%', color: '#f59e0b' },
    { name: 'AI Automation Adoption', current: 94.6, target: 90, unit: '%', color: '#a78bfa' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="KPI Analytics"
        subtitle="Executive Performance Telemetry"
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Period Switcher */}
        <View style={styles.periodRow}>
          {(['7D', '30D', '90D', 'YTD'] as const).map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.periodBtn, period === p && styles.periodBtnActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* KPI Cards */}
        <View style={styles.kpiRow}>
          <StatCard
            title="Revenue Growth"
            value="+14.8%"
            change={4.2}
            isPositive
            icon="trending-up-outline"
            iconColor={colors.primary}
          />
          <StatCard
            title="Fulfillment Speed"
            value="1.4d"
            change={-18.0}
            isPositive
            icon="flash-outline"
            iconColor={colors.secondaryLight}
          />
        </View>

        <View style={styles.kpiRow}>
          <StatCard
            title="Avg Order Value"
            value="$342.50"
            change={6.5}
            isPositive
            icon="cart-outline"
            iconColor="#f59e0b"
          />
          <StatCard
            title="AI Cost Savings"
            value="$18,400"
            change={22.1}
            isPositive
            icon="hardware-chip-outline"
            iconColor="#a78bfa"
          />
        </View>

        {/* Target vs Actual */}
        <Text style={styles.sectionTitle}>Target vs Actual ({period})</Text>
        {kpiTargets.map((item, idx) => (
          <Card key={idx} style={styles.targetCard}>
            <View style={styles.targetTop}>
              <Text style={styles.targetName}>{item.name}</Text>
              <Badge
                label={`${item.current}${item.unit} / ${item.target}${item.unit}`}
                variant="success"
                size="sm"
              />
            </View>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${item.current}%`, backgroundColor: item.color }]} />
            </View>
            <Text style={styles.targetNote}>Exceeding benchmark target by +{(item.current - item.target).toFixed(1)}%</Text>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  periodRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  periodBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
  },
  periodBtnActive: { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: colors.primary },
  periodText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  periodTextActive: { color: colors.primaryLight },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginTop: 8, marginBottom: 10 },
  targetCard: { padding: 14, marginBottom: 10 },
  targetTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  targetName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  barBg: { height: 7, backgroundColor: colors.cardBgElevated, borderRadius: 4, overflow: 'hidden', marginBottom: 6 },
  barFill: { height: '100%', borderRadius: 4 },
  targetNote: { fontSize: 11, color: colors.primaryLight },
});
