import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';

export const PaymentProcessingScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const total = route?.params?.total || 645.84;
  const method = route?.params?.method || 'card';

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('OrderConfirmation', { total, method, orderNumber: `ORD-${Math.floor(1000 + Math.random() * 9000)}` });
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payment Processing" subtitle="Securing Transaction" showBack onBack={() => navigation.goBack()} />
      <View style={styles.center}>
        <View style={styles.circle}>
          <Ionicons name="shield-checkmark" size={44} color={colors.primary} />
        </View>
        <ActivityIndicator size="large" color={colors.primary} style={{ marginVertical: 20 }} />
        <Text style={styles.title}>Authorizing ${total.toFixed(2)}...</Text>
        <Text style={styles.sub}>Verifying {method.toUpperCase()} settlement via encrypted gateway</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  circle: { width: 88, height: 88, borderRadius: 44, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '800', color: '#ffffff' },
  sub: { fontSize: 13, color: colors.textSecondary, marginTop: 8, textAlign: 'center' },
});
