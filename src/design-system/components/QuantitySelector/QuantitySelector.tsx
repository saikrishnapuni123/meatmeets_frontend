import React from 'react';
import { View, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

export interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  style?: StyleProp<ViewStyle>;
  size?: 'small' | 'medium';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  style,
  size = 'medium',
}) => {
  const { theme } = useTheme();
  const isSmall = size === 'small';

  const selectorStyle = {
    height: isSmall ? 36 : 46,
    borderColor: theme.colors.border,
    paddingHorizontal: 2,
  };

  const btnStyle: ViewStyle = {
    width: isSmall ? 32 : 42,
    height: '100%',
    backgroundColor: theme.colors.backgroundAlt,
  };

  return (
    <View style={[styles.container, selectorStyle, style]}>
      <TouchableOpacity
        onPress={onDecrement}
        style={[styles.btn, btnStyle]}
        activeOpacity={0.7}
      >
        <Ionicons name="remove" size={isSmall ? 14 : 18} color={theme.colors.textPrimary} />
      </TouchableOpacity>

      <Typography
        variant={isSmall ? 'bodySmall' : 'body'}
        style={[styles.text, { fontSize: isSmall ? 13 : 15 }]}
      >
        {quantity}
      </Typography>

      <TouchableOpacity
        onPress={onIncrement}
        style={[styles.btn, btnStyle]}
        activeOpacity={0.7}
      >
        <Ionicons name="add" size={isSmall ? 14 : 18} color={theme.colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
    justifyContent: 'space-between',
  },
  btn: {
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    marginHorizontal: spacing[3],
    minWidth: 20,
    textAlign: 'center',
    fontFamily: 'Inter_700Bold',
  },
});
