import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const HISTORY = [
  { id: 'ph1', po: 'PO-2026-845', supplier: 'Apex Semiconductor Supply', amount: '$24,100', date: 'Nov 10, 2026', status: 'RECEIVED' },
  { id: 'ph2', po: 'PO-2026-812', supplier: 'Global Vision Optics Ltd', amount: '$15,600', date: 'Oct 28, 2026', status: 'SETTLED' },
  { id: 'ph3', po: 'PO-2026-790', supplier: 'Titan Industrial Logistics', amount: '$9,850', date: 'Oct 14, 2026', status: 'SETTLED' },
];

export const PurchaseHistoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Purchase History" subtitle="Completed Vendor Procurements" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={HISTORY}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.po}>{item.po}</Text>
              <Text style={styles.sup}>{item.supplier}</Text>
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
  sup: { fontSize: 15, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  date: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginBottom: 4 },
});
