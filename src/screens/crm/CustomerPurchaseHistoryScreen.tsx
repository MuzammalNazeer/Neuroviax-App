import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { MOCK_ORDERS, MOCK_CUSTOMERS } from '../../services/mockData';

export const CustomerPurchaseHistoryScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const customer = route?.params?.customer || MOCK_CUSTOMERS[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Customer Purchase History" subtitle={customer.name} showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={MOCK_ORDERS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ord}>{item.orderNumber}</Text>
                <Text style={styles.sub}>{item.itemsCount} Items • {item.date}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.amt}>${item.totalAmount.toFixed(2)}</Text>
                <Badge label={item.status.toUpperCase()} variant={item.status === 'completed' ? 'success' : 'info'} size="sm" />
              </View>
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
  ord: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: colors.primaryLight, marginBottom: 4 },
});
