import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const INITIAL_CATEGORIES = [
  { id: 'cat_1', name: 'AI Edge Hardware', code: 'AI-HW', productCount: 14, color: colors.primary },
  { id: 'cat_2', name: 'IoT Telemetry Sensors', code: 'IOT-SNS', productCount: 28, color: colors.secondaryLight },
  { id: 'cat_3', name: 'Industrial Gateways', code: 'IND-GW', productCount: 9, color: '#f59e0b' },
  { id: 'cat_4', name: 'Power & Backup Units', code: 'PWR-UPS', productCount: 12, color: '#a78bfa' },
];

export const ProductCategoriesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [categories] = useState(INITIAL_CATEGORIES);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Product Categories"
        subtitle={`${categories.length} Active Categories`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{
          icon: 'add-circle-outline',
          onPress: () => navigation.navigate('AddCategory'),
        }}
      />

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('EditCategory', { category: item })}
          >
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={[styles.iconBox, { backgroundColor: `${item.color}20` }]}>
                  <Ionicons name="folder-outline" size={20} color={item.color} />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.code}>Code: {item.code}</Text>
                </View>
                <Badge label={`${item.productCount} SKUs`} variant="info" size="sm" />
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={{ marginLeft: 8 }} />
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
  iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  code: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
