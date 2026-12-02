import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const AddSupplierScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [email, setEmail] = useState('');
  const [leadTime, setLeadTime] = useState('7 Days');

  const handleSave = () => {
    if (!name.trim()) {
      showAlert('Required', 'Please enter supplier name.');
      return;
    }
    showAlert('Supplier Added', `${name} added to vendor directory.`, [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Add Supplier" subtitle="Onboard New Vendor" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Vendor Name *" placeholder="e.g. Apex Semiconductor" value={name} onChangeText={setName} icon="business-outline" />
        <Input label="Supply Category" placeholder="e.g. Edge Hardware" value={category} onChangeText={setCategory} icon="folder-outline" />
        <Input label="Contact Email" placeholder="orders@vendor.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon="mail-outline" />
        <Input label="Average Lead Time" value={leadTime} onChangeText={setLeadTime} icon="time-outline" />
        <Button title="Save Supplier" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
