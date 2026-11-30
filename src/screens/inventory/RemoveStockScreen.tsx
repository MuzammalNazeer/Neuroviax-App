import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const RemoveStockScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const [qty, setQty] = useState('5');
  const [reason, setReason] = useState('Damaged / Write-off');

  const handleRemove = () => {
    if (!qty || parseInt(qty, 10) <= 0) {
      showAlert('Invalid Quantity', 'Enter a valid quantity to deduct.');
      return;
    }
    showAlert('Stock Deducted', `-${qty} units removed from ${product.name} (${reason}).`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Remove Stock" subtitle={`Outbound / Write-Off: ${product.name}`} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Quantity to Remove *" value={qty} onChangeText={setQty} keyboardType="numeric" icon="remove-circle-outline" />
        <Input label="Deduction Reason" value={reason} onChangeText={setReason} icon="alert-circle-outline" />
        <Button title="Confirm Stock Removal" variant="danger" size="lg" icon="trash-outline" onPress={handleRemove} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
