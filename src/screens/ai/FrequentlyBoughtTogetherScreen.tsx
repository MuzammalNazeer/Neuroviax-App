import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const BUNDLES = [
  { id: 'fbt1', pair: 'AI Gateway V2 + Smart Vision Cam', confidence: '78% Co-Purchase', lift: '+$149/order' },
  { id: 'fbt2', pair: 'Vibration Sensor (4x) + Edge Backup UPS', confidence: '64% Co-Purchase', lift: '+$95/order' },
  { id: 'fbt3', pair: 'Industrial Enclosure + Mounting Bracket Kit', confidence: '82% Co-Purchase', lift: '+$45/order' },
];

export const FrequentlyBoughtTogetherScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Frequently Bought Together" subtitle="Market Basket Association Rules" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={BUNDLES}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.pair}>{item.pair}</Text>
              <Text style={styles.sub}>{item.confidence}</Text>
            </View>
            <Badge label={item.lift} variant="success" size="sm" />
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
  pair: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
