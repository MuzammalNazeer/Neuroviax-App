import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const AddExpenseScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Operations');
  const [amount, setAmount] = useState('');
  const [vendor, setVendor] = useState('');

  const handleSave = () => {
    if (!title.trim() || !amount.trim()) {
      showAlert('Required', 'Please enter expense title and amount.');
      return;
    }
    showAlert('Expense Logged', `"${title}" ($${amount}) saved under ${category}.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Add Expense" subtitle="Log Operating Cost" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Expense Description *" placeholder="e.g. Cloud Server Hosting" value={title} onChangeText={setTitle} icon="document-text-outline" />
        <Input label="Category" value={category} onChangeText={setCategory} icon="folder-outline" />
        <Input label="Amount ($) *" placeholder="0.00" value={amount} onChangeText={setAmount} keyboardType="numeric" icon="cash-outline" />
        <Input label="Vendor / Payee" placeholder="e.g. AWS / Google Cloud" value={vendor} onChangeText={setVendor} icon="business-outline" />
        <Button title="Save Expense Entry" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
