import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from '../../design-system/components';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Typography variant="h2">Login</Typography>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
