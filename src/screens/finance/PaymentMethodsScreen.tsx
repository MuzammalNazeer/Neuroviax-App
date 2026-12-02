import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';

export const PaymentMethodsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [methods, setMethods] = useState([
    { id: 'pm1', name: 'Stripe Enterprise Gateway', type: 'Credit / Debit Cards', enabled: true, icon: 'card-outline' },
    { id: 'pm2', name: 'Cash Drawer (POS)', type: 'In-Store Physical Cash', enabled: true, icon: 'cash-outline' },
    { id: 'pm3', name: 'IBAN / Wire Transfer', type: 'B2B Bank Settlement', enabled: true, icon: 'business-outline' },
    { id: 'pm4', name: 'QR / Digital Wallet', type: 'Instant Mobile Pay', enabled: false, icon: 'qr-code-outline' },
  ]);

  const toggle = (id: string) => {
    setMethods((prev) => prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payment Methods" subtitle="Configured Acceptance Channels" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={methods}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={styles.iconBox}>
                <Ionicons name={item.icon as any} size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.type}>{item.type}</Text>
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
  iconBox: { width: 40, height: 40, borderRadius: 10, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  type: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
