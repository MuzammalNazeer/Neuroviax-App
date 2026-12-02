import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const MEMBERS = [
  { id: 'm1', name: 'Muzammal Nazeer', email: 'nazeermuzammal174@gmail.com', role: 'Super Admin', branch: 'Main Branch — HQ', status: 'ACTIVE' },
  { id: 'm2', name: 'Bilal Ahmed', email: 'bilal@neuroviax.ai', role: 'Warehouse Manager', branch: 'Central Fulfillment Hub', status: 'ACTIVE' },
  { id: 'm3', name: 'Sara Khan', email: 'sara@neuroviax.ai', role: 'Finance Analyst', branch: 'Main Branch — HQ', status: 'ACTIVE' },
];

export const TeamMembersScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [members] = useState(MEMBERS);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Team Members"
        subtitle={`${members.length} Active Staff Accounts`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'person-add-outline', onPress: () => navigation.navigate('InviteTeamMember') }}
      />
      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('MemberDetails', { member: item })}>
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.sub}>{item.email} • {item.branch}</Text>
                </View>
                <Badge label={item.role.toUpperCase()} variant="success" size="sm" />
              </View>
            </Card>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
