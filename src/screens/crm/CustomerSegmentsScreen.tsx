import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const SEGMENTS = [
  { id: 'seg1', name: 'VIP Champions', count: 42, share: '34%', rev: '$84,200', color: colors.primary },
  { id: 'seg2', name: 'Loyal Repeat Buyers', count: 68, share: '41%', rev: '$32,100', color: colors.secondaryLight },
  { id: 'seg3', name: 'At-Risk / Churn Watch', count: 19, share: '15%', rev: '$8,450', color: colors.warning },
  { id: 'seg4', name: 'New Onboarding Accounts', count: 14, share: '10%', rev: '$3,700', color: '#a78bfa' },
];

export const CustomerSegmentsScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Customer Segments" subtitle="K-Means RFM Clustering" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={SEGMENTS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>{item.count} Accounts • Revenue: {item.rev}</Text>
            </View>
            <Badge label={item.share} variant="success" size="sm" />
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
  name: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
