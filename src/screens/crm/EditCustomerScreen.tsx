import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { MOCK_CUSTOMERS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const EditCustomerScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const customer = route?.params?.customer || MOCK_CUSTOMERS[0];
  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [segment, setSegment] = useState(customer.segment);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Edit Customer" subtitle={customer.name} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Customer Name" value={name} onChangeText={setName} icon="person-outline" />
        <Input label="Email" value={email} onChangeText={setEmail} icon="mail-outline" />
        <Input label="Phone" value={phone} onChangeText={setPhone} icon="call-outline" />
        <Input label="Segment" value={segment} onChangeText={setSegment} icon="ribbon-outline" />
        <Button title="Save Customer Changes" variant="primary" size="lg" onPress={() => showAlert('Updated', `${name} profile saved.`, [{ text: 'OK', onPress: () => navigation.goBack() }])} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
