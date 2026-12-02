import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Switch } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const SecuritySettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [twoFA, setTwoFA] = useState(true);
  const [biometric, setBiometric] = useState(true);
  const [sessionAlerts, setSessionAlerts] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Security Settings" subtitle="MFA, Biometrics & Session Guard" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {[
          { label: 'Two-Factor OTP Authentication', sub: 'Require 6-digit email OTP on sensitive changes', val: twoFA, set: setTwoFA },
          { label: 'Biometric Cockpit Unlock', sub: 'Use FaceID / Fingerprint on mobile devices', val: biometric, set: setBiometric },
          { label: 'New Login Session Alerts', sub: 'Notify immediately on unrecognized device sign-in', val: sessionAlerts, set: setSessionAlerts },
        ].map((item, idx) => (
          <Card key={idx} style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.lbl}>{item.label}</Text>
                <Text style={styles.sub}>{item.sub}</Text>
              </View>
              <Switch value={item.val} onValueChange={item.set} trackColor={{ true: colors.primary, false: colors.cardBgElevated }} />
            </View>
          </Card>
        ))}

        <Button
          title="Change Account Password"
          variant="primary"
          size="lg"
          icon="key-outline"
          onPress={() => navigation.navigate('ChangePassword')}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  lbl: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
