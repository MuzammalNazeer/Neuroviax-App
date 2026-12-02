import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Switch } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';

export const RolesPermissionsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [perms, setPerms] = useState([
    { id: 'p1', role: 'Owner / Super Admin', desc: 'Full ERP, Billing, AI & Admin Cockpit access', enabled: true },
    { id: 'p2', role: 'Warehouse Manager', desc: 'Inventory, Stock Transfers, GRN & Audits', enabled: true },
    { id: 'p3', role: 'POS Cashier', desc: 'POS Terminal, Cart, Checkout & Digital Receipts', enabled: true },
    { id: 'p4', role: 'Finance Analyst', desc: 'P&L, Bank Feed, Expenses & Tax Reports', enabled: true },
  ]);

  const toggle = (id: string) => {
    setPerms((prev) => prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Roles & Permissions" subtitle="RBAC Access Control Matrix" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={perms}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.role}>{item.role}</Text>
                <Text style={styles.desc}>{item.desc}</Text>
              </View>
              <Switch value={item.enabled} onValueChange={() => toggle(item.id)} trackColor={{ true: colors.primary, false: colors.cardBgElevated }} />
            </View>
          </Card>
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
  role: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  desc: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
