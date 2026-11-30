import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const GoodsReceivingScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const po = route?.params?.po || { poNumber: 'PO-2026-891', items: 120 };
  const [receivedQty, setReceivedQty] = useState(String(po.items));
  const [warehouse, setWarehouse] = useState('Central Fulfillment Hub');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Goods Receiving (GRN)" subtitle={po.poNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Purchase Order #" value={po.poNumber} editable={false} icon="document-text-outline" />
        <Input label="Received Quantity" value={receivedQty} onChangeText={setReceivedQty} keyboardType="numeric" icon="cube-outline" />
        <Input label="Destination Warehouse" value={warehouse} onChangeText={setWarehouse} icon="business-outline" />
        <Button
          title="Confirm Goods Receipt & Update Stock"
          variant="primary"
          size="lg"
          icon="checkmark-done-outline"
          onPress={() => showAlert('GRN Logged', `Received ${receivedQty} units into ${warehouse}. Inventory updated.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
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
