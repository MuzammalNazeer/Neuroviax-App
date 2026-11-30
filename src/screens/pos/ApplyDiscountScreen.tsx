import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const ApplyDiscountScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [code, setCode] = useState('');
  const [percent, setPercent] = useState('10');

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Apply Discount" subtitle="Promo Codes & Manual Markdowns" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.secTitle}>Quick Discount Presets</Text>
        <View style={styles.presetRow}>
          {['5', '10', '15', '25'].map((p) => (
            <TouchableOpacity key={p} style={[styles.presetBtn, percent === p && styles.presetActive]} onPress={() => setPercent(p)}>
              <Text style={[styles.presetText, percent === p && styles.presetTextActive]}>{p}% OFF</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Input label="Custom Discount (%)" value={percent} onChangeText={setPercent} keyboardType="numeric" icon="pricetag-outline" />
        <Input label="Promo / Coupon Code" placeholder="e.g. ENTERPRISE20" value={code} onChangeText={setCode} icon="gift-outline" />
        <Button
          title={`Apply ${percent}% Discount`}
          variant="primary"
          size="lg"
          onPress={() => showAlert('Discount Applied', `${percent}% discount applied to active cart.`, [{ text: 'OK', onPress: () => navigation.goBack() }])}
          style={{ marginTop: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  secTitle: { fontSize: 12, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', marginBottom: 10 },
  presetRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  presetBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center' },
  presetActive: { backgroundColor: 'rgba(16,185,129,0.15)', borderColor: colors.primary },
  presetText: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  presetTextActive: { color: colors.primaryLight },
});
