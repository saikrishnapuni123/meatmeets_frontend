import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../design-system/components';
import { borderRadius, borderWidth } from '../design-system/tokens/shape';
import { gap, inset } from '../design-system/tokens/spacing';
import { useTheme } from '../design-system/themes/ThemeContext';
import { useApp } from '../context/AppContext';

/** Says that we deliver only on Sundays, and which Sunday an order placed now arrives. */
export function SundayNotice() {
  const { theme } = useTheme();
  const { bill } = useApp();
  return (
    <View
      style={[
        styles.box,
        { backgroundColor: theme.colors.surface, borderColor: theme.colors.accent },
      ]}
    >
      <Ionicons name="calendar-outline" size={22} color={theme.colors.accent} />
      <View style={styles.text}>
        <Typography variant="label">We deliver only on Sundays</Typography>
        {bill.deliveryDay ? (
          <Typography variant="bodySmall" color="textSecondary">
            Order now, expected delivery {bill.deliveryDay}
          </Typography>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: gap.base,
    padding: inset.md,
    marginTop: inset.md,
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
  },
  text: {
    flex: 1,
  },
});
