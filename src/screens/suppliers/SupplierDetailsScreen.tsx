import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const SupplierDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const supplier = route?.params?.supplier || { name: 'Apex Semiconductor Supply', category: 'Edge Silicon', leadTime: '5 Days', rating: 4.9, reliability: 99 };
  const links = [
    { label: 'Performance', route: 'SupplierPerformance', icon: 'analytics-outline', color: colors.primary },
    { label: 'Purchase History', route: 'SupplierPurchaseHistory', icon: 'cart-outline', color: colors.secondaryLight },
    { label: 'Payment History', route: 'SupplierPaymentHistory', icon: 'cash-outline', color: '#f59e0b' },
    { label: 'SLA Monitoring', route: 'SupplierSLAMonitoring', icon: 'shield-checkmark-outline', color: '#a78bfa' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Supplier Details"
        subtitle={supplier.category}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'create-outline', onPress: () => navigation.navigate('EditSupplier', { supplier }) }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.hero} variant="glowing">
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{supplier.name}</Text>
              <Text style={styles.sub}>Lead Time: {supplier.leadTime}</Text>
            </View>
            <Badge label={`${supplier.rating} ★`} variant="success" size="sm" />
          </View>
          <View style={styles.metrics}>
            <View style={styles.mBox}><Text style={styles.mLbl}>Reliability</Text><Text style={styles.mVal}>{supplier.reliability}%</Text></View>
            <View style={styles.mBox}><Text style={styles.mLbl}>Total POs</Text><Text style={styles.mVal}>28</Text></View>
            <View style={styles.mBox}><Text style={styles.mLbl}>On-Time</Text><Text style={[styles.mVal, { color: colors.primaryLight }]}>99%</Text></View>
          </View>
        </Card>

        <View style={styles.grid}>
          {links.map((l) => (
            <TouchableOpacity key={l.route} style={styles.cardBtn} onPress={() => navigation.navigate(l.route, { supplier })}>
              <View style={[styles.iconBox, { backgroundColor: `${l.color}20` }]}>
                <Ionicons name={l.icon as any} size={20} color={l.color} />
              </View>
              <Text style={styles.lbl}>{l.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button title="Create Purchase Order" variant="primary" size="lg" onPress={() => navigation.navigate('CreatePurchaseOrder')} style={{ marginTop: 12 }} />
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
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  metrics: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  mBox: { flex: 1, alignItems: 'center' },
  mLbl: { fontSize: 11, color: colors.textMuted },
  mVal: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cardBtn: { width: '48%', minWidth: 130, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 12, padding: 14, alignItems: 'center' },
  iconBox: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  lbl: { fontSize: 12, fontWeight: '700', color: '#ffffff' },
});
