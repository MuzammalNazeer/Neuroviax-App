import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const PurchaseInvoiceScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const po = route?.params?.po || { poNumber: 'PO-2026-891', supplier: 'Apex Semiconductor Supply', amount: 18400 };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Purchase Invoice" subtitle={`INV-${po.poNumber}`} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <View>
              <Text style={styles.invNo}>INV-{po.poNumber}</Text>
              <Text style={styles.sup}>{po.supplier}</Text>
            </View>
            <Badge label="VERIFIED" variant="success" size="sm" />
          </View>
          <View style={styles.row}><Text style={styles.lbl}>Subtotal</Text><Text style={styles.val}>${po.amount.toLocaleString()}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Freight & Customs</Text><Text style={styles.val}>$450.00</Text></View>
          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.totalLbl}>Total Payable</Text>
            <Text style={styles.totalAmt}>${(po.amount + 450).toLocaleString()}</Text>
          </View>
        </Card>
        <Button title="Approve & Schedule Vendor Payment" variant="primary" size="lg" icon="cash-outline" onPress={() => showAlert('Payment Scheduled', `Vendor invoice INV-${po.poNumber} approved for settlement.`)} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 12 },
  invNo: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  sup: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  lbl: { fontSize: 13, color: colors.textSecondary },
  val: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 10, marginTop: 6 },
  totalLbl: { fontSize: 15, fontWeight: '800', color: '#ffffff' },
  totalAmt: { fontSize: 18, fontWeight: '900', color: colors.primaryLight },
});
