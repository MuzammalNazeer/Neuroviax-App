import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { MOCK_ORDERS } from '../../services/mockData';

export const SalesOrderDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const order = route?.params?.order || MOCK_ORDERS[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Sales Order Details" subtitle={order.orderNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <View>
              <Text style={styles.ord}>{order.orderNumber}</Text>
              <Text style={styles.cust}>{order.customerName} ({order.customerEmail})</Text>
            </View>
            <Badge label={order.status.toUpperCase()} variant={order.status === 'completed' ? 'success' : 'info'} size="sm" />
          </View>
          <View style={styles.row}><Text style={styles.lbl}>Total Amount</Text><Text style={styles.amt}>${order.totalAmount.toFixed(2)}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Items</Text><Text style={styles.val}>{order.itemsCount} Items</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Payment Method</Text><Text style={styles.val}>{order.paymentMethod}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Date</Text><Text style={styles.val}>{order.date}</Text></View>
        </Card>

        <Button title="Track Order Status" variant="primary" size="lg" onPress={() => navigation.navigate('OrderStatusTracking', { order })} style={{ marginBottom: 10 }} />
        <Button title="View Digital Receipt" variant="secondary" size="md" onPress={() => navigation.navigate('DigitalReceipt', { orderNumber: order.orderNumber, total: order.totalAmount })} style={{ marginBottom: 10 }} />
        <Button title="Return / Refund Order" variant="outline" size="md" onPress={() => navigation.navigate('ReturnRefund', { order })} style={{ marginBottom: 10 }} />
        <Button title="Cancel Order" variant="danger" size="md" onPress={() => navigation.navigate('CancelOrder', { order })} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 12 },
  ord: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  cust: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  lbl: { fontSize: 13, color: colors.textSecondary },
  val: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  amt: { fontSize: 16, fontWeight: '800', color: colors.primaryLight },
});
