// ─────────────────────────────────────────────
// MeatMeets — Signup Screen
// Route: AuthStack/Signup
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

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Input, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { useApp } from '../../../context/AppContext';
import { styles } from './Signup.styles';

type SignupNavProp = NativeStackNavigationProp<AuthStackParamList, 'Signup'>;

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export default function SignupScreen() {
  const navigation = useNavigation<SignupNavProp>();
  const { sendOtp } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!name.trim()) {
      tempErrors.name = 'Full name is required';
      isValid = false;
    }

    const cleanedPhone = phone.replace(/[^0-9]/g, '');
    if (cleanedPhone.length < 10) {
      tempErrors.phone = 'Please enter a valid 10-digit mobile number';
      isValid = false;
    }

    if (email.trim() && !/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const cleaned = phone.replace(/[^0-9]/g, '');
      const fullPhone = `+91${cleaned}`;
      await sendOtp(fullPhone, 'signup');
      setIsLoading(false);
      navigation.navigate('OTPVerification', {
        phone: fullPhone,
        isSignup: true,
        name: name,
        email: email,
      });
    } catch (err: any) {
      setIsLoading(false);
      setErrors((prev) => ({
        ...prev,
        phone: err?.message || 'Failed to send OTP. Please try again.',
      }));
    }
  };

  const handleLoginRedirect = () => {
    navigation.navigate('Login');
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
            <Typography variant="h1" style={styles.title}>
              Create Account
            </Typography>
            <Typography variant="body" color="textSecondary" style={styles.subtitle}>
              Sign up to enjoy hyper-fresh meats delivered in Hyderabad
            </Typography>
          </View>

          <View style={styles.form}>
            <Typography variant="label" color="textSecondary" style={styles.inputLabel}>
              Full Name
            </Typography>
            <Input
              placeholder="Gourmet Chef"
              autoCapitalize="words"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              editable={!isLoading}
              containerStyle={errors.name ? styles.inputErrorBorder : undefined}
            />
            {errors.name ? (
              <Typography variant="caption" color="error" style={styles.errorText}>
                {errors.name}
              </Typography>
            ) : null}

            <View style={styles.inputSpacer} />

            <Typography variant="label" color="textSecondary" style={styles.inputLabel}>
              Mobile Number
            </Typography>
            <Input
              placeholder="98765 43210"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(text) => {
                setPhone(text);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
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
              containerStyle={errors.phone ? styles.inputErrorBorder : undefined}
            />
            {errors.phone ? (
              <Typography variant="caption" color="error" style={styles.errorText}>
                {errors.phone}
              </Typography>
            ) : null}

            <View style={styles.inputSpacer} />

            <Typography variant="label" color="textSecondary" style={styles.inputLabel}>
              Email Address (Optional)
            </Typography>
            <Input
              placeholder="chef@meatmeets.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              editable={!isLoading}
              containerStyle={errors.email ? styles.inputErrorBorder : undefined}
            />
            {errors.email ? (
              <Typography variant="caption" color="error" style={styles.errorText}>
                {errors.email}
              </Typography>
            ) : null}

            <Typography variant="caption" color="textSecondary" style={styles.termsText}>
              By continuing, you agree to our Terms of Service & Privacy Policy.
            </Typography>

            <Button
              title="Create Account"
              onPress={handleSignup}
              loading={isLoading}
              disabled={isLoading}
              style={styles.primaryButton}
            />
          </View>

          <View style={styles.footer}>
            <Typography variant="body" color="textSecondary" align="center">
              Already have an account?{' '}
              <Text
                style={[styles.loginBold, { color: palette.brand500 }]}
                onPress={handleLoginRedirect}
              >
                Login
              </Text>
            </Typography>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
