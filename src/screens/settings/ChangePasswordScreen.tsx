import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const ChangePasswordScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [current, setCurrent] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleUpdate = () => {
    if (!current || newPass.length < 8) {
      showAlert('Invalid Input', 'Enter current password and a new password (min 8 characters).');
      return;
    }
    if (newPass !== confirm) {
      showAlert('Mismatch', 'New passwords do not match.');
      return;
    }
    showAlert('Password Updated', 'Your account password has been changed securely.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Change Password" subtitle="Update Security Credentials" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Current Password" value={current} onChangeText={setCurrent} isPassword icon="lock-closed-outline" />
        <Input label="New Password (min 8 chars)" value={newPass} onChangeText={setNewPass} isPassword icon="key-outline" />
        <Input label="Confirm New Password" value={confirm} onChangeText={setConfirm} isPassword icon="shield-checkmark-outline" />
        <Button title="Update Password" variant="primary" size="lg" onPress={handleUpdate} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
