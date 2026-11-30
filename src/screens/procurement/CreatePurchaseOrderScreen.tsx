import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const CreatePurchaseOrderScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [supplier, setSupplier] = useState('Apex Semiconductor Supply');
  const [sku, setSku] = useState('NVX-GW-01');
  const [qty, setQty] = useState('50');
  const [unitCost, setUnitCost] = useState('140.00');

  const handleCreate = () => {
    if (!supplier.trim() || !qty.trim()) {
      showAlert('Required', 'Please select a supplier and enter quantity.');
      return;
    }
    const total = (parseFloat(qty) || 0) * (parseFloat(unitCost) || 0);
    showAlert('Purchase Order Created', `PO for ${qty}x ${sku} ($${total.toFixed(2)}) dispatched to ${supplier}.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Create Purchase Order" subtitle="New Vendor Procurement" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Supplier *" value={supplier} onChangeText={setSupplier} icon="business-outline" />
        <Input label="Product SKU *" value={sku} onChangeText={setSku} icon="pricetag-outline" />
        <Input label="Order Quantity *" value={qty} onChangeText={setQty} keyboardType="numeric" icon="layers-outline" />
        <Input label="Agreed Unit Cost ($)" value={unitCost} onChangeText={setUnitCost} keyboardType="numeric" icon="cash-outline" />
        <Button title="Select Supplier from Directory" variant="secondary" size="md" onPress={() => navigation.navigate('SupplierSelection')} style={{ marginBottom: 12 }} />
        <Button title="Issue Purchase Order" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleCreate} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
