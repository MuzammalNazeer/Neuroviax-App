import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const BillingMethodsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [cards, setCards] = useState([
    { id: 'c1', brand: 'Visa Corporate', last4: '4242', exp: '08/29', primary: true },
    { id: 'c2', brand: 'Mastercard Treasury', last4: '8819', exp: '11/27', primary: false },
  ]);

  const addCard = () => {
    const next = { id: `c_${Date.now()}`, brand: 'Visa Business', last4: String(Math.floor(1000 + Math.random() * 9000)), exp: '12/30', primary: false };
    setCards([...cards, next]);
    showAlert('Card Added', `Added ${next.brand} ending in ${next.last4}.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payment & Billing Methods" subtitle="Stripe Saved Cards & Autopay" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListFooterComponent={<Button title="Add New Billing Card" variant="primary" size="lg" icon="add-circle-outline" onPress={addCard} style={{ marginTop: 12 }} />}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={styles.iconBox}>
                <Ionicons name="card-outline" size={22} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.brand}>{item.brand} •••• {item.last4}</Text>
                <Text style={styles.exp}>Expires {item.exp}</Text>
              </View>
              {item.primary ? <Badge label="DEFAULT" variant="success" size="sm" /> : null}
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
  iconBox: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  brand: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  exp: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
