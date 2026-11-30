import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { MOCK_PRODUCTS, ProductItem } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const InventoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [items] = useState<ProductItem[]>(MOCK_PRODUCTS);

  const inventoryTools = [
    { label: 'Overview', route: 'StockOverview', icon: 'layers-outline', color: colors.primary },
    { label: 'Movements', route: 'StockMovements', icon: 'swap-vertical-outline', color: colors.secondaryLight },
    { label: 'Add Stock', route: 'AddStock', icon: 'add-circle-outline', color: '#10b981' },
    { label: 'Remove Stock', route: 'RemoveStock', icon: 'remove-circle-outline', color: '#f87171' },
    { label: 'Transfer', route: 'StockTransfer', icon: 'swap-horizontal-outline', color: '#38bdf8' },
    { label: 'Adjustments', route: 'StockAdjustment', icon: 'options-outline', color: '#f59e0b' },
    { label: 'Branch Stock', route: 'BranchStockManagement', icon: 'git-branch-outline', color: '#a78bfa' },
    { label: 'Low Alerts', route: 'LowStockAlerts', icon: 'alert-circle-outline', color: colors.warning },
    { label: 'Out of Stock', route: 'OutOfStockProducts', icon: 'close-circle-outline', color: colors.danger },
    { label: 'Replenish', route: 'StockReplenishment', icon: 'refresh-circle-outline', color: colors.primaryLight },
    { label: 'Batches', route: 'BatchTracking', icon: 'barcode-outline', color: '#fbbf24' },
    { label: 'Audit', route: 'InventoryAudit', icon: 'clipboard-outline', color: '#34d399' },
    { label: 'Phys. Count', route: 'PhysicalStockCount', icon: 'checkbox-outline', color: '#60a5fa' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Inventory Dashboard"
        subtitle="Real-time Multi-Facility Tracking"
        showBack
        onBack={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('DashboardTab'))}
        rightAction={{
          icon: 'refresh-outline',
          onPress: () => showAlert('Inventory Synced', 'All warehouse nodes updated.'),
        }}
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Stock Health Banner */}
            <Card style={styles.healthCard} variant="glowing">
              <View style={styles.healthRow}>
                <View style={styles.healthIcon}>
                  <Ionicons name="cube" size={24} color={colors.primary} />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.healthTitle}>Inventory Health: 92%</Text>
                  <Text style={styles.healthSub}>2 items below safety threshold • Auto-PO armed</Text>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('LowStockAlerts')}>
                  <Badge label="ALERTS" variant="warning" size="sm" />
                </TouchableOpacity>
              </View>
            </Card>

            {/* Inventory Management Hub */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Inventory Operations</Text>
              <TouchableOpacity onPress={() => navigation.navigate('StockOverview')}>
                <Text style={styles.sectionLink}>Stock Overview</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 18 }}>
              {inventoryTools.map((tool) => (
                <TouchableOpacity
                  key={tool.route}
                  style={styles.toolBtn}
                  onPress={() => navigation.navigate(tool.route)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.toolIcon, { backgroundColor: `${tool.color}20` }]}>
                    <Ionicons name={tool.icon as any} size={20} color={tool.color} />
                  </View>
                  <Text style={styles.toolLabel}>{tool.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={[styles.sectionTitle, { marginBottom: 10 }]}>Active Stock Levels</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('StockDetails', { product: item })}
          >
            <Card style={styles.stockCard}>
              <View style={styles.cardRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.prodName}>{item.name}</Text>
                  <Text style={styles.skuText}>{item.sku} • {item.category}</Text>
                </View>
                <Badge
                  label={`${item.stock} UNITS`}
                  variant={item.stock > item.minStock ? 'success' : 'warning'}
                  size="sm"
                />
              </View>
              <View style={styles.cardFooter}>
                <Text style={styles.thresholdText}>Min: {item.minStock} • Reorder: {item.reorderPoint}</Text>
                <Text style={styles.detailsLink}>Stock Details →</Text>
              </View>
            </Card>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  listContent: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center', paddingBottom: 32 },
  healthCard: { padding: 14, marginBottom: 18 },
  healthRow: { flexDirection: 'row', alignItems: 'center' },
  healthIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(16, 185, 129, 0.15)', justifyContent: 'center', alignItems: 'center' },
  healthTitle: { fontSize: 15, fontWeight: '800', color: '#ffffff' },
  healthSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  sectionLink: { fontSize: 12, fontWeight: '700', color: colors.primary },
  toolBtn: {
    width: 88,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
    marginRight: 10,
  },
  toolIcon: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  toolLabel: { fontSize: 11, fontWeight: '700', color: '#ffffff', textAlign: 'center' },
  stockCard: { padding: 14, marginBottom: 10 },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  prodName: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  skuText: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 8 },
  thresholdText: { fontSize: 11, color: colors.textMuted },
  detailsLink: { fontSize: 12, fontWeight: '700', color: colors.primary },
});
