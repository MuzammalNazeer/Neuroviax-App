import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const AIRecommendationsApprovalScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [recs, setRecs] = useState([
    { id: 'rec1', title: 'Auto-PO: 50x AI Gateway Controller V2', impact: '+$12,450 Revenue Protected', conf: '96%', status: 'PENDING' },
    { id: 'rec2', title: 'Dynamic Price +4% on High-Demand Vision Cams', impact: '+$3,200 Margin', conf: '91%', status: 'PENDING' },
    { id: 'rec3', title: 'Win-Back Voucher to 19 At-Risk Accounts', impact: '+$5,800 Recovery', conf: '88%', status: 'APPROVED' },
  ]);

  const handleAction = (id: string, decision: 'APPROVED' | 'REJECTED') => {
    setRecs((prev) => prev.map((r) => (r.id === id ? { ...r, status: decision } : r)));
    showAlert(`Decision: ${decision}`, `Autonomous recommendation has been ${decision.toLowerCase()}.`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="AI Recommendations Approval" subtitle="Human-in-the-Loop ABOP Queue" showBack onBack={() => navigation.goBack()} />
      <FlatList
        data={recs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.sub}>{item.impact} • Confidence: {item.conf}</Text>
              </View>
              <Badge label={item.status} variant={item.status === 'APPROVED' ? 'success' : item.status === 'REJECTED' ? 'danger' : 'warning'} size="sm" />
            </View>
            {item.status === 'PENDING' && (
              <View style={styles.btnRow}>
                <Button title="Approve" variant="primary" size="sm" onPress={() => handleAction(item.id, 'APPROVED')} style={{ flex: 1, marginRight: 8 }} />
                <Button title="Dismiss" variant="outline" size="sm" onPress={() => handleAction(item.id, 'REJECTED')} style={{ flex: 1, marginLeft: 8 }} />
              </View>
            )}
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
  title: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.primaryLight, marginTop: 2 },
  btnRow: { flexDirection: 'row', marginTop: 12 },
});
