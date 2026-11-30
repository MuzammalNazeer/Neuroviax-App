import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_ORDERS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const CancelOrderScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const order = route?.params?.order || MOCK_ORDERS[0];
  const [reason, setReason] = useState('Customer requested cancellation before dispatch');

  const handleCancel = () => {
    showAlert('Order Cancelled', `${order.orderNumber} has been cancelled and stock restored.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Cancel Order" subtitle={order.orderNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Order Reference" value={order.orderNumber} editable={false} icon="cart-outline" />
        <Input label="Cancellation Reason" value={reason} onChangeText={setReason} icon="document-text-outline" />
        <Button title="Confirm Order Cancellation" variant="danger" size="lg" icon="close-circle-outline" onPress={handleCancel} style={{ marginTop: 14 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
