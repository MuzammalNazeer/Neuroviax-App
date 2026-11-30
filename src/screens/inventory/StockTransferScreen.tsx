import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const StockTransferScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [sku, setSku] = useState(MOCK_PRODUCTS[0].sku);
  const [fromBranch, setFromBranch] = useState('Central Fulfillment Hub');
  const [toBranch, setToBranch] = useState('Main Branch — HQ');
  const [qty, setQty] = useState('10');

  const handleTransfer = () => {
    if (!qty || parseInt(qty, 10) <= 0) {
      showAlert('Invalid Quantity', 'Enter transfer quantity.');
      return;
    }
    showAlert('Transfer Initiated', `Moved ${qty} units of ${sku} from ${fromBranch} ➔ ${toBranch}.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Stock Transfer" subtitle="Inter-Branch Inventory Dispatch" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Product SKU" value={sku} onChangeText={setSku} icon="pricetag-outline" />
        <Input label="Source Facility" value={fromBranch} onChangeText={setFromBranch} icon="arrow-up-circle-outline" />
        <Input label="Destination Facility" value={toBranch} onChangeText={setToBranch} icon="arrow-down-circle-outline" />
        <Input label="Transfer Quantity" value={qty} onChangeText={setQty} keyboardType="numeric" icon="swap-horizontal-outline" />
        <Button title="Execute Stock Transfer" variant="primary" size="lg" icon="swap-horizontal" onPress={handleTransfer} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
