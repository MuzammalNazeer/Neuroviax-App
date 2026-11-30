import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const DigitalReceiptScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const total = route?.params?.total || 645.84;
  const orderNumber = route?.params?.orderNumber || 'ORD-4912';

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Digital Receipt" subtitle={orderNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.receiptCard}>
          <Text style={styles.brand}>NEUROVIAX AI ENTERPRISE</Text>
          <Text style={styles.meta}>Receipt #{orderNumber} • {new Date().toLocaleDateString()}</Text>
          <View style={styles.divider} />
          <View style={styles.line}><Text style={styles.item}>2x AI Gateway Controller V2</Text><Text style={styles.amt}>$498.00</Text></View>
          <View style={styles.line}><Text style={styles.item}>1x Smart Vision Telemetry Cam</Text><Text style={styles.amt}>$100.00</Text></View>
          <View style={styles.divider} />
          <View style={styles.line}><Text style={styles.item}>Tax (8%)</Text><Text style={styles.amt}>${(total - total / 1.08).toFixed(2)}</Text></View>
          <View style={styles.line}><Text style={styles.totalLbl}>TOTAL PAID</Text><Text style={styles.totalAmt}>${total.toFixed(2)}</Text></View>
        </Card>

        <Button title="Share / Email Receipt" variant="primary" size="lg" icon="share-outline" onPress={() => showAlert('Receipt Dispatched', `Digital receipt ${orderNumber} sent.`)} style={{ marginBottom: 12 }} />
        <Button title="Print Thermal Copy" variant="secondary" size="md" icon="print-outline" onPress={() => showAlert('Printing', 'Sent to thermal receipt printer.')} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 520, alignSelf: 'center' },
  receiptCard: { padding: 20, marginBottom: 18 },
  brand: { fontSize: 18, fontWeight: '900', color: colors.primaryLight, textAlign: 'center', letterSpacing: 1 },
  meta: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', marginTop: 4 },
  divider: { height: 1, backgroundColor: colors.divider, marginVertical: 14 },
  line: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  item: { fontSize: 13, color: '#ffffff' },
  amt: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  totalLbl: { fontSize: 15, fontWeight: '800', color: '#ffffff' },
  totalAmt: { fontSize: 17, fontWeight: '900', color: colors.primaryLight },
});
