// ─────────────────────────────────────────────
// MeatMeets — OTP Verification Screen
// Route: AuthStack/OTPVerification
// ─────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Button, OTPInput, ConfirmDialog, IconButton } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { useApp } from '../../../context/AppContext';
import { styles } from './OTPVerification.styles';

type OTPRouteProp = RouteProp<AuthStackParamList, 'OTPVerification'>;
type OTPNavProp = NativeStackNavigationProp<AuthStackParamList, 'OTPVerification'>;

export default function OTPVerificationScreen() {
  const navigation = useNavigation<OTPNavProp>();
  const route = useRoute<OTPRouteProp>();
  const { phone, isSignup, name, email } = route.params;
  const { verifyOtp, sendOtp } = useApp();

  // ── States ────────────────────────────────────
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(45);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [resendDialogVisible, setResendDialogVisible] = useState(false);

  // ── Countdown Timer Effect ────────────────────
  useEffect(() => {
    if (countdown === 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  // ── Verify OTP Code (API Call) ────────────────
  const verifyOtpCode = async (code: string) => {
    if (code.length < 6) return;
    setIsVerifying(true);
    setError('');

    try {
      const cleanedPhone = phone.replace(/\s/g, '');
      await verifyOtp(cleanedPhone, code, isSignup, name, email);
      setIsVerifying(false);
    } catch (err: any) {
      setIsVerifying(false);
      setError(err?.message || 'Incorrect OTP. Please check and try again.');
      setOtp(''); // clear
    }
  };

  // ── Resend OTP Code (API Call) ────────────────
  const handleResendOtp = async () => {
    setError('');
    try {
      const cleanedPhone = phone.replace(/\s/g, '');
      await sendOtp(cleanedPhone);
      setCountdown(45);
      setOtp('');
      setResendDialogVisible(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to resend OTP. Please try again.');
    }
  };

  const formattedTime = () => {
    const mins = Math.floor(countdown / 60);
    const secs = countdown % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={palette.neutral50} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <IconButton
            icon={<Ionicons name="arrow-back" size={20} color={palette.neutral800} />}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          />

          <View style={styles.header}>
            <Typography variant="h1" style={styles.title}>
              Enter OTP
            </Typography>
            <Typography variant="body" color="textSecondary" style={styles.subtitle}>
              We sent a 6-digit verification code to
            </Typography>
            <Typography variant="body" color="textPrimary" style={styles.phoneNumber}>
              {phone}
            </Typography>
          </View>

          <View style={styles.testHintBox}>
            <Typography variant="caption" color="primary" style={styles.testHintText}>💡 Testing Hint: Enter any 6-digit OTP code to verify successfully during this DLT registration transition period.</Typography>
          </View>

          {/* Using Central Reusable OTPInput component */}
          <OTPInput
            length={6}
            value={otp}
            onChange={setOtp}
            onComplete={verifyOtpCode}
            isError={!!error}
            autoFocus={true}
          />

          {error ? (
            <Typography variant="caption" color="error" align="center" style={styles.errorText}>
              {error}
            </Typography>
          ) : null}

          <View style={styles.timerContainer}>
            {countdown > 0 ? (
              <Typography variant="bodySmall" color="textSecondary">Resend OTP in <Text style={[styles.timerBold, { color: palette.neutral900 }]}>{formattedTime()}</Text></Typography>
            ) : (
              <TouchableOpacity onPress={handleResendOtp} activeOpacity={0.7} style={styles.resendBtn}>
                <Typography variant="bodySmall" color="primary" style={styles.resendText}>
                  Resend OTP
                </Typography>
              </TouchableOpacity>
            )}
          </View>

          <Button
            title="Verify & Proceed"
            onPress={() => verifyOtpCode(otp)}
            loading={isVerifying}
            disabled={isVerifying || otp.length < 6}
            style={styles.verifyButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* OTP Resent confirmation dialog */}
      <ConfirmDialog
        visible={resendDialogVisible}
        title="OTP Sent"
        message={`A new verification code has been sent to ${phone}.`}
        iconName="checkmark-circle-outline"
        iconVariant="success"
        confirmAction={{
          label: 'OK',
          variant: 'primary',
          onPress: () => setResendDialogVisible(false),
        }}
        onDismiss={() => setResendDialogVisible(false)}
      />
    </SafeAreaView>
  );
}
