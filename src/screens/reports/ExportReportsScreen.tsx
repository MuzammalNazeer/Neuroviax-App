import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const ExportReportsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const reportName = route?.params?.reportName || 'Enterprise Financial & ERP Report';
  const [format, setFormat] = useState<'PDF' | 'CSV' | 'XLSX'>('PDF');

  const handleExport = () => {
    showAlert('Export Ready', `${reportName} exported as ${format} successfully.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Export Reports" subtitle={reportName} showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} variant="glowing">
          <Text style={styles.lbl}>SELECT EXPORT FORMAT</Text>
          <View style={styles.formatRow}>
            {(['PDF', 'CSV', 'XLSX'] as const).map((fmt) => (
              <TouchableOpacity
                key={fmt}
                style={[styles.fmtBtn, format === fmt && styles.fmtBtnActive]}
                onPress={() => setFormat(fmt)}
              >
                <Ionicons name="document-text-outline" size={22} color={format === fmt ? colors.primaryLight : colors.textSecondary} />
                <Text style={[styles.fmtText, format === fmt && styles.fmtTextActive]}>{fmt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Button
          title={`Download ${format} Report`}
          variant="primary"
          size="lg"
          icon="download-outline"
          onPress={handleExport}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  card: { padding: 18, marginBottom: 20 },
  lbl: { fontSize: 11, fontWeight: '800', color: colors.textSecondary, letterSpacing: 1, marginBottom: 14 },
  formatRow: { flexDirection: 'row', gap: 10 },
  fmtBtn: { flex: 1, paddingVertical: 16, borderRadius: 12, backgroundColor: colors.cardBgElevated, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', gap: 6 },
  fmtBtnActive: { backgroundColor: 'rgba(16,185,129,0.15)', borderColor: colors.primary },
  fmtText: { fontSize: 14, fontWeight: '800', color: colors.textSecondary },
  fmtTextActive: { color: colors.primaryLight },
});
