import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const EditCartItemScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const item = route?.params?.item || { name: 'AI Gateway Controller V2', qty: 2, price: 249 };
  const [qty, setQty] = useState(String(item.qty));
  const [notes, setNotes] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Edit Cart Item" subtitle={item.name} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Quantity" value={qty} onChangeText={setQty} keyboardType="numeric" icon="layers-outline" />
        <Input label="Unit Price ($)" value={String(item.price)} editable={false} icon="cash-outline" />
        <Input label="Line Item Notes" placeholder="Special instructions..." value={notes} onChangeText={setNotes} icon="document-text-outline" />
        <Button
          title="Update Cart Item"
          variant="primary"
          size="lg"
          onPress={() => showAlert('Cart Updated', `${item.name} quantity updated to ${qty}.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
          style={{ marginTop: 12 }}
        />
        <Button
          title="Remove from Cart"
          variant="danger"
          size="md"
          onPress={() => showAlert('Removed', `${item.name} removed from cart.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
