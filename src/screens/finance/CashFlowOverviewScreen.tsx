import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';

export const CashFlowOverviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const forecast = [
    { month: 'December 2026', inflow: '$142,000', outflow: '$94,500', net: '+$47,500' },
    { month: 'January 2027', inflow: '$156,400', outflow: '$98,200', net: '+$58,200' },
    { month: 'February 2027', inflow: '$164,800', outflow: '$101,000', net: '+$63,800' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Cash Flow Overview" subtitle="30/60/90-Day Liquidity Projection" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="Net 30d Cash Flow" value="+$45,200" change={12.4} isPositive icon="trending-up-outline" iconColor={colors.primary} />
          <StatCard title="Cash Runway" value="9.4 Mo" change={1.2} isPositive icon="shield-checkmark-outline" iconColor={colors.secondaryLight} />
        </View>

        <Text style={styles.secTitle}>AI Liquidity Forecast</Text>
        {forecast.map((f, i) => (
          <Card key={i} style={styles.card}>
            <Text style={styles.month}>{f.month}</Text>
            <View style={styles.row}>
              <Text style={styles.inflow}>In: {f.inflow}</Text>
              <Text style={styles.outflow}>Out: {f.outflow}</Text>
              <Text style={styles.net}>Net: {f.net}</Text>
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
  month: { fontSize: 14, fontWeight: '700', color: '#ffffff', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  inflow: { fontSize: 12, fontWeight: '700', color: colors.primaryLight },
  outflow: { fontSize: 12, fontWeight: '700', color: '#f87171' },
  net: { fontSize: 13, fontWeight: '800', color: '#ffffff' },
});
