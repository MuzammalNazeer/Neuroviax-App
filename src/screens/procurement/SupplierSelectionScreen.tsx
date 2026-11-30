import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { showAlert } from '../../utils/alert';

const SUPPLIERS = [
  { id: 's1', name: 'Apex Semiconductor Supply', rating: '4.9 ★', leadTime: '5 Days', reliability: '99%' },
  { id: 's2', name: 'Global Vision Optics Ltd', rating: '4.7 ★', leadTime: '7 Days', reliability: '95%' },
  { id: 's3', name: 'Titan Industrial Logistics', rating: '4.6 ★', leadTime: '9 Days', reliability: '93%' },
];

export const SupplierSelectionScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Supplier Selection" subtitle="Verified Enterprise Vendors" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={SUPPLIERS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => showAlert('Supplier Selected', `${item.name} selected for Purchase Order.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
        >
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>Lead Time: {item.leadTime} • Reliability: {item.reliability}</Text>
              </View>
              <Badge label={item.rating} variant="success" size="sm" />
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
