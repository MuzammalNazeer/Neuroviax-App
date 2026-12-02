import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { showAlert } from '../../utils/alert';

export const EditProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [role, setRole] = useState(user?.role || 'Business Owner');

  const handleSave = () => {
    if (!name.trim()) {
      showAlert('Required', 'Full name is required.');
      return;
    }
    updateUser({ name, email, role });
    showAlert('Profile Updated', 'Your personal profile has been updated.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Edit Profile" subtitle="Update Personal Credentials" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Full Name" value={name} onChangeText={setName} icon="person-outline" />
        <Input label="Email Address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon="mail-outline" />
        <Input label="Role" value={role} editable={false} icon="shield-outline" />
        <Button title="Save Profile" variant="primary" size="lg" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
