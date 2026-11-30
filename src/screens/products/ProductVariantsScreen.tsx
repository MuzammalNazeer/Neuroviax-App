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

export const ProductVariantsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const [variants, setVariants] = useState([
    { id: 'v1', name: 'Standard Edition (128GB / Black)', sku: `${product.sku}-STD`, price: product.price, stock: 24 },
    { id: 'v2', name: 'Pro Industrial (256GB / Silver)', sku: `${product.sku}-PRO`, price: product.price + 50, stock: 14 },
    { id: 'v3', name: 'Enterprise Cluster Pack (4x)', sku: `${product.sku}-ENT`, price: product.price * 3.6, stock: 6 },
  ]);

  const handleAddVariant = () => {
    const newVar = {
      id: `v_${Date.now()}`,
      name: `Custom Variant #${variants.length + 1}`,
      sku: `${product.sku}-V${variants.length + 1}`,
      price: product.price + 20,
      stock: 10,
    };
    setVariants([...variants, newVar]);
    showAlert('Variant Added', `${newVar.name} created.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Product Variants"
        subtitle={product.name}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'add-circle-outline', onPress: handleAddVariant }}
      />
      <FlatList
        data={variants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.vName}>{item.name}</Text>
                <Text style={styles.vSku}>{item.sku}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.vPrice}>${item.price.toFixed(2)}</Text>
                <Badge label={`${item.stock} IN STOCK`} variant={item.stock > 10 ? 'success' : 'warning'} size="sm" />
              </View>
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
  vName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  vSku: { fontSize: 12, color: colors.textSecondary, fontFamily: 'monospace', marginTop: 2 },
  vPrice: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginBottom: 4 },
});
