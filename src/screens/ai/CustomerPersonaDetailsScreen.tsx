import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const CustomerPersonaDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const persona = route?.params?.persona || {
    name: 'Enterprise VIP Champions',
    size: 42,
    avgSpend: '$2,450',
    churnRisk: 'Low (4%)',
    traits: 'Bulk edge hardware buyers, 14-day reorder cycle',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Customer Persona Details" subtitle={persona.name} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <View style={styles.topRow}>
            <Text style={styles.name}>{persona.name}</Text>
            <Badge label={persona.churnRisk} variant="success" size="sm" />
          </View>
          <Text style={styles.traits}>{persona.traits}</Text>
          <View style={styles.metrics}>
            <View style={styles.box}><Text style={styles.lbl}>Cluster Size</Text><Text style={styles.val}>{persona.size} Accounts</Text></View>
            <View style={styles.box}><Text style={styles.lbl}>Avg Order</Text><Text style={[styles.val, { color: colors.primaryLight }]}>{persona.avgSpend}</Text></View>
          </View>
        </Card>
        <Button title="Launch Targeted Campaign" variant="primary" size="lg" onPress={() => navigation.navigate('CustomerCampaigns')} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 16, marginBottom: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  name: { fontSize: 18, fontWeight: '800', color: '#ffffff' },
  traits: { fontSize: 13, color: colors.textSecondary, lineHeight: 20, marginBottom: 14 },
  metrics: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  box: { flex: 1, alignItems: 'center' },
  lbl: { fontSize: 11, color: colors.textMuted },
  val: { fontSize: 15, fontWeight: '800', color: '#ffffff', marginTop: 2 },
});
