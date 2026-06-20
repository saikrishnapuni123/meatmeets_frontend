// ─────────────────────────────────────────────
// MeatMeets — Forgot Password Screen
// Route: AuthStack/ForgotPassword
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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Input, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { styles } from './ForgotPassword.styles';

type ForgotNavProp = NativeStackNavigationProp<AuthStackParamList, 'ForgotPassword'>;

export default function ForgotPasswordScreen() {
  const navigation = useNavigation<ForgotNavProp>();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSendLink = () => {
    setError('');
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1500);
  };

  const handleSimulateLinkClick = () => {
    navigation.navigate('ResetPassword', { token: 'mock-token-xyz-123' });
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

          {!isSent ? (
            <View style={styles.innerContent}>
              <View style={styles.header}>
                <Typography variant="h1" style={styles.title}>
                  Forgot Password
                </Typography>
                <Typography variant="body" color="textSecondary" style={styles.subtitle}>
                  Enter your email address below, and we'll send you a link to reset your account password.
                </Typography>
              </View>

              <View style={styles.form}>
                <Typography variant="label" color="textSecondary" style={styles.inputLabel}>
                  Email Address
                </Typography>
                <Input
                  placeholder="chef@meatmeets.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (error) setError('');
                  }}
                  leftIcon={<Ionicons name="mail-outline" size={20} color={palette.neutral500} />}
                  editable={!isLoading}
                />

                {error ? (
                  <Typography variant="caption" color="error" style={styles.errorText}>
                    {error}
                  </Typography>
                ) : null}

                <Button
                  title="Send Reset Link"
                  onPress={handleSendLink}
                  loading={isLoading}
                  disabled={isLoading}
                  style={styles.primaryButton}
                />
              </View>
            </View>
          ) : (
            <View style={styles.successContainer}>
              <View style={styles.successIconBadge}>
                <Ionicons name="checkmark-circle" size={48} color={palette.success500} />
              </View>
              <Typography variant="h2" align="center" style={styles.successTitle}>
                Reset Link Sent!
              </Typography>
              <Typography variant="body" color="textSecondary" align="center" style={styles.successSubtitle}>
                A password reset link has been successfully generated and sent to {email}.
              </Typography>

              <View style={styles.simulationCard}>
                <Typography variant="caption" color="primary" style={styles.simText}>
                  🛠️ Developer Simulator: In a production environment, the user would click the link in their email inbox. Click below to simulate opening the link.
                </Typography>
                <Button
                  title="Open Simulation Link"
                  variant="outline"
                  onPress={handleSimulateLinkClick}
                  style={styles.simButton}
                />
              </View>

              <Button
                title="Back to Login"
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
