import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const LowStockAlertsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const lowItems = MOCK_PRODUCTS.filter((p) => p.stock <= p.minStock || p.status === 'low_stock');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Low Stock Alerts" subtitle={`${lowItems.length} Items Below Threshold`} showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={lowItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>{item.sku} • Stock: {item.stock} / Min: {item.minStock}</Text>
              </View>
              <Badge label="LOW STOCK" variant="warning" size="sm" />
            </View>
            <Button title="Replenish Now" variant="primary" size="sm" onPress={() => navigation.navigate('StockReplenishment', { product: item })} style={{ marginTop: 10 }} />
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
