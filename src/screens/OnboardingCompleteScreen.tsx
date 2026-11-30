import React, { useEffect, useRef } from 'react';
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
import { colors } from '../theme/colors';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { useAuth } from '../context/AuthContext';

export const OnboardingCompleteScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { isAuthenticated, user } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 650,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const readyModules = [
    {
      icon: 'analytics',
      title: 'Business Intelligence',
      status: 'READY',
      color: colors.primary,
    },
    {
      icon: 'hardware-chip',
      title: 'AI Automation Loops',
      status: 'ACTIVE',
      color: colors.secondaryLight,
    },
    {
      icon: 'briefcase',
      title: 'Business Management ERP',
      status: 'SYNCED',
      color: '#f59e0b',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#090d16', '#0f172a', '#06131f']}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
          <TouchableOpacity
            onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.replace('Onboarding'))}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>

          {/* Hero Icon */}
          <View style={styles.hero}>
            <Animated.View style={[styles.rocketWrapper, { transform: [{ scale: pulseAnim }] }]}>
              <LinearGradient
                colors={[colors.primaryLight, colors.primaryDark]}
                style={styles.rocketGradient}
              >
                <Ionicons name="rocket" size={42} color="#090d16" />
              </LinearGradient>
              <View style={styles.rocketRing} />
            </Animated.View>

            <Badge label="ONBOARDING COMPLETE" variant="success" size="sm" />
            <Text style={styles.title}>
              You're All Set{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!
            </Text>
            <Text style={styles.subtitle}>
              Your Neuroviax AI Enterprise Cockpit is configured and ready for autonomous operations.
            </Text>
          </View>

          {/* Ready Modules Card */}
          <Card style={styles.modulesCard} variant="elevated">
            <Text style={styles.cardHeading}>INITIALIZED ENTERPRISE MODULES</Text>
            {readyModules.map((mod, idx) => (
              <View
                key={idx}
                style={[
                  styles.moduleRow,
                  idx < readyModules.length - 1 && styles.moduleDivider,
                ]}
              >
                <View style={[styles.modIcon, { backgroundColor: `${mod.color}20` }]}>
                  <Ionicons name={mod.icon as any} size={20} color={mod.color} />
                </View>
                <Text style={styles.modTitle}>{mod.title}</Text>
                <Badge label={mod.status} variant="success" size="sm" />
              </View>
            ))}
          </Card>

          {/* Actions */}
          {isAuthenticated ? (
            <Button
              title="Launch Executive Dashboard"
              variant="primary"
              size="lg"
              icon="grid-outline"
              iconPosition="right"
              onPress={() => navigation.replace('MainTabs')}
            />
          ) : (
            <View style={styles.btnStack}>
              <Button
                title="Sign In to Cockpit"
                variant="primary"
                size="lg"
                icon="log-in-outline"
                iconPosition="right"
                onPress={() => navigation.replace('Login')}
                style={{ marginBottom: 12 }}
              />
              <Button
                title="Register Enterprise Account"
                variant="outline"
                size="lg"
                icon="business-outline"
                iconPosition="left"
                onPress={() => navigation.replace('Register')}
              />
            </View>
          )}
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
    marginBottom: 28,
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
  rocketWrapper: {
    width: 88,
    height: 88,
    borderRadius: 28,
    position: 'relative',
    marginBottom: 18,
  },
  rocketGradient: {
    width: 88,
    height: 88,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 8,
  },
  rocketRing: {
    position: 'absolute',
    inset: -5,
    borderRadius: 33,
    borderWidth: 1.5,
    borderColor: 'rgba(16, 185, 129, 0.35)',
  },
  title: {
    fontSize: 26,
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
    paddingHorizontal: 12,
  },
  modulesCard: {
    padding: 16,
    marginBottom: 28,
  },
  cardHeading: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 14,
  },
  moduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  moduleDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  modIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  modTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  btnStack: {
    width: '100%',
  },
});
