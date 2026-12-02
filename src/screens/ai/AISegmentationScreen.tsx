import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const CLUSTERS = [
  { id: 'cl1', name: 'Enterprise VIP Champions', size: 42, avgSpend: '$2,450', churnRisk: 'Low (4%)', traits: 'Bulk edge hardware buyers, 14-day reorder cycle' },
  { id: 'cl2', name: 'Growth Mid-Market', size: 68, avgSpend: '$780', churnRisk: 'Medium (16%)', traits: 'Multi-channel POS & IoT sensor adopters' },
  { id: 'cl3', name: 'At-Risk Dormant', size: 19, avgSpend: '$310', churnRisk: 'High (62%)', traits: 'No purchases in 45+ days' },
];

export const AISegmentationScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Customer Segmentation" subtitle="K-Means RFM Personas" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={CLUSTERS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('CustomerPersonaDetails', { persona: item })}>
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>{item.size} Accounts • Avg Spend: {item.avgSpend}</Text>
              </View>
              <Badge label={item.churnRisk} variant={item.churnRisk.startsWith('High') ? 'warning' : 'success'} size="sm" />
            </View>
          </Card>
        </TouchableOpacity>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
