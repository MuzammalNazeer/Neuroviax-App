import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const RECS = [
  { id: 'pr1', product: 'AI Gateway Controller V2', reason: 'High B2B cross-sell affinity with Vision Cam', lift: '+28% AOV', score: '96%' },
  { id: 'pr2', product: 'Edge LiFePO4 Backup Unit', reason: 'Recommended for Industrial Sensor buyers', lift: '+19% AOV', score: '92%' },
  { id: 'pr3', product: 'LoRaWAN Antenna Pro', reason: 'Seasonal demand surge in Logistics segment', lift: '+15% AOV', score: '89%' },
];

export const ProductRecommendationsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Product Recommendations" subtitle="AI Collaborative Filtering Engine" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={RECS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.prod}>{item.product}</Text>
              <Text style={styles.reason}>{item.reason}</Text>
            </View>
            <Badge label={`${item.lift} • ${item.score}`} variant="success" size="sm" />
          </View>
        </Card>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  prod: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  reason: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
