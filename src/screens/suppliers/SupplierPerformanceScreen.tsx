import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const METRICS = [
  { label: 'On-Time Delivery Rate', score: 98, status: 'EXCELLENT' },
  { label: 'Quality Defect-Free Rate', score: 99, status: 'OPTIMAL' },
  { label: 'Invoice Accuracy', score: 96, status: 'PASSED' },
  { label: 'Lead Time Consistency', score: 94, status: 'STRONG' },
];

export const SupplierPerformanceScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Supplier Performance" subtitle="Vendor Scorecard & Quality KPIs" showBack onBack={() => navigation.goBack()} />
    <ScrollView contentContainerStyle={styles.content}>
      {METRICS.map((m, i) => (
        <Card key={i} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.name}>{m.label}</Text>
            <Badge label={`${m.score}% • ${m.status}`} variant="success" size="sm" />
          </View>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${m.score}%` }]} />
          </View>
        </Card>
      ))}
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  name: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  barBg: { height: 6, backgroundColor: colors.cardBgElevated, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
});
