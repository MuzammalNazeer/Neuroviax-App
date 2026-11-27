import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';

interface WelcomeScreenProps {
  navigation: any;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const { width } = useWindowDimensions();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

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

  const featurePillars = [
    {
      icon: 'analytics-outline',
      title: 'Business Intelligence',
      desc: 'Predictive forecasting & multi-modal AI explanations',
      color: colors.primary,
    },
    {
      icon: 'hardware-chip-outline',
      title: 'AI Automation',
      desc: 'Self-regulating ERP loops & autonomous restocking',
      color: colors.secondaryLight,
    },
    {
      icon: 'briefcase-outline',
      title: 'Business Management',
      desc: 'Unified operations, warehouse inventory & finance',
      color: '#f59e0b',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#090d16', '#0f172a', '#06131f']}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.container,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Top Brand Bar */}
          <View style={styles.topBar}>
            <View style={styles.liveIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>SYSTEM ONLINE</Text>
            </View>

            <View style={styles.editionBadge}>
              <Ionicons name="shield-checkmark" size={12} color={colors.primary} style={{ marginRight: 4 }} />
              <Text style={styles.editionBadgeText}>v2.4 Enterprise</Text>
            </View>
          </View>

          {/* Glowing Brand Hero */}
          <View style={styles.heroSection}>
            <Animated.View
              style={[
                styles.logoWrapper,
                { transform: [{ scale: pulseAnim }] },
              ]}
            >
              <LinearGradient
                colors={[colors.primaryLight, colors.primaryDark]}
                style={styles.logoGradient}
              >
                <Ionicons name="hardware-chip" size={42} color="#090d16" />
              </LinearGradient>
              <View style={styles.logoRing} />
            </Animated.View>

            <Text style={styles.brandTitle}>
              NEUROVIAX<Text style={styles.brandHighlight}> AI</Text>
            </Text>
            <Text style={styles.brandSubtitle}>
              Autonomous Enterprise ERP Ecosystem
            </Text>
            <Text style={styles.heroDescription}>
              Next-generation intelligence orchestrating supply chains, predictive inventory, and real-time executive decision loops.
            </Text>
          </View>

          {/* Three Core Feature Pillars */}
          <View style={styles.pillarsContainer}>
            {featurePillars.map((item, index) => (
              <View key={index} style={styles.pillarCard}>
                <View style={[styles.pillarIconBox, { backgroundColor: `${item.color}15`, borderColor: `${item.color}35` }]}>
                  <Ionicons name={item.icon as any} size={22} color={item.color} />
                </View>
                <View style={styles.pillarContent}>
                  <Text style={styles.pillarTitle}>{item.title}</Text>
                  <Text style={styles.pillarDesc}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Action CTAs */}
          <View style={styles.actionGroup}>
            <Button
              title="Explore Onboarding"
              variant="primary"
              size="lg"
              icon="arrow-forward"
              iconPosition="right"
              onPress={() => navigation.navigate('Onboarding')}
              style={{ marginBottom: 12 }}
            />

            <Button
              title="Sign In to Cockpit"
              variant="secondary"
              size="lg"
              icon="log-in-outline"
              iconPosition="left"
              onPress={() => navigation.navigate('Login')}
              style={{ marginBottom: 16 }}
            />

            <View style={styles.registerRow}>
              <Text style={styles.noAccountText}>Need an enterprise license? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerLink}>Register Business</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Version Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Enterprise Edition v2.4 • Gemini & Prophet Powered</Text>
          </View>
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
    paddingVertical: 20,
  },
  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: 6,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 1,
  },
  editionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
  },
  editionBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoWrapper: {
    width: 84,
    height: 84,
    borderRadius: 24,
    position: 'relative',
    marginBottom: 20,
  },
  logoGradient: {
    width: 84,
    height: 84,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 8,
  },
  logoRing: {
    position: 'absolute',
    inset: -5,
    borderRadius: 29,
    borderWidth: 1.5,
    borderColor: 'rgba(16, 185, 129, 0.35)',
  },
  brandTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 2,
    textAlign: 'center',
  },
  brandHighlight: {
    color: colors.primaryLight,
  },
  brandSubtitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 6,
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  heroDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 10,
    paddingHorizontal: 12,
  },
  pillarsContainer: {
    marginBottom: 28,
    gap: 10,
  },
  pillarCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 24, 39, 0.65)',
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 14,
    padding: 12,
  },
  pillarIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  pillarContent: {
    flex: 1,
  },
  pillarTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  pillarDesc: {
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 16,
  },
  actionGroup: {
    width: '100%',
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  noAccountText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  registerLink: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 11,
    color: colors.textMuted,
    letterSpacing: 0.2,
  },
});
