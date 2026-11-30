import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const ProductPricingScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const [cost, setCost] = useState(String(product.cost || 120));
  const [retail, setRetail] = useState(String(product.price || 249));
  const [wholesale, setWholesale] = useState(String(((product.price || 249) * 0.8).toFixed(2)));

  const c = parseFloat(cost) || 0;
  const r = parseFloat(retail) || 1;
  const margin = (((r - c) / r) * 100).toFixed(1);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Product Pricing"
        subtitle={product.name}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.marginCard} variant="glowing">
          <Text style={styles.mLbl}>GROSS PROFIT MARGIN</Text>
          <View style={styles.mRow}>
            <Text style={styles.mVal}>{margin}%</Text>
            <Badge label={`+$${(r - c).toFixed(2)} / UNIT`} variant="success" size="sm" />
          </View>
        </Card>

        <Input label="Unit Cost ($)" value={cost} onChangeText={setCost} keyboardType="numeric" icon="pricetag-outline" />
        <Input label="Retail Price ($)" value={retail} onChangeText={setRetail} keyboardType="numeric" icon="cash-outline" />
        <Input label="Wholesale Tier Price ($)" value={wholesale} onChangeText={setWholesale} keyboardType="numeric" icon="business-outline" />

        <Button
          title="Update Pricing Tiers"
          variant="primary"
          size="lg"
          icon="checkmark-circle-outline"
          onPress={() => showAlert('Pricing Updated', `Retail: $${retail} | Wholesale: $${wholesale} (${margin}% margin)`)}
          style={{ marginTop: 10 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  marginCard: { padding: 16, marginBottom: 18 },
  mLbl: { fontSize: 11, fontWeight: '800', color: colors.textSecondary, letterSpacing: 1 },
  mRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  mVal: { fontSize: 28, fontWeight: '900', color: colors.primaryLight },
});
