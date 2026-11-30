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
import { MOCK_PRODUCTS } from '../../services/mockData';
import { showAlert } from '../../utils/alert';

export const BarcodeManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [items] = useState(
    MOCK_PRODUCTS.map((p, idx) => ({
      ...p,
      barcode: `8901234500${100 + idx}`,
      format: 'EAN-13',
    }))
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Barcode Management"
        subtitle="EAN-13 / UPC-A Label Registry"
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{
          icon: 'scan-outline',
          onPress: () => navigation.navigate('BarcodeScanner'),
        }}
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={styles.barcodeBox}>
                <Ionicons name="barcode-outline" size={28} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.prodName}>{item.name}</Text>
                <Text style={styles.barcodeNum}>{item.barcode}</Text>
              </View>
              <TouchableOpacity
                style={styles.printBtn}
                onPress={() => showAlert('Print Label', `Dispatched ${item.format} label (${item.barcode}) to thermal printer.`)}
              >
                <Badge label="PRINT" variant="info" size="sm" />
              </TouchableOpacity>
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
  barcodeBox: { width: 46, height: 46, borderRadius: 12, backgroundColor: 'rgba(16,185,129,0.12)', justifyContent: 'center', alignItems: 'center' },
  prodName: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  barcodeNum: { fontSize: 12, color: colors.primaryLight, fontFamily: 'monospace', marginTop: 3 },
  printBtn: { padding: 4 },
});
