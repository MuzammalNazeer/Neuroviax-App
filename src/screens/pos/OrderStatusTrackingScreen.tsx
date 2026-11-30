import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { MOCK_ORDERS } from '../../services/mockData';

export const OrderStatusTrackingScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const order = route?.params?.order || MOCK_ORDERS[0];
  const steps = [
    { title: 'Order Placed & Verified', time: 'Nov 24, 10:15 AM', done: true },
    { title: 'Payment Settled', time: 'Nov 24, 10:16 AM', done: true },
    { title: 'Warehouse Packed & Dispatched', time: 'Nov 24, 02:30 PM', done: true },
    { title: 'Delivered to Customer', time: 'Nov 25, 11:05 AM', done: order.status === 'completed' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Order Status Tracking" subtitle={order.orderNumber} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          {steps.map((s, idx) => (
            <View key={idx} style={styles.stepRow}>
              <View style={[styles.dot, s.done && styles.dotDone]}>
                <Ionicons name={s.done ? 'checkmark' : 'time-outline'} size={14} color={s.done ? '#090d16' : colors.textMuted} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[styles.title, s.done && { color: '#ffffff' }]}>{s.title}</Text>
                <Text style={styles.time}>{s.time}</Text>
              </View>
            </View>
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16 },
  stepRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  dot: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.cardBgElevated, justifyContent: 'center', alignItems: 'center' },
  dotDone: { backgroundColor: colors.primary },
  title: { fontSize: 14, fontWeight: '700', color: colors.textSecondary },
  time: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});
