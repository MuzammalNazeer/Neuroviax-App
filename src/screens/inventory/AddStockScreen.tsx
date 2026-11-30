import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const AddStockScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const [qty, setQty] = useState('25');
  const [supplier, setSupplier] = useState('Apex Semiconductor Supply');
  const [batchNo, setBatchNo] = useState('BATCH-2026-A1');

  const handleAdd = () => {
    if (!qty || parseInt(qty, 10) <= 0) {
      showAlert('Invalid Quantity', 'Enter a positive quantity to add.');
      return;
    }
    showAlert('Stock Added', `+${qty} units of ${product.name} received into inventory.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Add Stock" subtitle={`Inbound: ${product.name}`} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Quantity to Add *" value={qty} onChangeText={setQty} keyboardType="numeric" icon="add-circle-outline" />
        <Input label="Supplier / Vendor" value={supplier} onChangeText={setSupplier} icon="business-outline" />
        <Input label="Batch / Lot Number" value={batchNo} onChangeText={setBatchNo} icon="barcode-outline" />
        <Button title="Receive Inbound Stock" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleAdd} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
