import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { StatCard } from '../../components/StatCard';

export const AICommandCenterScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const modules = [
    { label: 'AI Assistants', route: 'AIAssistantsDirectory', icon: 'people-outline', color: colors.primary },
    { label: 'AI Chatboard', route: 'AICopilot', icon: 'chatbubbles-outline', color: colors.secondaryLight },
    { label: 'Chat History', route: 'AIConversationHistory', icon: 'time-outline', color: '#94a3b8' },
    { label: 'Forecasting', route: 'DemandForecasting', icon: 'trending-up-outline', color: '#10b981' },
    { label: 'EOQ Calc', route: 'EOQCalculator', icon: 'calculator-outline', color: '#f59e0b' },
    { label: 'Recommend', route: 'ProductRecommendations', icon: 'sparkles-outline', color: '#38bdf8' },
    { label: 'Bought Together', route: 'FrequentlyBoughtTogether', icon: 'git-merge-outline', color: '#f472b6' },
    { label: 'Fraud Shield', route: 'AnomalyDetection', icon: 'shield-checkmark-outline', color: '#f87171' },
    { label: 'Cash Predict', route: 'CashFlowPrediction', icon: 'cash-outline', color: '#34d399' },
    { label: 'Segmentation', route: 'AISegmentation', icon: 'pie-chart-outline', color: '#a78bfa' },
    { label: 'Approvals', route: 'AIRecommendationsApproval', icon: 'checkmark-done-outline', color: colors.primaryLight },
    { label: 'Action Log', route: 'AIActionHistory', icon: 'list-outline', color: '#fbbf24' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="AI Command Center" subtitle="Autonomous Neural ERP Orchestration" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="Active AI Models" value="6" change={0} isPositive icon="hardware-chip-outline" iconColor={colors.primary} />
          <StatCard title="Avg Confidence" value="94.6%" change={2.1} isPositive icon="sparkles-outline" iconColor={colors.secondaryLight} />
        </View>
        <Text style={styles.secTitle}>AI & ML Modules</Text>
        <View style={styles.grid}>
          {modules.map((m) => (
            <TouchableOpacity key={m.route} style={styles.cardBtn} onPress={() => navigation.navigate(m.route)}>
              <View style={[styles.iconBox, { backgroundColor: `${m.color}20` }]}>
                <Ionicons name={m.icon as any} size={22} color={m.color} />
              </View>
              <Text style={styles.lbl}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center', paddingBottom: 32 },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cardBtn: { width: '31%', minWidth: 105, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 12, alignItems: 'center' },
  iconBox: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  lbl: { fontSize: 11, fontWeight: '700', color: '#ffffff', textAlign: 'center' },
});
