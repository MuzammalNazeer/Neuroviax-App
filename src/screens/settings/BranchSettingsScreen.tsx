import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView, Switch, View, Text } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const BranchSettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [branchName, setBranchName] = useState('Main Branch — HQ');
  const [address, setAddress] = useState('Business District, Lahore');
  const [posEnabled, setPosEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Branch Settings" subtitle="Facility & POS Terminal Config" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Branch Name" value={branchName} onChangeText={setBranchName} icon="storefront-outline" />
        <Input label="Location Address" value={address} onChangeText={setAddress} icon="location-outline" />
        <Card style={styles.switchCard}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.lbl}>Enable POS Register Sync</Text>
              <Text style={styles.sub}>Sync in-store POS checkout directly with warehouse stock</Text>
            </View>
            <Switch value={posEnabled} onValueChange={setPosEnabled} trackColor={{ true: colors.primary, false: colors.cardBgElevated }} />
          </View>
        </Card>
        <Button title="Save Branch Settings" variant="primary" size="lg" onPress={() => showAlert('Saved', `${branchName} configuration updated.`, [{ text: 'OK', onPress: () => navigation.goBack() }])} style={{ marginTop: 14 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  switchCard: { padding: 14, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center' },
  lbl: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
