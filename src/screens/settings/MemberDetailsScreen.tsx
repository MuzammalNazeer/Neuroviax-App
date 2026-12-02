import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const MemberDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const member = route?.params?.member || {
    name: 'Muzammal Nazeer',
    email: 'nazeermuzammal174@gmail.com',
    role: 'Super Admin',
    branch: 'Main Branch — HQ',
    status: 'ACTIVE',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Member Details" subtitle={member.role} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{member.name}</Text>
              <Text style={styles.email}>{member.email}</Text>
            </View>
            <Badge label={member.status} variant="success" size="sm" />
          </View>
          <View style={styles.row}><Text style={styles.lbl}>Role</Text><Text style={styles.val}>{member.role}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Assigned Branch</Text><Text style={styles.val}>{member.branch}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>2FA Security</Text><Text style={[styles.val, { color: colors.primaryLight }]}>Enabled</Text></View>
        </Card>
        <Button title="Manage Role & Permissions" variant="primary" size="lg" onPress={() => navigation.navigate('RolesPermissions')} style={{ marginBottom: 10 }} />
        <Button title="Suspend Access" variant="danger" size="md" onPress={() => showAlert('Access Updated', `${member.name} access status updated.`)} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 12 },
  name: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  email: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  lbl: { fontSize: 13, color: colors.textSecondary },
  val: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
});
