import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { MOCK_EXPENSES } from '../../services/mockData';

export const ExpenseDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const expense = route?.params?.expense || MOCK_EXPENSES[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Expense Details" subtitle={expense.category} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{expense.title}</Text>
              <Text style={styles.cat}>{expense.category} • {expense.date}</Text>
            </View>
            <Badge label={expense.status.toUpperCase()} variant={expense.status === 'paid' ? 'success' : 'warning'} size="sm" />
          </View>
          <View style={styles.row}><Text style={styles.lbl}>Amount</Text><Text style={styles.amt}>-${expense.amount.toFixed(2)}</Text></View>
          <View style={styles.row}><Text style={styles.lbl}>Ledger Status</Text><Text style={styles.val}>Audited & Reconciled</Text></View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 12 },
  title: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  cat: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  lbl: { fontSize: 13, color: colors.textSecondary },
  val: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  amt: { fontSize: 18, fontWeight: '900', color: '#f87171' },
});
