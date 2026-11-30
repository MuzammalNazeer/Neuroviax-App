import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const CheckoutScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const subtotal = route?.params?.subtotal || 598.0;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Checkout" subtitle="Review Order & Payment" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => navigation.navigate('CustomerSelection')}>
          <Card style={styles.card}>
            <View style={styles.row}>
              <Ionicons name="person-circle-outline" size={24} color={colors.primary} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.lbl}>Customer</Text>
                <Text style={styles.val}>Walk-in / Enterprise Client (Tap to change)</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </View>
          </Card>
        </TouchableOpacity>

        <Card style={styles.card} variant="glowing">
          <Text style={styles.secTitle}>ORDER SUMMARY</Text>
          <View style={styles.sumRow}><Text style={styles.sumLbl}>Subtotal</Text><Text style={styles.sumVal}>${subtotal.toFixed(2)}</Text></View>
          <View style={styles.sumRow}><Text style={styles.sumLbl}>Tax (8%)</Text><Text style={styles.sumVal}>${tax.toFixed(2)}</Text></View>
          <View style={[styles.sumRow, styles.totalRow]}>
            <Text style={styles.grandLbl}>Amount Due</Text>
            <Text style={styles.grandVal}>${total.toFixed(2)}</Text>
          </View>
        </Card>

        <Button
          title="Select Payment Method"
          variant="primary"
          size="lg"
          icon="card-outline"
          iconPosition="right"
          onPress={() => navigation.navigate('PaymentSelection', { total })}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16, marginBottom: 14 },
  row: { flexDirection: 'row', alignItems: 'center' },
  lbl: { fontSize: 11, color: colors.textMuted, textTransform: 'uppercase' },
  val: { fontSize: 14, fontWeight: '700', color: '#ffffff', marginTop: 2 },
  secTitle: { fontSize: 11, fontWeight: '800', color: colors.textMuted, letterSpacing: 1, marginBottom: 12 },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  sumLbl: { fontSize: 13, color: colors.textSecondary },
  sumVal: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 10, marginTop: 4 },
  grandLbl: { fontSize: 16, fontWeight: '800', color: '#ffffff' },
  grandVal: { fontSize: 20, fontWeight: '900', color: colors.primaryLight },
});
