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

export const SalesOverviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [range, setRange] = useState<'Today' | 'Week' | 'Month' | 'Quarter'>('Month');

  const channels = [
    { name: 'Direct Enterprise POS', amount: '$54,200', share: 42, color: colors.primary },
    { name: 'Online Storefront (Shopify)', amount: '$38,900', share: 30, color: colors.secondaryLight },
    { name: 'B2B Wholesale Invoices', amount: '$24,150', share: 19, color: '#f59e0b' },
    { name: 'Mobile App Orders', amount: '$11,200', share: 9, color: '#a78bfa' },
  ];

  const topCategories = [
    { category: 'AI Edge Gateways', units: 412, revenue: '$49,440', growth: '+18%' },
    { category: 'Smart Vision Sensors', units: 285, revenue: '$34,200', growth: '+12%' },
    { category: 'Industrial Telemetry Kits', units: 194, revenue: '$27,160', growth: '+9%' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Sales Overview"
        subtitle="Multi-Channel Revenue Telemetry"
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Timeframe */}
        <View style={styles.rangeRow}>
          {(['Today', 'Week', 'Month', 'Quarter'] as const).map((r) => (
            <TouchableOpacity
              key={r}
              style={[styles.rangeBtn, range === r && styles.rangeBtnActive]}
              onPress={() => setRange(r)}
            >
              <Text style={[styles.rangeText, range === r && styles.rangeTextActive]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.kpiRow}>
          <StatCard
            title="Gross Sales"
            value="$128,450"
            change={14.8}
            isPositive
            icon="cash-outline"
            iconColor={colors.primary}
          />
          <StatCard
            title="Total Orders"
            value="375"
            change={9.2}
            isPositive
            icon="bag-check-outline"
            iconColor={colors.secondaryLight}
          />
        </View>

        {/* Sales by Channel */}
        <Text style={styles.sectionTitle}>Revenue by Sales Channel ({range})</Text>
        <Card style={styles.channelCard}>
          {channels.map((ch, i) => (
            <View key={i} style={[styles.channelItem, i < channels.length - 1 && styles.divider]}>
              <View style={styles.channelTop}>
                <Text style={styles.channelName}>{ch.name}</Text>
                <Text style={styles.channelAmt}>{ch.amount} ({ch.share}%)</Text>
              </View>
              <View style={styles.barBg}>
                <View style={[styles.barFill, { width: `${ch.share}%`, backgroundColor: ch.color }]} />
              </View>
            </View>
          ))}
        </Card>

        {/* Top Categories */}
        <Text style={styles.sectionTitle}>Top Performing Categories</Text>
        {topCategories.map((cat, idx) => (
          <Card key={idx} style={styles.catCard}>
            <View style={styles.catRow}>
              <View>
                <Text style={styles.catName}>{cat.category}</Text>
                <Text style={styles.catSub}>{cat.units} Units Sold</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.catRev}>{cat.revenue}</Text>
                <Badge label={cat.growth} variant="success" size="sm" />
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  rangeRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  rangeBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
  },
  rangeBtnActive: { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: colors.primary },
  rangeText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  rangeTextActive: { color: colors.primaryLight },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 10 },
  channelCard: { padding: 14, marginBottom: 18 },
  channelItem: { paddingVertical: 10 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  channelTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  channelName: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  channelAmt: { fontSize: 12, fontWeight: '700', color: colors.primaryLight },
  barBg: { height: 6, backgroundColor: colors.cardBgElevated, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
  catCard: { padding: 14, marginBottom: 10 },
  catRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  catName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  catSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  catRev: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginBottom: 4 },
});
