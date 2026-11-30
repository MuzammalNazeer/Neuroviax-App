import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { MOCK_PRODUCTS } from '../../services/mockData';

const HISTORY_LOGS = [
  { id: 'h1', action: 'Stock Replenished (+40 units)', actor: 'AI Auto-PO #8921', time: '2 hours ago', type: 'stock', icon: 'arrow-up-circle' },
  { id: 'h2', action: 'Retail Price Adjusted ($239 -> $249)', actor: 'Muzammal Nazeer', time: 'Yesterday', type: 'price', icon: 'pricetag' },
  { id: 'h3', action: 'Order Fulfilled (-6 units)', actor: 'Order #ORD-4821', time: '3 days ago', type: 'order', icon: 'cart' },
  { id: 'h4', action: 'SKU Created in Master Catalog', actor: 'System Admin', time: '14 days ago', type: 'create', icon: 'checkmark-circle' },
];

export const ProductHistoryScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Product History"
        subtitle={`${product.name} (${product.sku})`}
        showBack
        onBack={() => navigation.goBack()}
      />

      <FlatList
        data={HISTORY_LOGS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={styles.iconBox}>
                <Ionicons name={item.icon as any} size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.action}>{item.action}</Text>
                <Text style={styles.meta}>{item.actor} • {item.time}</Text>
              </View>
              <Badge label={item.type.toUpperCase()} variant="info" size="sm" />
            </View>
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
  iconBox: { width: 38, height: 38, borderRadius: 10, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  action: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  meta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
