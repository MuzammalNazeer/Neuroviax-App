import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { useAuth } from '../../context/AuthContext';

export const AccountVerificationScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    const t1 = setTimeout(() => setStep(2), 600);
    const t2 = setTimeout(() => setStep(3), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const verificationSteps = [
    {
      id: 1,
      title: 'Email & Identity Verified',
      subtitle: user?.email || 'Corporate email authenticated',
      icon: 'mail-open-outline',
    },
    {
      id: 2,
      title: 'Enterprise Workspace Provisioned',
      subtitle: user?.businessName || 'Main Branch & Tenant Node Ready',
      icon: 'business-outline',
    },
    {
      id: 3,
      title: 'AI Neural Telemetry Connected',
      subtitle: 'Autonomous BI & Inventory loops initialized',
      icon: 'hardware-chip-outline',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#090d16', '#0f172a', '#06131f']}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.container,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          {/* Verified Shield Hero */}
          <TouchableOpacity
            onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.replace('Login'))}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>

          <View style={styles.hero}>
            <View style={styles.iconCircle}>
              <Ionicons name="shield-checkmark" size={44} color={colors.primary} />
            </View>
            <Badge label="ACCOUNT VERIFIED" variant="success" size="sm" />
            <Text style={styles.title}>Account Verification Complete</Text>
            <Text style={styles.subtitle}>
              Your enterprise identity and workspace have been securely verified and provisioned.
            </Text>
          </View>

          {/* Verified Account Summary */}
          <Card style={styles.summaryCard} variant="glowing">
            <View style={styles.summaryRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(user?.name || 'N').charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.userName}>{user?.name || 'Enterprise Owner'}</Text>
                <Text style={styles.userEmail}>{user?.email || 'Verified Account'}</Text>
                <Text style={styles.userBiz}>
                  {user?.businessName || 'Neuroviax Workspace'} • {user?.plan || 'STARTER'}
                </Text>
              </View>
              <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
            </View>
          </Card>

          {/* Provisioning Checklist */}
          <View style={styles.checklist}>
            {verificationSteps.map((item) => {
              const done = step >= item.id;
              return (
                <View key={item.id} style={styles.checkRow}>
                  <View
                    style={[
                      styles.checkIconBox,
                      done && styles.checkIconBoxDone,
                    ]}
                  >
                    <Ionicons
                      name={done ? 'checkmark' : (item.icon as any)}
                      size={18}
                      color={done ? '#090d16' : colors.textMuted}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.checkTitle, done && { color: '#ffffff' }]}>
                      {item.title}
                    </Text>
                    <Text style={styles.checkSub}>{item.subtitle}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          <Button
            title="Continue to Cockpit Setup"
            variant="primary"
            size="lg"
            icon="arrow-forward"
            iconPosition="right"
            onPress={() => navigation.replace('OnboardingComplete')}
          />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },
  container: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 24,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.cardBgElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 28,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(16, 185, 129, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  summaryCard: {
    padding: 16,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primaryLight,
  },
  userName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
  },
  userEmail: {
    fontSize: 12,
    color: colors.primaryLight,
    marginTop: 2,
  },
  userBiz: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  checklist: {
    marginBottom: 28,
    gap: 14,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 24, 39, 0.65)',
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 12,
    padding: 12,
  },
  checkIconBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.cardBgElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkIconBoxDone: {
    backgroundColor: colors.primary,
  },
  checkTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  checkSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
});
