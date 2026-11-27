import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { showAlert } from '../../utils/alert';
import { api } from '../../services/api';

export const VerifyOTPScreen: React.FC<{ route: any; navigation: any }> = ({
  route,
  navigation,
}) => {
  const { register, sendRegisterOtp } = useAuth();
  const { name, email, businessName, password, mode, devOtp } = route.params || {};

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [loading, setLoading] = useState(false);
  const [devCodeHint, setDevCodeHint] = useState<string | undefined>(devOtp);
  const inputRefs = useRef<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    const clean = value.replace(/[^0-9]/g, '');
    const updated = [...otp];
    updated[index] = clean.slice(-1);
    setOtp(updated);

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    setTimer(60);
    try {
      if (mode === 'forgot' && email) {
        const res = await api.forgotPassword(email);
        if (res?._devOTP) setDevCodeHint(res._devOTP);
        showAlert('Code Sent', 'A new 6-digit recovery code has been sent.');
      } else if (email) {
        const res = await sendRegisterOtp(name || 'User', email);
        if (res.success) {
          showAlert('Code Sent', 'A new 6-digit verification code has been sent.');
        } else {
          showAlert('Notice', res.error || 'Could not resend code.');
        }
      }
    } catch (err: any) {
      showAlert('Resend Failed', err?.message || 'Could not resend verification code.');
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < 6) {
      showAlert('Incomplete Code', 'Please enter all 6 digits of the verification code.');
      return;
    }

    setLoading(true);
    if (mode === 'forgot') {
      try {
        const res = await api.verifyResetOtp(email || '', code);
        setLoading(false);
        navigation.navigate('ResetPassword', {
          email,
          resetToken: res.resetToken,
        });
      } catch (err: any) {
        setLoading(false);
        showAlert('Verification Failed', err?.message || 'Invalid or expired OTP code.');
      }
      return;
    }

    // Register flow with real 6-digit OTP
    const res = await register(
      name || 'New Enterprise User',
      email || 'user@enterprise.com',
      businessName || 'Neuroviax Tenant',
      password || 'securePass123',
      code
    );
    setLoading(false);

    if (res.success) {
      navigation.replace('AccountVerification');
    } else {
      showAlert('Verification Failed', res.error || 'Invalid code');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Ionicons name="shield-checkmark" size={32} color={colors.primary} />
          </View>
          <Text style={styles.title}>Two-Factor Security</Text>
          <Text style={styles.subtitle}>
            Enter the 6-digit verification code dispatched to{' '}
            <Text style={{ color: '#ffffff', fontWeight: '700' }}>
              {email || 'your email'}
            </Text>
          </Text>
          {devCodeHint ? (
            <Text style={{ color: colors.primaryLight, fontSize: 12, marginTop: 8, fontWeight: '700' }}>
              Dev OTP Code: {devCodeHint}
            </Text>
          ) : null}
        </View>

        {/* 6 Digit Input Boxes */}
        <View style={styles.otpRow}>
          {otp.map((digit, idx) => (
            <TextInput
              key={idx}
              ref={(ref) => { inputRefs.current[idx] = ref; }}
              value={digit}
              onChangeText={(v) => handleOtpChange(v, idx)}
              onKeyPress={(e) => handleKeyPress(e, idx)}
              keyboardType="number-pad"
              maxLength={1}
              style={[
                styles.otpBox,
                digit ? styles.otpBoxFilled : null,
              ]}
              autoFocus={idx === 0}
            />
          ))}
        </View>

        {/* Resend Timer */}
        <View style={styles.timerRow}>
          {timer > 0 ? (
            <Text style={styles.timerText}>
              Resend code in <Text style={{ color: colors.primary }}>00:{timer < 10 ? `0${timer}` : timer}</Text>
            </Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendText}>Resend Verification Code</Text>
            </TouchableOpacity>
          )}
        </View>

        <Button
          title="Verify & Continue"
          onPress={handleVerify}
          loading={loading}
          size="lg"
          style={{ marginTop: 20 }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 16,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.cardBgElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  otpBox: {
    width: 46,
    height: 54,
    borderRadius: 12,
    backgroundColor: colors.inputBg,
    borderWidth: 1.5,
    borderColor: colors.inputBorder,
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  otpBoxFilled: {
    borderColor: colors.primary,
  },
  timerRow: {
    alignItems: 'center',
    marginBottom: 16,
  },
  timerText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  resendText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
});
