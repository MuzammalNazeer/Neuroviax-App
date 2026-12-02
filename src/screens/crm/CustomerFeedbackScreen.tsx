import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const FEEDBACK = [
  { id: 'fb1', customer: 'Solaris Energy Global', rating: '5.0 ★', sentiment: 'POSITIVE', comment: 'Autonomous restocking prevented 2 major stockouts this month.' },
  { id: 'fb2', customer: 'Apex Retail Logistics', rating: '4.8 ★', sentiment: 'POSITIVE', comment: 'Fast POS checkout and instant digital receipts.' },
  { id: 'fb3', customer: 'CyberLink Telecoms', rating: '4.2 ★', sentiment: 'NEUTRAL', comment: 'Would love faster bulk CSV export on mobile reports.' },
];

export const CustomerFeedbackScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Customer Feedback" subtitle="NPS & AI Sentiment Analysis" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={FEEDBACK}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.name}>{item.customer}</Text>
            <Badge label={`${item.rating} • ${item.sentiment}`} variant={item.sentiment === 'POSITIVE' ? 'success' : 'info'} size="sm" />
          </View>
          <Text style={styles.comment}>"{item.comment}"</Text>
        </Card>
      )}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  card: { padding: 14, marginBottom: 10 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  name: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  comment: { fontSize: 13, color: colors.textSecondary, lineHeight: 19, fontStyle: 'italic' },
});
