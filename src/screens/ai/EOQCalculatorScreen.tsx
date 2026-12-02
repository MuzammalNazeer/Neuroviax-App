import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';

export const EOQCalculatorScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [annualDemand, setAnnualDemand] = useState('2400');
  const [orderCost, setOrderCost] = useState('85');
  const [holdingCost, setHoldingCost] = useState('12');

  const D = parseFloat(annualDemand) || 0;
  const S = parseFloat(orderCost) || 0;
  const H = parseFloat(holdingCost) || 1;
  const eoq = Math.round(Math.sqrt((2 * D * S) / H));

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="EOQ Calculator" subtitle="Economic Order Quantity Optimizer" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.resultCard} variant="glowing">
          <Text style={styles.lbl}>OPTIMAL ORDER QUANTITY (EOQ)</Text>
          <Text style={styles.val}>{eoq} Units / Order</Text>
          <Text style={styles.sub}>Minimizes combined ordering and warehouse holding costs</Text>
        </Card>
        <Input label="Annual Demand (Units)" value={annualDemand} onChangeText={setAnnualDemand} keyboardType="numeric" icon="cube-outline" />
        <Input label="Fixed Ordering Cost ($ / PO)" value={orderCost} onChangeText={setOrderCost} keyboardType="numeric" icon="document-text-outline" />
        <Input label="Annual Holding Cost ($ / Unit)" value={holdingCost} onChangeText={setHoldingCost} keyboardType="numeric" icon="cash-outline" />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  resultCard: { padding: 18, marginBottom: 18, alignItems: 'center' },
  lbl: { fontSize: 11, fontWeight: '800', color: colors.textSecondary, letterSpacing: 1 },
  val: { fontSize: 28, fontWeight: '900', color: colors.primaryLight, marginTop: 4 },
  sub: { fontSize: 12, color: colors.textMuted, marginTop: 4, textAlign: 'center' },
});
