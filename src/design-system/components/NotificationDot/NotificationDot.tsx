import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius } from '../../tokens/shape';

export interface NotificationDotProps {
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export const NotificationDot: React.FC<NotificationDotProps> = ({ color, style }) => {
  const { theme } = useTheme();
  const dotColor = color || theme.colors.primary;

  return (
    <View
      style={[
        styles.dot,
        { backgroundColor: dotColor },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  dot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
  },
});
