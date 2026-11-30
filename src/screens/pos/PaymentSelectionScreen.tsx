import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const METHODS = [
  { id: 'card', label: 'Credit / Debit Card (Stripe POS)', icon: 'card-outline', color: colors.primary },
  { id: 'cash', label: 'Cash Drawer Payment', icon: 'cash-outline', color: '#10b981' },
  { id: 'bank', label: 'Enterprise Wire / IBAN', icon: 'business-outline', color: colors.secondaryLight },
  { id: 'wallet', label: 'Digital Wallet / QR Pay', icon: 'qr-code-outline', color: '#f59e0b' },
];

export const PaymentSelectionScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const total = route?.params?.total || 645.84;
  const [selected, setSelected] = useState('card');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payment Selection" subtitle={`Total Due: $${total.toFixed(2)}`} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {METHODS.map((m) => (
          <TouchableOpacity key={m.id} activeOpacity={0.8} onPress={() => setSelected(m.id)}>
            <Card style={[styles.card, selected === m.id && styles.selectedCard]}>
              <View style={styles.row}>
                <View style={[styles.iconBox, { backgroundColor: `${m.color}20` }]}>
                  <Ionicons name={m.icon as any} size={22} color={m.color} />
                </View>
                <Text style={styles.lbl}>{m.label}</Text>
                <Ionicons name={selected === m.id ? 'radio-button-on' : 'radio-button-off'} size={20} color={selected === m.id ? colors.primary : colors.textMuted} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        <Button
          title={`Pay $${total.toFixed(2)} Now`}
          variant="primary"
          size="lg"
          icon="shield-checkmark-outline"
          onPress={() => navigation.navigate('PaymentProcessing', { total, method: selected })}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  selectedCard: { borderColor: colors.primary, backgroundColor: 'rgba(16,185,129,0.08)' },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  lbl: { flex: 1, fontSize: 14, fontWeight: '700', color: '#ffffff' },
});
