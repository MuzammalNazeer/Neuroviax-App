import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const StockAdjustmentScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const [newQty, setNewQty] = useState(String(product.stock));
  const [reason, setReason] = useState('Cycle Count Reconciliation');

  const handleSave = () => {
    if (!newQty.trim()) {
      showAlert('Required', 'Enter the adjusted stock quantity.');
      return;
    }
    showAlert('Adjustment Logged', `${product.name} adjusted to ${newQty} units (${reason}).`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Stock Adjustment" subtitle={product.name} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="SKU" value={product.sku} editable={false} icon="pricetag-outline" />
        <Input label="Adjusted Quantity" value={newQty} onChangeText={setNewQty} keyboardType="numeric" icon="layers-outline" />
        <Input label="Adjustment Reason" value={reason} onChangeText={setReason} icon="document-text-outline" />
        <Button title="Confirm Stock Adjustment" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
