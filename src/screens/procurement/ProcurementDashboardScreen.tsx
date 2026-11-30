import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { StatCard } from '../../components/StatCard';

export const ProcurementDashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const tools = [
    { label: 'Purchase Orders', route: 'PurchaseOrders', icon: 'document-text-outline', color: colors.primary },
    { label: 'Create PO', route: 'CreatePurchaseOrder', icon: 'add-circle-outline', color: colors.secondaryLight },
    { label: 'Suppliers', route: 'SupplierSelection', icon: 'business-outline', color: '#f59e0b' },
    { label: 'Goods Receiving', route: 'GoodsReceiving', icon: 'cube-outline', color: '#10b981' },
    { label: 'Invoices', route: 'PurchaseInvoice', icon: 'receipt-outline', color: '#38bdf8' },
    { label: 'History', route: 'PurchaseHistory', icon: 'time-outline', color: '#a78bfa' },
    { label: 'Analytics', route: 'ProcurementAnalytics', icon: 'analytics-outline', color: '#f472b6' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Procurement Dashboard"
        subtitle="Supply Chain & Vendor Sourcing Hub"
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'add-circle-outline', onPress: () => navigation.navigate('CreatePurchaseOrder') }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="Open PO Value" value="$42,600" change={-6.4} isPositive icon="cart-outline" iconColor={colors.primary} />
          <StatCard title="Pending Receipts" value="7" change={2.0} isPositive={false} icon="cube-outline" iconColor="#f59e0b" />
        </View>

        <Text style={styles.secTitle}>Procurement Modules</Text>
        <View style={styles.grid}>
          {tools.map((t) => (
            <TouchableOpacity key={t.route} style={styles.toolCard} onPress={() => navigation.navigate(t.route)}>
              <View style={[styles.iconBox, { backgroundColor: `${t.color}20` }]}>
                <Ionicons name={t.icon as any} size={22} color={t.color} />
              </View>
              <Text style={styles.lbl}>{t.label}</Text>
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
  toolCard: { width: '31%', minWidth: 105, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 14, alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  lbl: { fontSize: 12, fontWeight: '700', color: '#ffffff', textAlign: 'center' },
});
