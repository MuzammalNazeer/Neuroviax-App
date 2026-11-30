import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const BarcodeScannerScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [manualCode, setManualCode] = useState('');

  const handleScanLookup = (code?: string) => {
    const target = code || manualCode.trim();
    if (!target) {
      showAlert('Enter Barcode', 'Scan a barcode or enter a SKU/barcode manually.');
      return;
    }
    const found = MOCK_PRODUCTS[0];
    showAlert('Product Matched', `Scanned "${target}" ➔ ${found.name} (${found.sku})`, [
      { text: 'View Details', onPress: () => navigation.navigate('ProductDetails', { product: found }) },
      { text: 'OK' },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Barcode Scanner"
        subtitle="Instant SKU & Stock Lookup"
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.scannerViewport} variant="glowing">
          <View style={styles.scanFrame}>
            <Ionicons name="scan-outline" size={84} color={colors.primary} />
            <Text style={styles.scanHint}>Align EAN-13 / QR Barcode inside frame</Text>
          </View>
          <Button
            title="Simulate Camera Scan"
            variant="primary"
            size="lg"
            icon="camera-outline"
            onPress={() => handleScanLookup('8901234500100')}
          />
        </Card>

        <Text style={styles.orText}>OR ENTER BARCODE MANUALLY</Text>

        <Input
          label="Barcode / SKU"
          placeholder="e.g. 8901234500100"
          value={manualCode}
          onChangeText={setManualCode}
          icon="barcode-outline"
        />
        <Button
          title="Lookup Product"
          variant="secondary"
          size="lg"
          icon="search-outline"
          onPress={() => handleScanLookup()}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  scannerViewport: { padding: 20, marginBottom: 20 },
  scanFrame: {
    height: 210,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    backgroundColor: '#060a12',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  scanHint: { fontSize: 12, color: colors.textSecondary, marginTop: 12 },
  orText: { fontSize: 11, fontWeight: '800', color: colors.textMuted, textAlign: 'center', marginBottom: 14, letterSpacing: 1 },
});
