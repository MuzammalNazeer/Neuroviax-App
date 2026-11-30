import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const INITIAL_POS = [
  { id: 'po1', poNumber: 'PO-2026-891', supplier: 'Apex Semiconductor Supply', amount: 18400, items: 120, status: 'APPROVED', date: 'Nov 28, 2026' },
  { id: 'po2', poNumber: 'PO-2026-892', supplier: 'Global Vision Optics Ltd', amount: 12950, items: 45, status: 'IN TRANSIT', date: 'Nov 26, 2026' },
  { id: 'po3', poNumber: 'PO-2026-893', supplier: 'Titan Industrial Logistics', amount: 11250, items: 60, status: 'PENDING', date: 'Nov 25, 2026' },
];

export const PurchaseOrdersScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [pos] = useState(INITIAL_POS);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Purchase Orders"
        subtitle={`${pos.length} Active Vendor POs`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'add-circle-outline', onPress: () => navigation.navigate('CreatePurchaseOrder') }}
      />
      <FlatList
        data={pos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('PurchaseOrderDetails', { po: item })}>
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.poNum}>{item.poNumber}</Text>
                  <Text style={styles.sup}>{item.supplier}</Text>
                  <Text style={styles.meta}>{item.items} Units • {item.date}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.amt}>${item.amount.toLocaleString()}</Text>
                  <Badge label={item.status} variant={item.status === 'APPROVED' ? 'success' : item.status === 'IN TRANSIT' ? 'info' : 'warning'} size="sm" />
                </View>
              </View>
            </Card>
          </TouchableOpacity>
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
  poNum: { fontSize: 12, fontWeight: '800', color: colors.primaryLight, fontFamily: 'monospace' },
  sup: { fontSize: 15, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  meta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginBottom: 4 },
});
