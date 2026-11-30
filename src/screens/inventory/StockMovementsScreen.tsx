import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const MOVEMENTS = [
  { id: 'm1', sku: 'NVX-GW-01', product: 'AI Gateway Controller V2', delta: '+40', type: 'INBOUND', facility: 'Central Hub', time: '1h ago' },
  { id: 'm2', sku: 'NVX-CAM-04', product: 'Smart Vision Telemetry Cam', delta: '-6', type: 'OUTBOUND', facility: 'Main Branch', time: '3h ago' },
  { id: 'm3', sku: 'NVX-SNS-09', product: 'IoT Vibration Sensor', delta: '15', type: 'TRANSFER', facility: 'HQ -> Warehouse', time: 'Yesterday' },
  { id: 'm4', sku: 'NVX-UPS-02', product: 'Edge Backup Power Unit', delta: '-2', type: 'ADJUSTMENT', facility: 'Main Branch', time: '2 days ago' },
];

export const StockMovementsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Stock Movements" subtitle="Inbound, Outbound & Transfer Ledger" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={MOVEMENTS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons name={item.type === 'INBOUND' ? 'arrow-down' : item.type === 'OUTBOUND' ? 'arrow-up' : 'swap-horizontal'} size={18} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.prod}>{item.product}</Text>
              <Text style={styles.sub}>{item.sku} • {item.facility} • {item.time}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.delta, item.delta.startsWith('-') && { color: '#f87171' }]}>{item.delta}</Text>
              <Badge label={item.type} variant={item.type === 'INBOUND' ? 'success' : item.type === 'OUTBOUND' ? 'warning' : 'info'} size="sm" />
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
  iconBox: { width: 38, height: 38, borderRadius: 10, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  prod: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  delta: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginBottom: 4 },
});
