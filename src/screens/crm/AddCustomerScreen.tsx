import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const AddCustomerScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [segment, setSegment] = useState('Loyal');

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      showAlert('Required', 'Please enter customer name and email.');
      return;
    }
    showAlert('Customer Added', `${name} added to CRM directory.`, [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Add Customer" subtitle="New CRM Contact" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Customer / Company Name *" placeholder="e.g. Solaris Energy" value={name} onChangeText={setName} icon="person-outline" />
        <Input label="Email *" placeholder="e.g. procurement@solaris.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon="mail-outline" />
        <Input label="Phone" placeholder="+1 555 019 2834" value={phone} onChangeText={setPhone} keyboardType="phone-pad" icon="call-outline" />
        <Input label="CRM Segment" value={segment} onChangeText={setSegment} icon="ribbon-outline" />
        <Button title="Save Customer Profile" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
