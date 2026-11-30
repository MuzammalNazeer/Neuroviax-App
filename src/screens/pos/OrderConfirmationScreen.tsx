import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const OrderConfirmationScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const total = route?.params?.total || 645.84;
  const orderNumber = route?.params?.orderNumber || 'ORD-4912';

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Order Confirmation" subtitle={orderNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.iconBox}>
            <Ionicons name="checkmark-circle" size={56} color={colors.primary} />
          </View>
          <Text style={styles.title}>Order Confirmed!</Text>
          <Text style={styles.sub}>Transaction {orderNumber} settled for ${total.toFixed(2)}</Text>
        </View>

        <Card style={styles.card} variant="glowing">
          <View style={styles.row}><Text style={styles.lbl}>Order Reference</Text><Text style={styles.val}>{orderNumber}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Total Paid</Text><Text style={[styles.val, { color: colors.primaryLight }]}>${total.toFixed(2)}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Inventory Sync</Text><Text style={styles.val}>Deducted Automatically</Text></View>
        </Card>

        <Button title="View Digital Receipt" variant="primary" size="lg" icon="receipt-outline" onPress={() => navigation.navigate('DigitalReceipt', { total, orderNumber })} style={{ marginBottom: 12 }} />
        <Button title="Back to POS Terminal" variant="secondary" size="md" onPress={() => navigation.navigate('POSDashboard')} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  hero: { alignItems: 'center', marginVertical: 20 },
  iconBox: { width: 84, height: 84, borderRadius: 42, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  title: { fontSize: 24, fontWeight: '800', color: '#ffffff' },
  sub: { fontSize: 13, color: colors.textSecondary, marginTop: 6 },
  card: { padding: 16, marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  lbl: { fontSize: 13, color: colors.textSecondary },
  val: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
});
