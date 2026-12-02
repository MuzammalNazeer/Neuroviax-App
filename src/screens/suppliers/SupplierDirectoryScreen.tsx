import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const SUPPLIERS = [
  { id: 'sup1', name: 'Apex Semiconductor Supply', category: 'Edge Silicon', leadTime: '5 Days', rating: 4.9, reliability: 99 },
  { id: 'sup2', name: 'Global Vision Optics Ltd', category: 'AI Cameras', leadTime: '7 Days', rating: 4.7, reliability: 95 },
  { id: 'sup3', name: 'Titan Industrial Logistics', category: 'Enclosures & Power', leadTime: '9 Days', rating: 4.6, reliability: 93 },
];

export const SupplierDirectoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const filtered = SUPPLIERS.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Supplier Directory"
        subtitle={`${filtered.length} Active Vendors`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'add-circle-outline', onPress: () => navigation.navigate('AddSupplier') }}
      />
      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={colors.placeholder} style={{ marginRight: 8 }} />
          <TextInput placeholder="Search supplier..." placeholderTextColor={colors.placeholder} value={search} onChangeText={setSearch} style={styles.input} />
        </View>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('SupplierDetails', { supplier: item })}>
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.sub}>{item.category} • Lead: {item.leadTime}</Text>
                </View>
                <Badge label={`${item.rating} ★`} variant="success" size="sm" />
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
  searchWrap: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderWidth: 1, borderColor: colors.inputBorder, borderRadius: 12, paddingHorizontal: 12, height: 44 },
  input: { flex: 1, color: '#ffffff', fontSize: 14 },
  list: { paddingHorizontal: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
