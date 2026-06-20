import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from '../../design-system/components';

export default function OTPVerificationScreen() {
  return (
    <View style={styles.container}>
      <Typography variant="h2">OTP Verification</Typography>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
