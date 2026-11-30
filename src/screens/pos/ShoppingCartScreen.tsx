import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const ShoppingCartScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const [cart, setCart] = useState([
    { id: '1', name: MOCK_PRODUCTS[0].name, sku: MOCK_PRODUCTS[0].sku, price: MOCK_PRODUCTS[0].price, qty: 2 },
    { id: '2', name: MOCK_PRODUCTS[1].name, sku: MOCK_PRODUCTS[1].sku, price: MOCK_PRODUCTS[1].price, qty: 1 },
  ]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Shopping Cart"
        subtitle={`${cart.length} Line Items`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'pricetag-outline', onPress: () => navigation.navigate('ApplyDiscount', { subtotal }) }}
      />
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('EditCartItem', { item })}>
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.sub}>{item.sku} • ${item.price.toFixed(2)} x {item.qty}</Text>
                </View>
                <Text style={styles.total}>${(item.price * item.qty).toFixed(2)}</Text>
                <Ionicons name="create-outline" size={18} color={colors.primary} style={{ marginLeft: 10 }} />
              </View>
            </Card>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Card style={styles.summaryCard}>
              <View style={styles.sumRow}><Text style={styles.sumLbl}>Subtotal</Text><Text style={styles.sumVal}>${subtotal.toFixed(2)}</Text></View>
              <View style={styles.sumRow}><Text style={styles.sumLbl}>Estimated Tax (8%)</Text><Text style={styles.sumVal}>${(subtotal * 0.08).toFixed(2)}</Text></View>
              <View style={[styles.sumRow, { borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 10, marginTop: 6 }]}>
                <Text style={styles.grandLbl}>Total</Text>
                <Text style={styles.grandVal}>${(subtotal * 1.08).toFixed(2)}</Text>
              </View>
            </Card>
            <Button title="Proceed to Checkout" variant="primary" size="lg" icon="arrow-forward" iconPosition="right" onPress={() => navigation.navigate('Checkout', { subtotal })} />
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  total: { fontSize: 15, fontWeight: '800', color: colors.primaryLight },
  footer: { marginTop: 10 },
  summaryCard: { padding: 16, marginBottom: 14 },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  sumLbl: { fontSize: 13, color: colors.textSecondary },
  sumVal: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  grandLbl: { fontSize: 16, fontWeight: '800', color: '#ffffff' },
  grandVal: { fontSize: 18, fontWeight: '900', color: colors.primaryLight },
});
