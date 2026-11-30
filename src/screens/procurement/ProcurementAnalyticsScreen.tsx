import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';
import { Badge } from '../../components/Badge';

export const ProcurementAnalyticsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const vendorMetrics = [
    { name: 'Apex Semiconductor Supply', onTime: 99, spend: '$42,500' },
    { name: 'Global Vision Optics Ltd', onTime: 94, spend: '$28,550' },
    { name: 'Titan Industrial Logistics', onTime: 91, spend: '$21,100' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Procurement Analytics" subtitle="Spend Efficiency & Vendor SLA" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="90-Day Spend" value="$92,150" change={-5.4} isPositive icon="cash-outline" iconColor={colors.primary} />
          <StatCard title="Avg Lead Time" value="6.2d" change={-12.0} isPositive icon="time-outline" iconColor={colors.secondaryLight} />
        </View>

        <Text style={styles.secTitle}>Vendor On-Time Delivery SLA</Text>
        {vendorMetrics.map((v, idx) => (
          <Card key={idx} style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{v.name}</Text>
                <Text style={styles.sub}>Total Spend: {v.spend}</Text>
              </View>
              <Badge label={`${v.onTime}% ON-TIME`} variant="success" size="sm" />
            </View>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${v.onTime}%` }]} />
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  name: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  barBg: { height: 6, backgroundColor: colors.cardBgElevated, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
});
