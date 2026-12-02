import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const ACCOUNTS = [
  { id: 'ba1', bank: 'Silicon Commercial Bank', account: '**** 4821', type: 'Operating Checking', balance: '$142,800.00', status: 'PRIMARY' },
  { id: 'ba2', bank: 'Meezan Corporate Treasury', account: '**** 9104', type: 'Payroll & Reserves', balance: '$84,500.00', status: 'CONNECTED' },
  { id: 'ba3', bank: 'Stripe Payout Clearing', account: '**** 3309', type: 'Merchant Settlement', balance: '$16,420.00', status: 'SYNCED' },
];

export const BankAccountsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Bank Accounts" subtitle="Connected Treasury & Checking" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={ACCOUNTS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('BankTransactions')}>
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={styles.iconBox}>
                <Ionicons name="business-outline" size={22} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.bank}>{item.bank}</Text>
                <Text style={styles.sub}>{item.type} • {item.account}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.bal}>{item.balance}</Text>
                <Badge label={item.status} variant="success" size="sm" />
              </View>
            </View>
          </Card>
        </TouchableOpacity>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  bank: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  bal: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginBottom: 4 },
});
