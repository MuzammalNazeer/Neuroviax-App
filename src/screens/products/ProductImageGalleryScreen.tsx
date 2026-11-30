import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';
import { MOCK_PRODUCTS } from '../../services/mockData';

export const ProductImageGalleryScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const product = route?.params?.product || MOCK_PRODUCTS[0];
  const [images, setImages] = useState([
    { id: 'img_1', label: 'Hero Angle (Front)', primary: true, icon: 'cube' },
    { id: 'img_2', label: 'Side Ports & Telemetry', primary: false, icon: 'hardware-chip' },
    { id: 'img_3', label: 'Retail Packaging Box', primary: false, icon: 'archive' },
    { id: 'img_4', label: 'Mounting Kit View', primary: false, icon: 'construct' },
  ]);

  const setPrimary = (id: string) => {
    setImages((prev) => prev.map((img) => ({ ...img, primary: img.id === id })));
    showAlert('Primary Media Updated', 'Main storefront thumbnail has been updated.');
  };

  const addMedia = () => {
    const next = {
      id: `img_${Date.now()}`,
      label: `Product Angle #${images.length + 1}`,
      primary: false,
      icon: 'image',
    };
    setImages([...images, next]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Product Image Gallery"
        subtitle={product.name}
        showBack
        onBack={() => navigation.goBack()}
        rightAction={{ icon: 'add-circle-outline', onPress: addMedia }}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.grid}>
          {images.map((img) => (
            <Card key={img.id} style={styles.imgCard} variant={img.primary ? 'glowing' : 'default'}>
              <View style={styles.previewBox}>
                <Ionicons name={img.icon as any} size={42} color={img.primary ? colors.primary : colors.textSecondary} />
                {img.primary && (
                  <View style={styles.badgeWrap}>
                    <Badge label="PRIMARY" variant="success" size="sm" />
                  </View>
                )}
              </View>
              <Text style={styles.imgLabel}>{img.label}</Text>
              {!img.primary && (
                <TouchableOpacity onPress={() => setPrimary(img.id)}>
                  <Text style={styles.setPrimaryText}>Set as Primary</Text>
                </TouchableOpacity>
              )}
            </Card>
          ))}
        </View>

        <Button title="Upload New Product Image" variant="primary" size="lg" icon="cloud-upload-outline" onPress={addMedia} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  imgCard: { width: '48%', minWidth: 150, padding: 12 },
  previewBox: {
    height: 110,
    borderRadius: 10,
    backgroundColor: colors.cardBgElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  badgeWrap: { position: 'absolute', top: 8, right: 8 },
  imgLabel: { fontSize: 13, fontWeight: '700', color: '#ffffff' },
  setPrimaryText: { fontSize: 12, fontWeight: '700', color: colors.primary, marginTop: 6 },
});
