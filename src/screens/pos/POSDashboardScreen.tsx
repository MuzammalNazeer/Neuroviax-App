import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const POSDashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [cartCount] = useState(3);

  const posTools = [
    { label: 'Product Search', route: 'POSProductSearch', icon: 'search-outline', color: colors.primary },
    { label: 'Categories', route: 'POSCategorySelection', icon: 'grid-outline', color: colors.secondaryLight },
    { label: 'POS Scanner', route: 'POSBarcodeScanner', icon: 'scan-outline', color: '#38bdf8' },
    { label: 'Shopping Cart', route: 'ShoppingCart', icon: 'cart-outline', color: '#f59e0b' },
    { label: 'Discounts', route: 'ApplyDiscount', icon: 'pricetag-outline', color: '#f472b6' },
    { label: 'Tax Config', route: 'TaxConfiguration', icon: 'calculator-outline', color: '#a78bfa' },
    { label: 'Customers', route: 'CustomerSelection', icon: 'people-outline', color: '#10b981' },
    { label: 'Checkout', route: 'Checkout', icon: 'card-outline', color: colors.primaryLight },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="POS Dashboard"
        subtitle="Point of Sale Terminal • Register #01"
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{
          icon: 'cart-outline',
          badgeCount: cartCount,
          onPress: () => navigation.navigate('ShoppingCart'),
        }}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.kpiRow}>
          <StatCard title="Today's POS Sales" value="$4,820" change={11.4} isPositive icon="cash-outline" iconColor={colors.primary} />
          <StatCard title="Active Cart Items" value={cartCount} change={0} isPositive icon="cart-outline" iconColor="#f59e0b" />
        </View>

        <Text style={styles.secTitle}>POS Terminal Actions</Text>
        <View style={styles.grid}>
          {posTools.map((t) => (
            <TouchableOpacity key={t.route} style={styles.toolCard} onPress={() => navigation.navigate(t.route)}>
              <View style={[styles.toolIcon, { backgroundColor: `${t.color}20` }]}>
                <Ionicons name={t.icon as any} size={22} color={t.color} />
              </View>
              <Text style={styles.toolLabel}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.secTitle}>Quick Add Items</Text>
        {MOCK_PRODUCTS.slice(0, 3).map((p) => (
          <Card key={p.id} style={styles.itemCard}>
            <View style={styles.itemRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{p.name}</Text>
                <Text style={styles.itemSub}>{p.sku} • ${p.price.toFixed(2)}</Text>
              </View>
              <Button title="Add" size="sm" variant="primary" onPress={() => navigation.navigate('ShoppingCart', { addedProduct: p })} />
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 1240, alignSelf: 'center', paddingBottom: 32 },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  toolCard: { width: '23%', minWidth: 90, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 12, alignItems: 'center' },
  toolIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  toolLabel: { fontSize: 11, fontWeight: '700', color: '#ffffff', textAlign: 'center' },
  itemCard: { padding: 14, marginBottom: 10 },
  itemRow: { flexDirection: 'row', alignItems: 'center' },
  itemName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  itemSub: { fontSize: 12, color: colors.primaryLight, marginTop: 2 },
});
