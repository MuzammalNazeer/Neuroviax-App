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

interface BranchItem {
  id: string;
  name: string;
  type: 'Retail' | 'Warehouse' | 'Online';
  location: string;
  manager: string;
  revenue: string;
  staffCount: number;
  stockHealth: number;
  status: 'ACTIVE' | 'OPTIMAL';
}

const BRANCHES: BranchItem[] = [
  {
    id: 'br_1',
    name: 'Main Branch — HQ',
    type: 'Retail',
    location: 'Lahore Business District',
    manager: 'Muzammal Nazeer',
    revenue: '$64,200',
    staffCount: 18,
    stockHealth: 96,
    status: 'OPTIMAL',
  },
  {
    id: 'br_2',
    name: 'Central Fulfillment Hub',
    type: 'Warehouse',
    location: 'Port Industrial Zone',
    manager: 'Bilal Ahmed',
    revenue: '$38,400',
    staffCount: 24,
    stockHealth: 88,
    status: 'ACTIVE',
  },
  {
    id: 'br_3',
    name: 'Direct E-Commerce Node',
    type: 'Online',
    location: 'Cloud / Shopify & App',
    manager: 'AI Autonomous Bot',
    revenue: '$25,850',
    staffCount: 6,
    stockHealth: 94,
    status: 'OPTIMAL',
  },
];

export const BranchOverviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [filter, setFilter] = useState<'All' | 'Retail' | 'Warehouse' | 'Online'>('All');

  const filtered = BRANCHES.filter((b) => filter === 'All' || b.type === filter);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Branch Overview"
        subtitle="Multi-Location Operations & Nodes"
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Filter Pills */}
        <View style={styles.filterRow}>
          {(['All', 'Retail', 'Warehouse', 'Online'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.filterPill, filter === tab && styles.filterPillActive]}
              onPress={() => setFilter(tab)}
            >
              <Text style={[styles.filterText, filter === tab && styles.filterTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Summary Strip */}
        <Card style={styles.summaryCard} variant="glowing">
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryVal}>{BRANCHES.length}</Text>
              <Text style={styles.summaryLbl}>Total Branches</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryVal, { color: colors.primaryLight }]}>$128.4k</Text>
              <Text style={styles.summaryLbl}>Combined Revenue</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryVal}>48</Text>
              <Text style={styles.summaryLbl}>Active Staff</Text>
            </View>
          </View>
        </Card>

        {/* Branch Cards */}
        {filtered.map((branch) => (
          <Card key={branch.id} style={styles.branchCard}>
            <View style={styles.cardTop}>
              <View style={styles.iconBox}>
                <Ionicons
                  name={
                    branch.type === 'Warehouse'
                      ? 'cube-outline'
                      : branch.type === 'Online'
                      ? 'globe-outline'
                      : 'storefront-outline'
                  }
                  size={20}
                  color={colors.primary}
                />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.branchName}>{branch.name}</Text>
                <Text style={styles.branchLoc}>{branch.location} • {branch.type}</Text>
              </View>
              <Badge label={branch.status} variant="success" size="sm" />
            </View>

            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLbl}>Revenue (30d)</Text>
                <Text style={styles.metricVal}>{branch.revenue}</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLbl}>Staff</Text>
                <Text style={styles.metricVal}>{branch.staffCount} Members</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLbl}>Stock Health</Text>
                <Text style={[styles.metricVal, { color: colors.primaryLight }]}>
                  {branch.stockHealth}%
                </Text>
              </View>
            </View>

            <Text style={styles.managerText}>Manager: {branch.manager}</Text>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14, flexWrap: 'wrap' },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  filterPillActive: { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: colors.primary },
  filterText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  filterTextActive: { color: colors.primaryLight },
  summaryCard: { padding: 16, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
  summaryItem: { alignItems: 'center' },
  summaryVal: { fontSize: 20, fontWeight: '800', color: '#ffffff' },
  summaryLbl: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  branchCard: { padding: 14, marginBottom: 12 },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  branchName: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  branchLoc: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  metricsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.divider,
    paddingVertical: 10,
    marginBottom: 8,
  },
  metricBox: { flex: 1 },
  metricLbl: { fontSize: 10, color: colors.textMuted, textTransform: 'uppercase' },
  metricVal: { fontSize: 13, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  managerText: { fontSize: 11, color: colors.textSecondary },
});
