import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { showAlert } from '../../utils/alert';

export const BusinessSettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, updateUser } = useAuth();
  const [bizName, setBizName] = useState(user?.businessName || 'Neuroviax AI Labs');
  const [industry, setIndustry] = useState('Enterprise Retail & AI Hardware');
  const [currency, setCurrency] = useState('USD ($)');
  const [timezone, setTimezone] = useState('UTC+05:00 (PKT)');

  const handleSave = () => {
    updateUser({ businessName: bizName });
    showAlert('Saved', 'Business settings updated.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Business Settings" subtitle="Organization & Localization" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Business Name" value={bizName} onChangeText={setBizName} icon="business-outline" />
        <Input label="Industry" value={industry} onChangeText={setIndustry} icon="briefcase-outline" />
        <Input label="Primary Currency" value={currency} onChangeText={setCurrency} icon="cash-outline" />
        <Input label="Timezone" value={timezone} onChangeText={setTimezone} icon="time-outline" />
        <Button title="Save Business Settings" variant="primary" size="lg" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
