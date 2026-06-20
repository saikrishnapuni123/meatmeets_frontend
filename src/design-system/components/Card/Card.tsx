import React from 'react';
import { View, TouchableOpacity, ViewStyle, TouchableOpacityProps, StyleProp } from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth, shadows } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

export interface CardProps extends TouchableOpacityProps {
  children: React.ReactNode;
  elevation?: keyof typeof shadows;
  style?: StyleProp<ViewStyle>;
}

export const Card: React.FC<CardProps> = ({
  children,
  elevation = 'xs',
  style,
  onPress,
  ...props
}) => {
  const { theme } = useTheme();

  const cardStyle: ViewStyle = {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: borderRadius.md,
    borderWidth: borderWidth.thin,
    padding: spacing[3],
    ...shadows[elevation],
  };

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        style={[cardStyle, style]}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[cardStyle, style]}>
      {children}
    </View>
  );
};
