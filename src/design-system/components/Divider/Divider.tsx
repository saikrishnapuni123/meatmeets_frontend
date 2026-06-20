import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { borderWidth } from '../../tokens/shape';

export interface DividerProps {
  color?: string;
  thickness?: number;
  vertical?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Divider: React.FC<DividerProps> = ({
  color,
  thickness = borderWidth.thin,
  vertical = false,
  style,
}) => {
  const { theme } = useTheme();
  const dividerColor = color || theme.colors.border;

  return (
    <View
      style={[
        vertical ? styles.vertical : styles.horizontal,
        {
          backgroundColor: dividerColor,
          [vertical ? 'width' : 'height']: thickness,
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  horizontal: {
    width: '100%',
  },
  vertical: {
    height: '100%',
  },
});
