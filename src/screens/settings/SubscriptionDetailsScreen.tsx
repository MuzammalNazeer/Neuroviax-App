import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';

export const SubscriptionDetailsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Subscription Details" subtitle="Active Plan & Usage Quotas" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <View>
              <Text style={styles.lbl}>ACTIVE TIER</Text>
              <Text style={styles.plan}>{user?.plan || 'ENTERPRISE'}</Text>
            </View>
            <Badge label="ACTIVE" variant="success" size="sm" />
          </View>
          <View style={styles.row}><Text style={styles.k}>Renewal Cycle</Text><Text style={styles.v}>Monthly (Auto-Renew)</Text></View>
          <View style={styles.row}><Text style={styles.k}>Next Billing Date</Text><Text style={styles.v}>Dec 28, 2026</Text></View>
          <View style={styles.row}><Text style={styles.k}>AI Token Quota</Text><Text style={[styles.v, { color: colors.primaryLight }]}>Unlimited</Text></View>
        </Card>

        <Button title="Compare / Change Plan" variant="primary" size="lg" onPress={() => navigation.navigate('Subscription')} style={{ marginBottom: 10 }} />
        <Button title="View Billing History" variant="secondary" size="md" onPress={() => navigation.navigate('BillingHistory')} style={{ marginBottom: 10 }} />
        <Button title="Payment & Billing Methods" variant="outline" size="md" onPress={() => navigation.navigate('BillingMethods')} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 18, marginBottom: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 12 },
  lbl: { fontSize: 11, fontWeight: '800', color: colors.textSecondary, letterSpacing: 1 },
  plan: { fontSize: 24, fontWeight: '900', color: colors.primaryLight, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  k: { fontSize: 13, color: colors.textSecondary },
  v: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
});
