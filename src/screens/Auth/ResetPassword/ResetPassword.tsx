// ─────────────────────────────────────────────
// MeatMeets — Reset Password Screen
// Route: AuthStack/ResetPassword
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
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Input, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { styles } from './ResetPassword.styles';

type ResetRouteProp = RouteProp<AuthStackParamList, 'ResetPassword'>;
type ResetNavProp = NativeStackNavigationProp<AuthStackParamList, 'ResetPassword'>;

interface Errors {
  password?: string;
  confirmPassword?: string;
}

export default function ResetPasswordScreen() {
  const navigation = useNavigation<ResetNavProp>();
  const route = useRoute<ResetRouteProp>();
  const { token } = route.params;

  // ── States ────────────────────────────────────
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): boolean => {
    const tempErrors: Errors = {};
    let isValid = true;

    if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleResetPassword = () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleBackToLogin = () => {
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
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBackToLogin}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={palette.neutral800} />
          </TouchableOpacity>

          {!isSuccess ? (
            <View style={styles.innerContent}>
              <View style={styles.header}>
                <Typography variant="h1" style={styles.title}>
                  Reset Password
                </Typography>
                <Typography variant="body" color="textSecondary" style={styles.subtitle}>
                  Create a new secure password for your MeatMeets account.
                </Typography>
              </View>

              <View style={styles.tokenBadge}>
                <Typography variant="caption" color="textSecondary">
                  Token: <Typography variant="caption" color="primary" style={styles.tokenText}>{token}</Typography>
                </Typography>
              </View>

              <View style={styles.form}>
                <Typography variant="label" color="textSecondary" style={styles.inputLabel}>
                  New Password
                </Typography>
                <Input
                  placeholder="Enter new password"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  leftIcon={<Ionicons name="lock-closed-outline" size={20} color={palette.neutral500} />}
                  rightIcon={
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color={palette.neutral500}
                    />
                  }
                  onRightIconPress={() => setShowPassword((prev) => !prev)}
                  editable={!isLoading}
                />
                {errors.password ? (
                  <Typography variant="caption" color="error" style={styles.errorText}>
                    {errors.password}
                  </Typography>
                ) : null}

                <View style={styles.inputSpacer} />

                <Typography variant="label" color="textSecondary" style={styles.inputLabel}>
                  Confirm Password
                </Typography>
                <Input
                  placeholder="Re-enter new password"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                  }}
                  leftIcon={<Ionicons name="lock-closed-outline" size={20} color={palette.neutral500} />}
                  rightIcon={
                    <Ionicons
                      name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color={palette.neutral500}
                    />
                  }
                  onRightIconPress={() => setShowConfirmPassword((prev) => !prev)}
                  editable={!isLoading}
                />
                {errors.confirmPassword ? (
                  <Typography variant="caption" color="error" style={styles.errorText}>
                    {errors.confirmPassword}
                  </Typography>
                ) : null}

                <Button
                  title="Reset Password"
                  onPress={handleResetPassword}
                  loading={isLoading}
                  disabled={isLoading}
                  style={styles.primaryButton}
                />
              </View>
            </View>
          ) : (
            <View style={styles.successContainer}>
              <View style={styles.successIconBadge}>
                <Ionicons name="shield-checkmark" size={48} color={palette.success500} />
              </View>
              <Typography variant="h2" align="center" style={styles.successTitle}>
                Password Reset!
              </Typography>
              <Typography variant="body" color="textSecondary" align="center" style={styles.successSubtitle}>
                Your password has been changed successfully. You can now use your new password to log in.
              </Typography>
              <Button
                title="Go to Login"
                onPress={handleBackToLogin}
                style={styles.backToLoginButton}
              />
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
