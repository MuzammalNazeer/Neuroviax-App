import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const EditSupplierScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const supplier = route?.params?.supplier || { name: 'Apex Semiconductor Supply', category: 'Edge Silicon', leadTime: '5 Days' };
  const [name, setName] = useState(supplier.name);
  const [category, setCategory] = useState(supplier.category || 'Hardware');
  const [leadTime, setLeadTime] = useState(supplier.leadTime || '5 Days');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Edit Supplier" subtitle={supplier.name} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Vendor Name" value={name} onChangeText={setName} icon="business-outline" />
        <Input label="Category" value={category} onChangeText={setCategory} icon="folder-outline" />
        <Input label="Lead Time" value={leadTime} onChangeText={setLeadTime} icon="time-outline" />
        <Button title="Save Changes" variant="primary" size="lg" onPress={() => showAlert('Updated', `${name} details saved.`, [{ text: 'OK', onPress: () => navigation.goBack() }])} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
