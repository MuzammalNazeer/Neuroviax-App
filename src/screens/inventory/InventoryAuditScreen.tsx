import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

const AUDITS = [
  { id: 'a1', title: 'Q4 Full Warehouse Audit', facility: 'Central Fulfillment Hub', variance: '0.2%', status: 'PASSED', date: 'Nov 24, 2026' },
  { id: 'a2', title: 'High-Value Edge Hardware Audit', facility: 'Main Branch — HQ', variance: '0.0%', status: 'VERIFIED', date: 'Nov 15, 2026' },
  { id: 'a3', title: 'Monthly Cycle Count', facility: 'Direct E-Commerce Node', variance: '1.4%', status: 'REVIEW', date: 'Nov 02, 2026' },
];

export const InventoryAuditScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header
      title="Inventory Audit"
      subtitle="Compliance & Variance Reports"
      showBack
      onBack={() => navigation.goBack()}
      rightAction={{ icon: 'add-circle-outline', onPress: () => navigation.navigate('PhysicalStockCount') }}
    />
    <FlatList
      data={AUDITS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      ListFooterComponent={
        <Button title="Start New Physical Count Audit" variant="primary" size="lg" onPress={() => navigation.navigate('PhysicalStockCount')} style={{ marginTop: 10 }} />
      }
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.sub}>{item.facility} • {item.date} • Variance: {item.variance}</Text>
            </View>
            <Badge label={item.status} variant={item.status === 'REVIEW' ? 'warning' : 'success'} size="sm" />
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
  title: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
