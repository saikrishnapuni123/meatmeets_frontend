// ─────────────────────────────────────────────
// MeatMeets — Login Screen
// Route: AuthStack/Login
// ─────────────────────────────────────────────
import React, { useState } from 'react';
import {
  View,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Input, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { useApp } from '../../../context/AppContext';
import { styles } from './Login.styles';

type LoginNavProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export default function LoginScreen() {
  const navigation = useNavigation<LoginNavProp>();
  const { sendOtp } = useApp();
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    setError('');
    const cleaned = phone.replace(/[^0-9]/g, '');
    if (cleaned.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    setIsLoading(true);
    try {
      const fullPhone = `+91${cleaned}`;
      await sendOtp(fullPhone, 'login');
      setIsLoading(false);
      navigation.navigate('OTPVerification', {
        phone: fullPhone,
      });
    } catch (err: any) {
      setIsLoading(false);
      setError(err?.message || 'Failed to send OTP. Please try again.');
    }
  };

  const handleSignupRedirect = () => {
    navigation.navigate('Signup');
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
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <Typography variant="h2" color="white" style={styles.logoIcon}>
                🥩
              </Typography>
            </View>
            <Typography variant="h2" style={styles.title}>
              Welcome Back
            </Typography>
            <Typography variant="body" color="textSecondary" style={styles.subtitle}>
              Log in to order fresh cuts delivered to your door
            </Typography>
          </View>

          <View style={styles.form}>
            <Typography variant="label" color="textSecondary" style={styles.inputLabel}>
              Mobile Number
            </Typography>
            <Input
              placeholder="98765 43210"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(text) => {
                setPhone(text);
                if (error) setError('');
              }}
              leftIcon={
                <View style={styles.flagContainer}>
                  <Typography style={styles.flagEmoji}>🇮🇳</Typography>
                  <Typography variant="body" color="textPrimary" style={styles.countryCode}>
                    +91
                  </Typography>
                  <View style={styles.dividerLine} />
                </View>
              }
              maxLength={10}
              editable={!isLoading}
            />

            {error ? (
              <Typography variant="caption" color="error" style={styles.errorText}>
                {error}
              </Typography>
            ) : null}

            <Button
              title="Send OTP"
              onPress={handleSendOtp}
              loading={isLoading}
              disabled={isLoading}
              style={styles.primaryButton}
            />
          </View>

          <View style={styles.footer}>
            <Typography variant="body" color="textSecondary" align="center">
              New here?{' '}
              <Text
                style={[styles.signupBold, { color: palette.brand500 }]}
                onPress={handleSignupRedirect}
              >
                Create Account
              </Text>
            </Typography>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
