// ─────────────────────────────────────────────
// MeatMeets — Login Screen
// Route: AuthStack/Login
// ─────────────────────────────────────────────
import React, { useState } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { palette } from '../../../design-system/tokens/colors';
import { fontFamily } from '../../../design-system/tokens/typography';
import { Typography, Input, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { useApp } from '../../../context/AppContext';
import { styles } from './Login.styles';

type LoginNavProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export default function LoginScreen() {
  const navigation = useNavigation<LoginNavProp>();
  const { login, sendOtp } = useApp();
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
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

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    setTimeout(() => {
      setGoogleLoading(false);
      // login() sets user.loggedIn = true; RootNavigator switches to MainTabs automatically.
      login('google@meatmeets.in');
    }, 1500);
  };

  const handleSignupRedirect = () => {
    navigation.navigate('Signup');
  };

  const handleForgotRedirect = () => {
    navigation.navigate('ForgotPassword');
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
              disabled={isLoading || googleLoading}
              style={styles.primaryButton}
            />

            <TouchableOpacity onPress={handleForgotRedirect} style={styles.forgotLink}>
              <Typography variant="bodySmall" color="textSecondary" align="center">
                Need admin password recovery?{' '}
                <Text style={{ color: palette.brand500, fontFamily: fontFamily.bold }}>
                  Click here
                </Text>
              </Typography>
            </TouchableOpacity>
          </View>

          <View style={styles.dividerContainer}>
            <View style={styles.horizontalLine} />
            <Typography variant="caption" color="textDisabled" style={styles.dividerText}>
              OR
            </Typography>
            <View style={styles.horizontalLine} />
          </View>

          <Button
            title="Continue with Google"
            variant="outline"
            onPress={handleGoogleLogin}
            loading={googleLoading}
            disabled={isLoading || googleLoading}
            style={styles.googleButton}
            leftIcon={
              <Ionicons name="logo-google" size={20} color={palette.neutral700} style={styles.googleIcon} />
            }
          />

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
