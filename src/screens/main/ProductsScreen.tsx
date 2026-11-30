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
import { StatCard } from '../../components/StatCard';
import { MOCK_PRODUCTS, ProductItem } from '../../services/mockData';

export const ProductsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [products] = useState<ProductItem[]>(MOCK_PRODUCTS);

  const catalogTools = [
    { label: 'All Products', route: 'ProductListing', icon: 'list-outline', color: colors.primary },
    { label: 'Add Product', route: 'AddProduct', icon: 'add-circle-outline', color: colors.secondaryLight },
    { label: 'Categories', route: 'ProductCategories', icon: 'folder-outline', color: '#f59e0b' },
    { label: 'SKU Registry', route: 'SKUManagement', icon: 'pricetag-outline', color: '#a78bfa' },
    { label: 'Barcodes', route: 'BarcodeManagement', icon: 'barcode-outline', color: '#10b981' },
    { label: 'Scanner', route: 'BarcodeScanner', icon: 'scan-outline', color: '#38bdf8' },
    { label: 'Pricing', route: 'ProductPricing', icon: 'cash-outline', color: '#fbbf24' },
    { label: 'Variants', route: 'ProductVariants', icon: 'git-merge-outline', color: '#f472b6' },
    { label: 'History', route: 'ProductHistory', icon: 'time-outline', color: '#94a3b8' },
  ];

  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock <= p.minStock).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Products Dashboard"
        subtitle={`${products.length} Active SKUs • Catalog Hub`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{
          icon: 'scan-outline',
          onPress: () => navigation.navigate('BarcodeScanner'),
        }}
      />

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Products KPIs */}
            <View style={styles.kpiRow}>
              <StatCard
                title="Catalog Value"
                value={`$${totalValue.toLocaleString()}`}
                change={8.4}
                isPositive
                icon="cube-outline"
                iconColor={colors.primary}
              />
              <StatCard
                title="Low Stock SKUs"
                value={lowStockCount}
                change={-12}
                isPositive={false}
                icon="alert-circle-outline"
                iconColor={colors.warning}
              />
            </View>

            {/* Catalog Management Tools */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Catalog Management</Text>
              <TouchableOpacity onPress={() => navigation.navigate('ProductListing')}>
                <Text style={styles.sectionLink}>View All</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 18 }}>
              {catalogTools.map((tool) => (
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

            <Text style={[styles.sectionTitle, { marginBottom: 10 }]}>Active Catalog SKUs</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
          >
            <Card style={styles.productCard}>
              <View style={styles.rowTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.prodName}>{item.name}</Text>
                  <Text style={styles.prodSku}>
                    {item.sku} • {item.category}
                  </Text>
                </View>
                <Badge
                  label={
                    item.status === 'in_stock'
                      ? 'IN STOCK'
                      : item.status === 'low_stock'
                        ? 'LOW STOCK'
                        : 'OUT OF STOCK'
                  }
                  variant={
                    item.status === 'in_stock'
                      ? 'success'
                      : item.status === 'low_stock'
                        ? 'warning'
                        : 'danger'
                  }
                  size="sm"
                />
              </View>

              <View style={styles.rowMetrics}>
                <View style={styles.metricCol}>
                  <Text style={styles.metricLabel}>Retail Price</Text>
                  <Text style={styles.metricValue}>${item.price.toFixed(2)}</Text>
                </View>
                <View style={styles.metricCol}>
                  <Text style={styles.metricLabel}>Current Stock</Text>
                  <Text
                    style={[
                      styles.metricValue,
                      item.stock <= item.minStock && { color: colors.warning },
                    ]}
                  >
                    {item.stock} units
                  </Text>
                </View>
                <View style={styles.metricCol}>
                  <Text style={styles.metricLabel}>Margin</Text>
                  <Text style={[styles.metricValue, { color: colors.primary }]}>
                    {(((item.price - item.cost) / item.price) * 100).toFixed(0)}%
                  </Text>
                </View>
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
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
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
  productCard: { padding: 14, marginBottom: 10 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  prodName: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  prodSku: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  rowMetrics: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 10 },
  metricCol: { flex: 1 },
  metricLabel: { fontSize: 10, color: colors.textMuted, textTransform: 'uppercase' },
  metricValue: { fontSize: 14, fontWeight: '700', color: '#ffffff', marginTop: 2 },
});
