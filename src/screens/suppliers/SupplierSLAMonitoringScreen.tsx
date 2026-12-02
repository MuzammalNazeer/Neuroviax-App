import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const SLAS = [
  { id: 'sla1', supplier: 'Apex Semiconductor Supply', target: '5d Lead Time', actual: '4.8d Avg', compliance: '99.2%', status: 'COMPLIANT' },
  { id: 'sla2', supplier: 'Global Vision Optics Ltd', target: '7d Lead Time', actual: '7.1d Avg', compliance: '94.8%', status: 'COMPLIANT' },
  { id: 'sla3', supplier: 'Titan Industrial Logistics', target: '7d Lead Time', actual: '9.2d Avg', compliance: '86.0%', status: 'WARNING' },
];

export const SupplierSLAMonitoringScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Supplier SLA Monitoring" subtitle="Contractual Lead-Time Compliance" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={SLAS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.sup}>{item.supplier}</Text>
              <Text style={styles.sub}>SLA: {item.target} • Actual: {item.actual}</Text>
            </View>
            <Badge label={`${item.compliance} • ${item.status}`} variant={item.status === 'WARNING' ? 'warning' : 'success'} size="sm" />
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
  sup: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
