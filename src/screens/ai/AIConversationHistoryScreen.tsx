import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

const THREADS = [
  { id: 't1', title: 'Q4 Demand Spike & Reorder Plan', domain: 'Inventory', date: 'Today, 09:40 AM', messages: 12 },
  { id: 't2', title: 'Isolation Forest Marketing Spend Anomaly', domain: 'Finance', date: 'Yesterday', messages: 8 },
  { id: 't3', title: 'VIP Champions Upsell Campaign Draft', domain: 'Marketing', date: 'Nov 28, 2026', messages: 15 },
];

export const AIConversationHistoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="AI Conversation History" subtitle="Past Copilot Sessions" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={THREADS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('AICopilot')}>
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.sub}>{item.date} • {item.messages} messages</Text>
              </View>
              <Badge label={item.domain.toUpperCase()} variant="info" size="sm" />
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
  title: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
