import React from 'react';
import { View, TouchableOpacity, StyleSheet, StyleProp, ViewStyle, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';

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

  const BTN_WIDTH = isSmall ? 28 : 36;
  const CONTAINER_H = isSmall ? 32 : 42;
  const ICON_SIZE = isSmall ? 13 : 17;
  const FONT_SIZE = isSmall ? 13 : 15;

  return (
    <View
      style={[
        styles.container,
        {
          height: CONTAINER_H,
          borderColor: theme.colors.border,
        },
        style,
      ]}
    >
      <TouchableOpacity
        onPress={onDecrement}
        activeOpacity={0.7}
        style={[
          styles.btn,
          {
            width: BTN_WIDTH,
            backgroundColor: theme.colors.backgroundAlt,
          },
        ]}
      >
        <Ionicons name="remove" size={ICON_SIZE} color={theme.colors.textPrimary} />
      </TouchableOpacity>

      <Text
        style={[
          styles.countText,
          { fontSize: FONT_SIZE, color: theme.colors.textPrimary },
        ]}
      >
        {quantity}
      </Text>

      <TouchableOpacity
        onPress={onIncrement}
        activeOpacity={0.7}
        style={[
          styles.btn,
          {
            width: BTN_WIDTH,
            backgroundColor: theme.colors.backgroundAlt,
          },
        ]}
      >
        <Ionicons name="add" size={ICON_SIZE} color={theme.colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    // stretch so children fill the full interior height — no top/bottom gaps
    alignItems: 'stretch',
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
    // no paddingHorizontal — buttons flush against left/right border
    overflow: 'hidden',
  },
  btn: {
    // no explicit height — stretches to fill container interior
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontWeight: '700',
  },
});
