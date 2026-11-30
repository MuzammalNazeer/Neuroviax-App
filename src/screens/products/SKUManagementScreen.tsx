import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const SKUManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [skus] = useState(MOCK_PRODUCTS);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="SKU Management"
        subtitle="Master Stock Keeping Units"
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{
          icon: 'sparkles-outline',
          onPress: () => showAlert('Auto-SKU Generator', `Next available SKU code: NVX-SKU-${Math.floor(1000 + Math.random() * 9000)}`),
        }}
      />
      <FlatList
        data={skus}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.skuCode}>{item.sku}</Text>
                <Text style={styles.prodName}>{item.name}</Text>
                <Text style={styles.meta}>Reorder Point: {item.reorderPoint} • Min: {item.minStock}</Text>
              </View>
              <Badge
                label={`${item.stock} UNITS`}
                variant={item.stock > item.minStock ? 'success' : 'warning'}
                size="sm"
              />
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
  skuCode: { fontSize: 12, fontWeight: '800', color: colors.primaryLight, fontFamily: 'monospace' },
  prodName: { fontSize: 15, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  meta: { fontSize: 11, color: colors.textSecondary, marginTop: 4 },
});
