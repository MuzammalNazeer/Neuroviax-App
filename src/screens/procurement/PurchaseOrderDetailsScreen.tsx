import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const PurchaseOrderDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const po = route?.params?.po || {
    poNumber: 'PO-2026-891',
    supplier: 'Apex Semiconductor Supply',
    amount: 18400,
    items: 120,
    status: 'APPROVED',
    date: 'Nov 28, 2026',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Purchase Order Details"
        subtitle={po.poNumber}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'create-outline', onPress: () => navigation.navigate('EditPurchaseOrder', { po }) }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <View>
              <Text style={styles.poNum}>{po.poNumber}</Text>
              <Text style={styles.sup}>{po.supplier}</Text>
            </View>
            <Badge label={po.status} variant="success" size="sm" />
          </View>
          <View style={styles.row}><Text style={styles.lbl}>Total PO Value</Text><Text style={styles.amt}>${po.amount.toLocaleString()}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Quantity</Text><Text style={styles.val}>{po.items} Units</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Issued Date</Text><Text style={styles.val}>{po.date}</Text></View>
        </Card>

        <Button title="Receive Goods (GRN)" variant="primary" size="lg" icon="cube-outline" onPress={() => navigation.navigate('GoodsReceiving', { po })} style={{ marginBottom: 10 }} />
        <Button title="View Purchase Invoice" variant="secondary" size="md" icon="receipt-outline" onPress={() => navigation.navigate('PurchaseInvoice', { po })} style={{ marginBottom: 10 }} />
        <Button title="Edit Purchase Order" variant="outline" size="md" icon="create-outline" onPress={() => navigation.navigate('EditPurchaseOrder', { po })} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 12 },
  poNum: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  sup: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  lbl: { fontSize: 13, color: colors.textSecondary },
  val: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  amt: { fontSize: 16, fontWeight: '800', color: colors.primaryLight },
});
