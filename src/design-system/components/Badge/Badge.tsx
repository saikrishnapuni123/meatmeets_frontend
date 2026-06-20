import React from 'react';
import { View, StyleSheet, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { Typography } from '../Typography';
import { borderRadius } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

export interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'info' | 'neutral' | 'error';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  style,
  textStyle,
}) => {
  const { theme } = useTheme();

  let badgeBgColor = theme.colors.primaryLight;
  let labelColor = 'primary';

  switch (variant) {
    case 'primary':
      badgeBgColor = theme.colors.primaryLight;
      labelColor = 'primary';
      break;
    case 'success':
      badgeBgColor = theme.colors.successLight;
      labelColor = 'success';
      break;
    case 'warning':
      badgeBgColor = theme.colors.warningLight;
      labelColor = 'warning';
      break;
    case 'info':
      badgeBgColor = theme.colors.infoLight;
      labelColor = 'info';
      break;
    case 'error':
      badgeBgColor = theme.colors.errorLight;
      labelColor = 'error';
      break;
    case 'neutral':
      badgeBgColor = theme.colors.backgroundAlt;
      labelColor = 'textSecondary';
      break;
  }

  return (
    <View style={[styles.badge, { backgroundColor: badgeBgColor }, style]}>
      <Typography
        variant="overline"
        color={labelColor}
        style={[styles.badgeText, textStyle]}
      >
        {label}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: borderRadius.xs,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
});
