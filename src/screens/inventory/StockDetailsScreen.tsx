import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const StockDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const facilities = [
    { facility: 'Main Branch — HQ', qty: Math.ceil(product.stock * 0.5), bin: 'A-12-04' },
    { facility: 'Central Fulfillment Hub', qty: Math.floor(product.stock * 0.5), bin: 'W-04-11' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Stock Details" subtitle={product.sku} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.hero} variant="glowing">
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{product.name}</Text>
              <Text style={styles.sub}>{product.sku} • {product.category}</Text>
            </View>
            <Badge label={`${product.stock} TOTAL`} variant={product.stock > product.minStock ? 'success' : 'warning'} size="sm" />
          </View>
          <View style={styles.metrics}>
            <View style={styles.mBox}><Text style={styles.mLbl}>Available</Text><Text style={styles.mVal}>{product.stock}</Text></View>
            <View style={styles.mBox}><Text style={styles.mLbl}>Min Stock</Text><Text style={styles.mVal}>{product.minStock}</Text></View>
            <View style={styles.mBox}><Text style={styles.mLbl}>Reorder At</Text><Text style={styles.mVal}>{product.reorderPoint}</Text></View>
          </View>
        </Card>

        <Text style={styles.secTitle}>Facility Breakdown</Text>
        {facilities.map((f, i) => (
          <Card key={i} style={styles.facCard}>
            <View style={styles.facRow}>
              <View>
                <Text style={styles.facName}>{f.facility}</Text>
                <Text style={styles.facBin}>Bin Location: {f.bin}</Text>
              </View>
              <Text style={styles.facQty}>{f.qty} units</Text>
            </View>
          </Card>
        ))}

        <View style={styles.btnRow}>
          <Button title="Add Stock" variant="primary" size="md" onPress={() => navigation.navigate('AddStock', { product })} style={{ flex: 1, marginRight: 8 }} />
          <Button title="Adjust Stock" variant="secondary" size="md" onPress={() => navigation.navigate('StockAdjustment', { product })} style={{ flex: 1, marginLeft: 8 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  hero: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  name: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  metrics: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  mBox: { flex: 1, alignItems: 'center' },
  mLbl: { fontSize: 11, color: colors.textMuted },
  mVal: { fontSize: 16, fontWeight: '800', color: '#ffffff', marginTop: 2 },
  secTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  facCard: { padding: 14, marginBottom: 10 },
  facRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  facName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  facBin: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  facQty: { fontSize: 15, fontWeight: '800', color: colors.primaryLight },
  btnRow: { flexDirection: 'row', marginTop: 12 },
});
