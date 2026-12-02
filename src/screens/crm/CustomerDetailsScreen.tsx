import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { MOCK_CUSTOMERS } from '../../services/mockData';

export const CustomerDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const customer = route?.params?.customer || MOCK_CUSTOMERS[0];
  const links = [
    { label: 'Purchase History', route: 'CustomerPurchaseHistory', icon: 'cart-outline', color: colors.primary },
    { label: 'Lifetime Value', route: 'CustomerLifetimeValue', icon: 'trending-up-outline', color: colors.secondaryLight },
    { label: 'Activity Feed', route: 'CustomerActivity', icon: 'pulse-outline', color: '#f59e0b' },
    { label: 'Feedback', route: 'CustomerFeedback', icon: 'chatbubble-outline', color: '#a78bfa' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Customer Details"
        subtitle={customer.segment}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'create-outline', onPress: () => navigation.navigate('EditCustomer', { customer }) }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.hero} variant="glowing">
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{customer.name}</Text>
              <Text style={styles.email}>{customer.email} • {customer.phone}</Text>
            </View>
            <Badge label={customer.segment.toUpperCase()} variant="success" size="sm" />
          </View>
          <View style={styles.metrics}>
            <View style={styles.mBox}><Text style={styles.mLbl}>Total Spent</Text><Text style={styles.mVal}>${customer.totalSpent.toLocaleString()}</Text></View>
            <View style={styles.mBox}><Text style={styles.mLbl}>Orders</Text><Text style={styles.mVal}>{customer.ordersCount}</Text></View>
            <View style={styles.mBox}><Text style={styles.mLbl}>Last Order</Text><Text style={styles.mVal}>{customer.lastPurchase}</Text></View>
          </View>
        </Card>

        <View style={styles.grid}>
          {links.map((l) => (
            <TouchableOpacity key={l.route} style={styles.cardBtn} onPress={() => navigation.navigate(l.route, { customer })}>
              <View style={[styles.iconBox, { backgroundColor: `${l.color}20` }]}>
                <Ionicons name={l.icon as any} size={20} color={l.color} />
              </View>
              <Text style={styles.lbl}>{l.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button title="Edit Customer Profile" variant="primary" size="lg" icon="create-outline" onPress={() => navigation.navigate('EditCustomer', { customer })} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  hero: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
  name: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  email: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  metrics: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  mBox: { flex: 1, alignItems: 'center' },
  mLbl: { fontSize: 11, color: colors.textMuted },
  mVal: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cardBtn: { width: '48%', minWidth: 130, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 14, alignItems: 'center' },
  iconBox: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  lbl: { fontSize: 12, fontWeight: '700', color: '#ffffff' },
});
