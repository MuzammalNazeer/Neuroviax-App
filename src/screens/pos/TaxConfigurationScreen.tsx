import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView, Switch, View, Text } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const TaxConfigurationScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [taxRate, setTaxRate] = useState('8.0');
  const [taxName, setTaxName] = useState('Standard Sales VAT / GST');
  const [inclusive, setInclusive] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Tax Configuration" subtitle="POS & Invoice Tax Rules" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Tax Regime Name" value={taxName} onChangeText={setTaxName} icon="document-text-outline" />
        <Input label="Tax Percentage (%)" value={taxRate} onChangeText={setTaxRate} keyboardType="numeric" icon="calculator-outline" />
        <Card style={styles.switchCard}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.lbl}>Tax-Inclusive Pricing</Text>
              <Text style={styles.sub}>Include {taxRate}% tax inside product retail price</Text>
            </View>
            <Switch value={inclusive} onValueChange={setInclusive} trackColor={{ true: colors.primary, false: colors.cardBgElevated }} />
          </View>
        </Card>
        <Button
          title="Save Tax Configuration"
          variant="primary"
          size="lg"
          onPress={() => showAlert('Tax Saved', `${taxName} (${taxRate}%) updated.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
          style={{ marginTop: 14 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  switchCard: { padding: 14, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center' },
  lbl: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
