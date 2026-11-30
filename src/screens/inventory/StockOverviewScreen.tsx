import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { StatCard } from '../../components/StatCard';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const StockOverviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [items] = useState(MOCK_PRODUCTS);
  const totalUnits = items.reduce((sum, p) => sum + p.stock, 0);
  const lowCount = items.filter((p) => p.status === 'low_stock').length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Stock Overview" subtitle="Global Facility Inventory Summary" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.kpiRow}>
            <StatCard title="Total Stock Units" value={totalUnits} change={6.2} isPositive icon="layers-outline" iconColor={colors.primary} />
            <StatCard title="Low Stock Items" value={lowCount} change={-10} isPositive={false} icon="warning-outline" iconColor={colors.warning} />
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('StockDetails', { product: item })}>
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.sub}>{item.sku} • Min Threshold: {item.minStock}</Text>
                </View>
                <Badge label={`${item.stock} UNITS`} variant={item.stock > item.minStock ? 'success' : 'warning'} size="sm" />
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
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
