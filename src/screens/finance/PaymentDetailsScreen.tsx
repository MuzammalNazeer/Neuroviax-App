import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const PaymentDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const txn = route?.params?.txn || {
    ref: 'PAY-99412',
    customer: 'Solaris Energy Global',
    amount: 4250,
    method: 'Stripe Card',
    status: 'SETTLED',
    date: 'Today, 11:20 AM',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payment Details" subtitle={txn.ref} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <View>
              <Text style={styles.ref}>{txn.ref}</Text>
              <Text style={styles.cust}>{txn.customer}</Text>
            </View>
            <Badge label={txn.status} variant={txn.status === 'SETTLED' ? 'success' : 'warning'} size="sm" />
          </View>
          <View style={styles.row}><Text style={styles.lbl}>Amount</Text><Text style={styles.amt}>${txn.amount.toLocaleString()}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Method</Text><Text style={styles.val}>{txn.method}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Timestamp</Text><Text style={styles.val}>{txn.date}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Gateway Fee</Text><Text style={styles.val}>$123.55</Text></View>
        </Card>
        <Button title="Download Payment Receipt" variant="primary" size="lg" icon="download-outline" onPress={() => showAlert('Receipt Exported', `PDF receipt for ${txn.ref} downloaded.`)} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 12 },
  ref: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  cust: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  lbl: { fontSize: 13, color: colors.textSecondary },
  val: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  amt: { fontSize: 18, fontWeight: '900', color: colors.primaryLight },
});
