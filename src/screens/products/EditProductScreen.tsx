import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const EditProductScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const [name, setName] = useState(product.name || '');
  const [sku, setSku] = useState(product.sku || '');
  const [category, setCategory] = useState(product.category || '');
  const [price, setPrice] = useState(String(product.price ?? ''));
  const [cost, setCost] = useState(String(product.cost ?? ''));
  const [stock, setStock] = useState(String(product.stock ?? ''));

  const handleUpdate = () => {
    if (!name.trim()) {
      showAlert('Required', 'Product name cannot be empty.');
      return;
    }
    showAlert('Product Updated', `${name} (${sku}) changes saved.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const handleDelete = () => {
    showAlert('Archive Product', `Remove ${name} from active catalog?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Archive', style: 'destructive', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Edit Product"
        subtitle={sku}
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Input label="Product Name" value={name} onChangeText={setName} icon="cube-outline" />
        <Input label="SKU" value={sku} onChangeText={setSku} icon="pricetag-outline" />
        <Input label="Category" value={category} onChangeText={setCategory} icon="folder-outline" />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Input label="Cost ($)" value={cost} onChangeText={setCost} keyboardType="numeric" />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Input label="Retail Price ($)" value={price} onChangeText={setPrice} keyboardType="numeric" />
          </View>
        </View>

        <Input label="Current Stock" value={stock} onChangeText={setStock} keyboardType="numeric" icon="layers-outline" />

        <Button title="Save Changes" variant="primary" size="lg" icon="save-outline" onPress={handleUpdate} style={{ marginTop: 12 }} />
        <Button title="Archive Product" variant="danger" size="md" icon="trash-outline" onPress={handleDelete} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center', paddingBottom: 40 },
  row: { flexDirection: 'row' },
});
