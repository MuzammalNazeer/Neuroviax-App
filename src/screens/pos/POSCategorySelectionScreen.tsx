import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const POS_CATS = [
  { id: 'c1', name: 'AI Edge Hardware', count: 14, color: colors.primary },
  { id: 'c2', name: 'IoT Telemetry Sensors', count: 28, color: colors.secondaryLight },
  { id: 'c3', name: 'Industrial Gateways', count: 9, color: '#f59e0b' },
  { id: 'c4', name: 'Power & Backup Units', count: 12, color: '#a78bfa' },
];

export const POSCategorySelectionScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="POS Category Selection" subtitle="Browse Terminal by Category" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={POS_CATS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('POSProductSearch')}>
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={[styles.iconBox, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name="grid-outline" size={20} color={item.color} />
              </View>
              <Text style={styles.name}>{item.name}</Text>
              <Badge label={`${item.count} ITEMS`} variant="info" size="sm" />
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={{ marginLeft: 8 }} />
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
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  name: { flex: 1, fontSize: 15, fontWeight: '700', color: '#ffffff' },
});
