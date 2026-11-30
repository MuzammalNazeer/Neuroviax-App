import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_ORDERS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const ReturnRefundScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const order = route?.params?.order || MOCK_ORDERS[0];
  const [amount, setAmount] = useState(String(order.totalAmount || '249.00'));
  const [reason, setReason] = useState('Defective unit / RMA return');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Return & Refund" subtitle={order.orderNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Order Reference" value={order.orderNumber} editable={false} icon="receipt-outline" />
        <Input label="Refund Amount ($)" value={amount} onChangeText={setAmount} keyboardType="numeric" icon="cash-outline" />
        <Input label="Return Reason" value={reason} onChangeText={setReason} icon="return-down-back-outline" />
        <Button
          title={`Process Refund ($${amount})`}
          variant="primary"
          size="lg"
          icon="checkmark-circle-outline"
          onPress={() => showAlert('Refund Processed', `$${amount} refunded for ${order.orderNumber}.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
          style={{ marginTop: 14 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
