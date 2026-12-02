import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const POS = [
  { id: 'sp1', po: 'PO-2026-891', items: '120x Edge Gateways', amount: '$18,400', date: 'Nov 28, 2026', status: 'DELIVERED' },
  { id: 'sp2', po: 'PO-2026-845', items: '200x Sensor Modules', amount: '$24,100', date: 'Nov 10, 2026', status: 'DELIVERED' },
];

export const SupplierPurchaseHistoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Supplier Purchase History" subtitle="Past Vendor POs" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={POS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.po}>{item.po}</Text>
              <Text style={styles.items}>{item.items}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amt}>{item.amount}</Text>
              <Badge label={item.status} variant="success" size="sm" />
            </View>
          </View>
        </Card>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  po: { fontSize: 12, fontWeight: '800', color: colors.primaryLight, fontFamily: 'monospace' },
  items: { fontSize: 15, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  date: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginBottom: 4 },
});
