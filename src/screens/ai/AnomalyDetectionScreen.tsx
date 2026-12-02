import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const ANOMALIES = [
  { id: 'an1', title: 'Marketing Ad Spend Spike (+32% vs Baseline)', severity: 'MEDIUM', score: '0.78', date: 'Nov 12, 2026' },
  { id: 'an2', title: 'Unusual After-Hours POS Refund Attempt', severity: 'HIGH', score: '0.91', date: 'Nov 22, 2026' },
  { id: 'an3', title: 'Supplier Lead-Time Deviation (+4 Days)', severity: 'LOW', score: '0.52', date: 'Nov 27, 2026' },
];

export const AnomalyDetectionScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Anomaly Detection & Fraud Shield" subtitle="Hybrid Isolation Forest Engine" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={ANOMALIES}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.sub}>Anomaly Score: {item.score} • {item.date}</Text>
            </View>
            <Badge label={item.severity} variant={item.severity === 'HIGH' ? 'danger' : item.severity === 'MEDIUM' ? 'warning' : 'info'} size="sm" />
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
  title: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
