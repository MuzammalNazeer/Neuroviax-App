import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { StatCard } from '../../components/StatCard';
import { Button } from '../../components/Button';

interface ReportMetricRow {
  label: string;
  value: string;
  badge?: string;
}

interface ReportTemplateViewProps {
  navigation: any;
  title: string;
  subtitle: string;
  kpi1Title: string;
  kpi1Value: string;
  kpi2Title: string;
  kpi2Value: string;
  rows: ReportMetricRow[];
}

export const ReportTemplateView: React.FC<ReportTemplateViewProps> = ({
  navigation,
  title,
  subtitle,
  kpi1Title,
  kpi1Value,
  kpi2Title,
  kpi2Value,
  rows,
}) => {
  const [period, setPeriod] = useState<'30D' | '90D' | 'YTD'>('30D');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title={title}
        subtitle={subtitle}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'download-outline', onPress: () => navigation.navigate('ExportReports', { reportName: title }) }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.periodRow}>
          {(['30D', '90D', 'YTD'] as const).map((p) => (
            <TouchableOpacity key={p} style={[styles.pBtn, period === p && styles.pBtnActive]} onPress={() => setPeriod(p)}>
              <Text style={[styles.pText, period === p && styles.pTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.kpiRow}>
          <StatCard title={kpi1Title} value={kpi1Value} change={12.4} isPositive icon="analytics-outline" iconColor={colors.primary} />
          <StatCard title={kpi2Title} value={kpi2Value} change={4.8} isPositive icon="trending-up-outline" iconColor={colors.secondaryLight} />
        </View>

        <Text style={styles.secTitle}>Audited Breakdown ({period})</Text>
        <Card style={styles.card}>
          {rows.map((r, i) => (
            <View key={i} style={[styles.row, i < rows.length - 1 && styles.divider]}>
              <Text style={styles.lbl}>{r.label}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={styles.val}>{r.value}</Text>
                {r.badge ? <Badge label={r.badge} variant="success" size="sm" /> : null}
              </View>
            </View>
          ))}
        </Card>

        <Button
          title={`Export ${title} (PDF / CSV)`}
          variant="primary"
          size="lg"
          icon="download-outline"
          onPress={() => navigation.navigate('ExportReports', { reportName: title })}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  periodRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  pBtn: { flex: 1, paddingVertical: 8, borderRadius: 10, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center' },
  pBtnActive: { backgroundColor: 'rgba(16,185,129,0.15)', borderColor: colors.primary },
  pText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  pTextActive: { color: colors.primaryLight },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  card: { padding: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 11 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  lbl: { fontSize: 13, color: '#ffffff', fontWeight: '600' },
  val: { fontSize: 13, color: colors.primaryLight, fontWeight: '800' },
});
