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

export const AddProductScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [barcode, setBarcode] = useState('');
  const [category, setCategory] = useState('');
  const [cost, setCost] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [minStock, setMinStock] = useState('10');

  const handleSave = () => {
    if (!name.trim() || !price.trim() || !stock.trim()) {
      showAlert('Missing Fields', 'Please enter product name, retail price, and initial stock.');
      return;
    }
    showAlert('Product Created', `${name} (${sku || 'AUTO-SKU'}) has been added to the catalog.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Add Product"
        subtitle="Create New Catalog SKU"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Input label="Product Name *" placeholder="e.g. AI Edge Gateway Pro" value={name} onChangeText={setName} icon="cube-outline" />
        <Input label="SKU Code" placeholder="e.g. NVX-GW-01" value={sku} onChangeText={setSku} icon="pricetag-outline" />
        <Input label="Barcode (EAN/UPC)" placeholder="e.g. 8901234567890" value={barcode} onChangeText={setBarcode} icon="barcode-outline" />
        <Input label="Category" placeholder="e.g. IoT Hardware" value={category} onChangeText={setCategory} icon="folder-outline" />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Input label="Cost Price ($)" placeholder="0.00" value={cost} onChangeText={setCost} keyboardType="numeric" />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Input label="Retail Price ($) *" placeholder="0.00" value={price} onChangeText={setPrice} keyboardType="numeric" />
          </View>
        </View>

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Input label="Initial Stock *" placeholder="50" value={stock} onChangeText={setStock} keyboardType="numeric" />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Input label="Reorder Threshold" placeholder="10" value={minStock} onChangeText={setMinStock} keyboardType="numeric" />
          </View>
        </View>

        <Button title="Save Product to Catalog" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center', paddingBottom: 40 },
  row: { flexDirection: 'row' },
});
