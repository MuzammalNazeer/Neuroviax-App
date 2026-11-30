import React from 'react';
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
import { StatCard } from '../../components/StatCard';
import { useAuth } from '../../context/AuthContext';

export const BusinessOverviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user } = useAuth();

  const departments = [
    { name: 'Sales & Revenue', score: 96, status: 'OPTIMAL', icon: 'trending-up', color: colors.primary },
    { name: 'Inventory & Supply Chain', score: 91, status: 'HEALTHY', icon: 'cube-outline', color: colors.secondaryLight },
    { name: 'Finance & Cash Flow', score: 94, status: 'STRONG', icon: 'wallet-outline', color: '#10b981' },
    { name: 'Customer Operations', score: 89, status: 'ACTIVE', icon: 'people-outline', color: '#f59e0b' },
  ];

  const subViews = [
    { title: 'Branch Overview', route: 'BranchOverview', icon: 'git-branch-outline', color: colors.primary },
    { title: 'KPI Analytics', route: 'KPIAnalytics', icon: 'analytics-outline', color: colors.secondaryLight },
    { title: 'Sales Overview', route: 'SalesOverview', icon: 'bar-chart-outline', color: '#f59e0b' },
    { title: 'Profit & Loss', route: 'ProfitLoss', icon: 'pie-chart-outline', color: '#a78bfa' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Business Overview"
        subtitle={user?.businessName || 'Enterprise Workspace'}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Enterprise Identity Card */}
        <Card style={styles.heroCard} variant="glowing">
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroLabel}>ACTIVE ENTERPRISE</Text>
              <Text style={styles.heroTitle}>{user?.businessName || 'Neuroviax Enterprise'}</Text>
              <Text style={styles.heroSub}>
                Owner: {user?.name || 'Administrator'} • Tier: {user?.plan || 'ENTERPRISE'}
              </Text>
            </View>
            <Badge label="OPERATIONAL" variant="success" size="sm" />
          </View>

          <View style={styles.healthRow}>
            <View style={styles.healthMetric}>
              <Text style={styles.healthVal}>94.6%</Text>
              <Text style={styles.healthLbl}>AI Efficiency</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.healthMetric}>
              <Text style={styles.healthVal}>4</Text>
              <Text style={styles.healthLbl}>Active Branches</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.healthMetric}>
              <Text style={styles.healthVal}>99.9%</Text>
              <Text style={styles.healthLbl}>Sync Uptime</Text>
            </View>
          </View>
        </Card>

        {/* Quick Executive KPIs */}
        <View style={styles.kpiRow}>
          <StatCard
            title="Monthly Revenue"
            value="$128,450"
            change={14.2}
            isPositive
            icon="cash-outline"
            iconColor={colors.primary}
          />
          <StatCard
            title="Net Operating Margin"
            value="28.4%"
            change={3.1}
            isPositive
            icon="pulse-outline"
            iconColor={colors.secondaryLight}
          />
        </View>

        {/* Sub-Overview Navigation */}
        <Text style={styles.sectionTitle}>Executive Views</Text>
        <View style={styles.grid}>
          {subViews.map((item) => (
            <TouchableOpacity
              key={item.route}
              style={styles.gridBtn}
              onPress={() => navigation.navigate(item.route)}
              activeOpacity={0.8}
            >
              <View style={[styles.gridIcon, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon as any} size={22} color={item.color} />
              </View>
              <Text style={styles.gridLabel}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Department Health */}
        <Text style={styles.sectionTitle}>Department Performance</Text>
        {departments.map((dept, i) => (
          <Card key={i} style={styles.deptCard}>
            <View style={styles.deptTop}>
              <View style={styles.deptLeft}>
                <View style={[styles.deptIcon, { backgroundColor: `${dept.color}20` }]}>
                  <Ionicons name={dept.icon as any} size={18} color={dept.color} />
                </View>
                <Text style={styles.deptName}>{dept.name}</Text>
              </View>
              <Badge label={dept.status} variant="success" size="sm" />
            </View>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${dept.score}%`, backgroundColor: dept.color }]} />
            </View>
            <Text style={styles.scoreText}>Operational Score: {dept.score}/100</Text>
          </Card>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  heroCard: { padding: 16, marginBottom: 16 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  heroLabel: { fontSize: 10, fontWeight: '800', color: colors.primary, letterSpacing: 1 },
  heroTitle: { fontSize: 20, fontWeight: '800', color: '#ffffff', marginTop: 4 },
  heroSub: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  healthRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 14 },
  healthMetric: { flex: 1, alignItems: 'center' },
  healthVal: { fontSize: 18, fontWeight: '800', color: colors.primaryLight },
  healthLbl: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  divider: { width: 1, backgroundColor: colors.divider },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  gridBtn: {
    flex: 1,
    minWidth: 140,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  gridIcon: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  gridLabel: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  deptCard: { padding: 14, marginBottom: 10 },
  deptTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  deptLeft: { flexDirection: 'row', alignItems: 'center' },
  deptIcon: { width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  deptName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  barBg: { height: 6, backgroundColor: colors.cardBgElevated, borderRadius: 3, overflow: 'hidden', marginBottom: 6 },
  barFill: { height: '100%', borderRadius: 3 },
  scoreText: { fontSize: 11, color: colors.textSecondary },
});
