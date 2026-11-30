import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const POSBarcodeScannerScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [code, setCode] = useState('');

  const handleScan = (barcode?: string) => {
    const val = barcode || code.trim();
    if (!val) {
      showAlert('Enter Barcode', 'Scan or enter a barcode to add item to cart.');
      return;
    }
    const prod = MOCK_PRODUCTS[0];
    showAlert('Item Scanned', `Added ${prod.name} ($${prod.price.toFixed(2)}) to cart.`, [
      { text: 'Open Cart', onPress: () => navigation.navigate('ShoppingCart', { addedProduct: prod }) },
      { text: 'Scan Next' },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="POS Barcode Scanner" subtitle="Rapid Checkout Scanning" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.scanCard} variant="glowing">
          <View style={styles.frame}>
            <Ionicons name="scan-outline" size={80} color={colors.primary} />
            <Text style={styles.hint}>Point camera at product barcode</Text>
          </View>
          <Button title="Simulate POS Scan" variant="primary" size="lg" icon="camera-outline" onPress={() => handleScan('8901234500100')} />
        </Card>
        <Input label="Manual Barcode Entry" placeholder="e.g. 8901234500100" value={code} onChangeText={setCode} icon="barcode-outline" />
        <Button title="Add Scanned Item to Cart" variant="secondary" size="lg" onPress={() => handleScan()} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  scanCard: { padding: 20, marginBottom: 20 },
  frame: { height: 200, borderRadius: 14, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.primary, backgroundColor: '#060a12', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  hint: { fontSize: 12, color: colors.textSecondary, marginTop: 10 },
});
