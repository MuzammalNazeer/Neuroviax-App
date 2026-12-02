import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { StatCard } from '../../components/StatCard';
import { Badge } from '../../components/Badge';

export const DemandForecastingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const forecasts = [
    { sku: 'AI Gateway Controller V2', predicted: '240 units', confidence: '96%', trend: '+18%' },
    { sku: 'Smart Vision Telemetry Cam', predicted: '165 units', confidence: '93%', trend: '+12%' },
    { sku: 'IoT Vibration Sensor', predicted: '380 units', confidence: '91%', trend: '+24%' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Demand Forecasting" subtitle="Prophet Time-Series Predictions" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.kpiRow}>
          <StatCard title="30d Revenue Forecast" value="$147,500" change={14.8} isPositive icon="trending-up-outline" iconColor={colors.primary} />
          <StatCard title="Model Accuracy" value="94.8%" change={1.4} isPositive icon="analytics-outline" iconColor={colors.secondaryLight} />
        </View>
        {forecasts.map((f, i) => (
          <Card key={i} style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.sku}>{f.sku}</Text>
                <Text style={styles.sub}>Predicted 30d Demand: {f.predicted}</Text>
              </View>
              <Badge label={`${f.trend} (${f.confidence})`} variant="success" size="sm" />
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  kpiRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  sku: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
