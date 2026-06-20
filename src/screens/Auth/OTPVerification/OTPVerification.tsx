// ─────────────────────────────────────────────
// MeatMeets — OTP Verification Screen
// Route: AuthStack/OTPVerification
// ─────────────────────────────────────────────
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  Animated,
  StatusBar,
} from 'react-native';
import { useNavigation, useRoute, RouteProp, CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { styles } from './OTPVerification.styles';

type OTPRouteProp = RouteProp<AuthStackParamList, 'OTPVerification'>;
type OTPNavProp = NativeStackNavigationProp<AuthStackParamList, 'OTPVerification'>;

export default function OTPVerificationScreen() {
  const navigation = useNavigation<OTPNavProp>();
  const route = useRoute<OTPRouteProp>();
  const { phone } = route.params;

  // ── States ────────────────────────────────────
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [countdown, setCountdown] = useState(45);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');

  // ── Shake Animation Ref ───────────────────────
  const shakeOffset = useRef(new Animated.Value(0)).current;

  // ── Input Focus Refs ──────────────────────────
  const inputRefs = useRef<Array<TextInput | null>>(Array(6).fill(null));

  // ── Countdown Timer Effect ────────────────────
  useEffect(() => {
    if (countdown === 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  // ── Auto-focus first input on mount ───────────
  useEffect(() => {
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 300);
  }, []);

  // ── Trigger Shake Animation ──────────────────
  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeOffset, { toValue: 10, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeOffset, { toValue: -10, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeOffset, { toValue: 8, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeOffset, { toValue: -8, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeOffset, { toValue: 5, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeOffset, { toValue: 0, duration: 80, useNativeDriver: true }),
    ]).start();
  };

  // ── Handle Input Change ───────────────────────
  const handleInputChange = (text: string, index: number) => {
    const cleanText = text.replace(/[^0-9]/g, '');
    if (!cleanText) return;

    const newOtp = [...otp];
    newOtp[index] = cleanText.substring(cleanText.length - 1);
    setOtp(newOtp);
    setError('');

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else {
      const fullOtp = [...newOtp].join('');
      if (fullOtp.length === 6) {
        verifyOtpCode(fullOtp);
      }
    }
  };

  // ── Handle Backspace key ──────────────────────
  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      const newOtp = [...otp];
      if (newOtp[index] === '' && index > 0) {
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else {
        newOtp[index] = '';
        setOtp(newOtp);
      }
      setError('');
    }
  };

  // ── Verify OTP Code (Mock API Call) ────────────
  const verifyOtpCode = (code: string) => {
    setIsVerifying(true);
    setError('');

    setTimeout(() => {
      if (code === '123456') {
        setIsVerifying(false);
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: 'MainTabs' }],
          })
        );
      } else {
        setIsVerifying(false);
        setError('Incorrect OTP. Try entering 123456 for testing.');
        triggerShake();
        setOtp(Array(6).fill(''));
        inputRefs.current[0]?.focus();
      }
    }, 1500);
  };

  // ── Resend OTP Code (Mock API Call) ────────────
  const handleResendOtp = () => {
    setCountdown(45);
    setOtp(Array(6).fill(''));
    setError('');
    inputRefs.current[0]?.focus();
    alert('A new OTP has been sent to ' + phone);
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
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={palette.neutral800} />
          </TouchableOpacity>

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
            <Typography variant="caption" color="primary" style={styles.testHintText}>
              💡 Testing Hint: Enter <Typography variant="caption" color="primary" style={styles.boldText}>123456</Typography> to verify successfully. Any other code will trigger error styling and shake animations.
            </Typography>
          </View>

          <Animated.View
            style={[
              styles.otpContainer,
              { transform: [{ translateX: shakeOffset }] },
            ]}
          >
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                style={[
                  styles.otpInputBox,
                  {
                    borderColor: error
                      ? palette.error500
                      : digit
                      ? palette.brand500
                      : palette.neutral300,
                    backgroundColor: error ? palette.error100 : palette.white,
                  },
                ]}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleInputChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                selectTextOnFocus
                editable={!isVerifying}
                textAlign="center"
              />
            ))}
          </Animated.View>

          {error ? (
            <Typography variant="caption" color="error" align="center" style={styles.errorText}>
              {error}
            </Typography>
          ) : null}

          <View style={styles.timerContainer}>
            {countdown > 0 ? (
              <Typography variant="bodySmall" color="textSecondary">
                Resend OTP in{' '}
                <Typography variant="bodySmall" color="textPrimary" style={styles.timerBold}>
                  {formattedTime()}
                </Typography>
              </Typography>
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
            onPress={() => verifyOtpCode(otp.join(''))}
            loading={isVerifying}
            disabled={isVerifying || otp.join('').length < 6}
            style={styles.verifyButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
