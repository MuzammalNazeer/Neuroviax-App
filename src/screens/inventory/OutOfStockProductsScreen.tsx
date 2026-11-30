import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const OutOfStockProductsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const outItems = MOCK_PRODUCTS.filter((p) => p.stock === 0 || p.status === 'out_of_stock');
  const displayItems = outItems.length > 0 ? outItems : [
    { ...MOCK_PRODUCTS[1], id: 'oos_1', stock: 0, status: 'out_of_stock' as const },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Out-of-Stock Products" subtitle="Critical Zero-Inventory SKUs" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={displayItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>{item.sku} • Reorder Point: {item.reorderPoint} units</Text>
              </View>
              <Badge label="OUT OF STOCK" variant="danger" size="sm" />
            </View>
            <Button title="Create Urgent Purchase Order" variant="primary" size="sm" onPress={() => navigation.navigate('StockReplenishment', { product: item })} style={{ marginTop: 10 }} />
          </Card>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
