import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { StatCard } from '../../components/StatCard';

export const SalesDashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const modules = [
    { label: 'POS Terminal', route: 'POSDashboard', icon: 'calculator-outline', color: colors.primary },
    { label: 'Sales Orders', route: 'Orders', icon: 'cart-outline', color: colors.secondaryLight },
    { label: 'Order Tracking', route: 'OrderStatusTracking', icon: 'locate-outline', color: '#38bdf8' },
    { label: 'Returns & Refunds', route: 'ReturnRefund', icon: 'return-down-back-outline', color: '#f59e0b' },
    { label: 'Cancel Order', route: 'CancelOrder', icon: 'close-circle-outline', color: '#f87171' },
    { label: 'Sales History', route: 'SalesHistory', icon: 'time-outline', color: '#a78bfa' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Sales Dashboard" subtitle="POS & Order Operations Hub" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="Monthly Sales" value="$128,450" change={14.8} isPositive icon="cash-outline" iconColor={colors.primary} />
          <StatCard title="Completed Orders" value="375" change={9.2} isPositive icon="checkmark-done-outline" iconColor={colors.secondaryLight} />
        </View>

        <Text style={styles.secTitle}>Sales & POS Modules</Text>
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
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cardBtn: { width: '31%', minWidth: 105, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 14, alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  lbl: { fontSize: 12, fontWeight: '700', color: '#ffffff', textAlign: 'center' },
});
