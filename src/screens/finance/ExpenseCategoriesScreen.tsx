import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const EXPENSE_CATS = [
  { id: 'ec1', name: 'Operations & Logistics', budget: '$15,000', spent: '$9,850', pct: 66 },
  { id: 'ec2', name: 'Payroll & Benefits', budget: '$25,000', spent: '$22,400', pct: 90 },
  { id: 'ec3', name: 'Cloud & AI Infrastructure', budget: '$6,000', spent: '$4,120', pct: 69 },
  { id: 'ec4', name: 'Marketing & Growth', budget: '$5,000', spent: '$3,450', pct: 69 },
];

export const ExpenseCategoriesScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Expense Categories" subtitle="Budget Allocation & Utilization" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={EXPENSE_CATS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>Spent: {item.spent} / {item.budget}</Text>
            </View>
            <Badge label={`${item.pct}% USED`} variant={item.pct > 85 ? 'warning' : 'success'} size="sm" />
          </View>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${item.pct}%`, backgroundColor: item.pct > 85 ? colors.warning : colors.primary }]} />
          </View>
        </Card>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  barBg: { height: 6, backgroundColor: colors.cardBgElevated, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
});
