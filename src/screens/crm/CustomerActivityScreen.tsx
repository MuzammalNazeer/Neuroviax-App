import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';

const ACTIVITIES = [
  { id: 'act1', title: 'Placed Order #ORD-4821 ($2,490)', customer: 'Solaris Energy Global', time: '2 hours ago', icon: 'cart' },
  { id: 'act2', title: 'Opened VIP Renewal Email Campaign', customer: 'Apex Retail Logistics', time: 'Yesterday', icon: 'mail-open' },
  { id: 'act3', title: 'Submitted 5-Star Support Rating', customer: 'CyberLink Telecoms', time: '3 days ago', icon: 'star' },
];

export const CustomerActivityScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <SafeAreaView style={styles.safeArea}>
    <Header title="Customer Activity" subtitle="Real-Time Engagement Timeline" showBack onBack={() => navigation.goBack()} />
    <FlatList
      data={ACTIVITIES}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons name={item.icon as any} size={18} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.sub}>{item.customer} • {item.time}</Text>
            </View>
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
  iconBox: { width: 38, height: 38, borderRadius: 10, backgroundColor: 'rgba(16,185,129,0.15)', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
