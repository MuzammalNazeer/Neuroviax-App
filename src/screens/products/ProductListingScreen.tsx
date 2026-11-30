import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { MOCK_PRODUCTS, ProductItem } from '../../services/mockData';

export const ProductListingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [products] = useState<ProductItem[]>(MOCK_PRODUCTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_stock' | 'low_stock' | 'out_of_stock'>('all');

  const filtered = products.filter((p) => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Product Listing"
        subtitle={`${filtered.length} of ${products.length} Products`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{
          icon: 'add-circle-outline',
          onPress: () => navigation.navigate('AddProduct'),
        }}
      />

      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={colors.placeholder} style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Search by name, SKU, or category..."
            placeholderTextColor={colors.placeholder}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <View style={styles.filterRow}>
        {[
          { key: 'all', label: 'All' },
          { key: 'in_stock', label: 'In Stock' },
          { key: 'low_stock', label: 'Low Stock' },
          { key: 'out_of_stock', label: 'Out' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.filterPill, statusFilter === tab.key && styles.filterActive]}
            onPress={() => setStatusFilter(tab.key as any)}
          >
            <Text style={[styles.filterText, statusFilter === tab.key && styles.filterTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
          >
            <Card style={styles.card}>
              <View style={styles.rowTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.sub}>{item.sku} • {item.category}</Text>
                </View>
                <Badge
                  label={item.status.replace('_', ' ').toUpperCase()}
                  variant={item.status === 'in_stock' ? 'success' : item.status === 'low_stock' ? 'warning' : 'danger'}
                  size="sm"
                />
              </View>
              <View style={styles.rowBottom}>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <Text style={styles.stock}>{item.stock} units in stock</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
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
  searchWrap: { paddingHorizontal: 16, paddingTop: 10, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  filterRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 12, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  filterPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 18, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder },
  filterActive: { backgroundColor: 'rgba(16,185,129,0.15)', borderColor: colors.primary },
  filterText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  filterTextActive: { color: colors.primaryLight },
  list: { paddingHorizontal: 16, paddingBottom: 30, width: '100%', maxWidth: 1240, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  rowTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  rowBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 8 },
  price: { fontSize: 15, fontWeight: '800', color: colors.primaryLight },
  stock: { fontSize: 12, color: colors.textSecondary },
});
