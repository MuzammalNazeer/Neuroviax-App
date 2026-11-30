import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const ProductDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const margin = (((product.price - product.cost) / product.price) * 100).toFixed(1);

  const modules = [
    { label: 'Image Gallery', route: 'ProductImageGallery', icon: 'images-outline', color: colors.primary },
    { label: 'Pricing Rules', route: 'ProductPricing', icon: 'cash-outline', color: colors.secondaryLight },
    { label: 'Variants', route: 'ProductVariants', icon: 'git-merge-outline', color: '#f59e0b' },
    { label: 'Audit History', route: 'ProductHistory', icon: 'time-outline', color: '#a78bfa' },
    { label: 'Barcodes', route: 'BarcodeManagement', icon: 'barcode-outline', color: '#10b981' },
    { label: 'SKU Registry', route: 'SKUManagement', icon: 'pricetag-outline', color: '#38bdf8' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Product Details"
        subtitle={product.sku}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{
          icon: 'create-outline',
          onPress: () => navigation.navigate('EditProduct', { product }),
        }}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.heroCard} variant="glowing">
          <View style={styles.topRow}>
            <View style={styles.prodIcon}>
              <Ionicons name="cube" size={32} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.prodName}>{product.name}</Text>
              <Text style={styles.prodSub}>{product.sku} • {product.category}</Text>
            </View>
            <Badge
              label={product.status.replace('_', ' ').toUpperCase()}
              variant={product.status === 'in_stock' ? 'success' : 'warning'}
              size="sm"
            />
          </View>

          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Text style={styles.mLbl}>Retail</Text>
              <Text style={styles.mVal}>${product.price.toFixed(2)}</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.mLbl}>Cost</Text>
              <Text style={styles.mVal}>${product.cost.toFixed(2)}</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.mLbl}>Margin</Text>
              <Text style={[styles.mVal, { color: colors.primaryLight }]}>{margin}%</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.mLbl}>Stock</Text>
              <Text style={styles.mVal}>{product.stock}</Text>
            </View>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Product Modules</Text>
        <View style={styles.grid}>
          {modules.map((m) => (
            <TouchableOpacity
              key={m.route}
              style={styles.modBtn}
              onPress={() => navigation.navigate(m.route, { product })}
            >
              <View style={[styles.modIcon, { backgroundColor: `${m.color}20` }]}>
                <Ionicons name={m.icon as any} size={20} color={m.color} />
              </View>
              <Text style={styles.modLabel}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button
          title="Edit Product Details"
          variant="primary"
          size="lg"
          icon="create-outline"
          onPress={() => navigation.navigate('EditProduct', { product })}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  heroCard: { padding: 16, marginBottom: 20 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  prodIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  prodName: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  prodSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  metricsRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  metricBox: { flex: 1, alignItems: 'center' },
  mLbl: { fontSize: 11, color: colors.textMuted },
  mVal: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginTop: 2 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  modBtn: {
    width: '31%',
    minWidth: 100,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  modIcon: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  modLabel: { fontSize: 12, fontWeight: '700', color: '#ffffff', textAlign: 'center' },
});
