import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const StockReplenishmentScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [recommendations, setRecommendations] = useState(
    MOCK_PRODUCTS.slice(0, 3).map((p, i) => ({
      ...p,
      suggestedQty: 50 + i * 15,
      leadTime: `${5 + i * 2} days`,
      ordered: false,
    }))
  );

  const approvePO = (id: string, name: string, qty: number) => {
    setRecommendations((prev) => prev.map((r) => (r.id === id ? { ...r, ordered: true } : r)));
    showAlert('Auto-PO Dispatched', `Purchase order for +${qty} units of ${name} sent to supplier.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Stock Replenishment" subtitle="AI-Recommended Purchase Orders" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={recommendations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>Current: {item.stock} • Lead Time: {item.leadTime}</Text>
              </View>
              <Badge label={item.ordered ? 'PO SENT' : `+${item.suggestedQty} REC`} variant={item.ordered ? 'info' : 'success'} size="sm" />
            </View>
            {!item.ordered && (
              <Button title={`Approve Auto-PO (+${item.suggestedQty} units)`} variant="primary" size="sm" onPress={() => approvePO(item.id, item.name, item.suggestedQty)} style={{ marginTop: 10 }} />
            )}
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
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
