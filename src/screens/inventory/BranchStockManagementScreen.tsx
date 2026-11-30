import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const BRANCH_STOCKS = [
  { id: 'bs1', branch: 'Main Branch — HQ', skus: 42, units: 1240, health: 96, status: 'OPTIMAL' },
  { id: 'bs2', branch: 'Central Fulfillment Hub', skus: 64, units: 3820, health: 89, status: 'ACTIVE' },
  { id: 'bs3', branch: 'Direct E-Commerce Node', skus: 38, units: 910, health: 92, status: 'OPTIMAL' },
];

export const BranchStockManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Branch Stock Management" subtitle="Per-Facility Inventory Allocation" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={BRANCH_STOCKS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} onPress={() => setSelected(selected === item.id ? null : item.id)}>
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bName}>{item.branch}</Text>
                  <Text style={styles.bSub}>{item.skus} SKUs • {item.units} Total Units</Text>
                </View>
                <Badge label={`${item.health}% HEALTH`} variant="success" size="sm" />
              </View>
            </Card>
          </TouchableOpacity>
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
  bName: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  bSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
