import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';

export const CashFlowPredictionScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Cash Flow Prediction" subtitle="Time-Series Liquidity Model" showBack onBack={() => navigation.goBack()} />
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.kpiRow}>
        <StatCard title="Predicted 30d Net" value="+$45,200" change={11.8} isPositive icon="cash-outline" iconColor={colors.primary} />
        <StatCard title="Confidence" value="93.4%" change={1.2} isPositive icon="analytics-outline" iconColor={colors.secondaryLight} />
      </View>
      {[
        { label: 'Next 30 Days', inflow: '$84,100', outflow: '$38,900', net: '+$45,200' },
        { label: 'Next 60 Days', inflow: '$172,400', outflow: '$79,200', net: '+$93,200' },
        { label: 'Next 90 Days', inflow: '$264,000', outflow: '$118,500', net: '+$145,500' },
      ].map((p, i) => (
        <Card key={i} style={styles.card}>
          <Text style={styles.period}>{p.label}</Text>
          <View style={styles.row}>
            <Text style={styles.in}>In: {p.inflow}</Text>
            <Text style={styles.out}>Out: {p.outflow}</Text>
            <Text style={styles.net}>Net: {p.net}</Text>
          </View>
        </Card>
      ))}
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  card: { padding: 14, marginBottom: 10 },
  period: { fontSize: 14, fontWeight: '700', color: '#ffffff', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  in: { fontSize: 12, fontWeight: '700', color: colors.primaryLight },
  out: { fontSize: 12, fontWeight: '700', color: '#f87171' },
  net: { fontSize: 13, fontWeight: '800', color: '#ffffff' },
});
