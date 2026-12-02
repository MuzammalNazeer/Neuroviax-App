import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const InviteTeamMemberScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Operations Manager');
  const [branch, setBranch] = useState('Main Branch — HQ');

  const handleInvite = () => {
    if (!name.trim() || !email.trim()) {
      showAlert('Required', 'Please enter member name and corporate email.');
      return;
    }
    showAlert('Invitation Sent', `Invited ${name} (${email}) as ${role}.`, [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Invite Team Member" subtitle="Grant Role-Based Workspace Access" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Full Name *" placeholder="e.g. Ayesha Tariq" value={name} onChangeText={setName} icon="person-outline" />
        <Input label="Work Email *" placeholder="e.g. ayesha@company.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon="mail-outline" />
        <Input label="Assigned Role" value={role} onChangeText={setRole} icon="shield-outline" />
        <Input label="Assigned Branch" value={branch} onChangeText={setBranch} icon="business-outline" />
        <Button title="Send Workspace Invitation" variant="primary" size="lg" icon="send-outline" onPress={handleInvite} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
