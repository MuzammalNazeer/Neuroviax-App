import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const EditPurchaseOrderScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const po = route?.params?.po || { poNumber: 'PO-2026-891', supplier: 'Apex Semiconductor Supply', amount: 18400, items: 120 };
  const [supplier, setSupplier] = useState(po.supplier);
  const [items, setItems] = useState(String(po.items));
  const [amount, setAmount] = useState(String(po.amount));

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Edit Purchase Order" subtitle={po.poNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Supplier" value={supplier} onChangeText={setSupplier} icon="business-outline" />
        <Input label="Total Units" value={items} onChangeText={setItems} keyboardType="numeric" icon="layers-outline" />
        <Input label="PO Amount ($)" value={amount} onChangeText={setAmount} keyboardType="numeric" icon="cash-outline" />
        <Button
          title="Save PO Changes"
          variant="primary"
          size="lg"
          onPress={() => showAlert('PO Updated', `${po.poNumber} updated successfully.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
