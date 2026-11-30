import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const BATCHES = [
  { id: 'b1', batchNo: 'LOT-2026-NVX1', product: 'AI Gateway Controller V2', qty: 120, mfg: '2026-10-12', expiry: 'N/A (Hardware)', status: 'VERIFIED' },
  { id: 'b2', batchNo: 'LOT-2026-CAM4', product: 'Smart Vision Telemetry Cam', qty: 45, mfg: '2026-11-01', expiry: '2028-11-01', status: 'ACTIVE' },
  { id: 'b3', batchNo: 'LOT-2026-BAT9', product: 'Edge LiFePO4 Battery Module', qty: 18, mfg: '2026-08-20', expiry: '2027-02-20', status: 'EXPIRING' },
];

export const BatchTrackingScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Batch Tracking" subtitle="Lot Numbers & Serialization" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={BATCHES}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.batch}>{item.batchNo}</Text>
              <Text style={styles.name}>{item.product}</Text>
              <Text style={styles.sub}>Mfg: {item.mfg} • Exp: {item.expiry} • Qty: {item.qty}</Text>
            </View>
            <Badge label={item.status} variant={item.status === 'EXPIRING' ? 'warning' : 'success'} size="sm" />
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
  batch: { fontSize: 12, fontWeight: '800', color: colors.primaryLight, fontFamily: 'monospace' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  sub: { fontSize: 11, color: colors.textSecondary, marginTop: 4 },
});
