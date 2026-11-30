import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TextInput } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const PhysicalStockCountScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [counts, setCounts] = useState<Record<string, string>>(
    Object.fromEntries(MOCK_PRODUCTS.map((p) => [p.id, String(p.stock)]))
  );

  const handleSubmit = () => {
    showAlert('Physical Count Submitted', 'All physical shelf counts have been reconciled with system stock.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Physical Stock Count" subtitle="Manual Shelf Reconciliation" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={MOCK_PRODUCTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListFooterComponent={
          <Button title="Submit Physical Count" variant="primary" size="lg" icon="checkmark-done-outline" onPress={handleSubmit} style={{ marginTop: 12 }} />
        }
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>{item.sku} • System Qty: {item.stock}</Text>
              </View>
              <TextInput
                style={styles.qtyInput}
                value={counts[item.id]}
                onChangeText={(val) => setCounts({ ...counts, [item.id]: val })}
                keyboardType="numeric"
              />
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  qtyInput: {
    width: 72,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});
