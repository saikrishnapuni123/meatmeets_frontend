import React from 'react';
import { View, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { fontFamily } from '../../tokens/typography';

export interface WeightSelectorProps {
  weights?: string[];
  selectedWeight: string;
  onSelectWeight: (weight: string) => void;
  style?: StyleProp<ViewStyle>;
}

export const WeightSelector: React.FC<WeightSelectorProps> = ({
  weights = ['250g', '500g', '1kg'],
  selectedWeight,
  onSelectWeight,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]}>
      {weights.map((weight) => {
        const isSelected = selectedWeight === weight;
        return (
          <TouchableOpacity
            key={weight}
            activeOpacity={0.8}
            onPress={() => onSelectWeight(weight)}
            style={[
              styles.option,
              {
                backgroundColor: isSelected ? theme.colors.primaryLight : theme.colors.surface,
                borderColor: isSelected ? theme.colors.primary : theme.colors.border,
              },
            ]}
          >
            <Typography
              variant="bodySmall"
              style={[
                styles.optionText,
                { color: isSelected ? theme.colors.primary : theme.colors.textSecondary },
              ]}
            >
              {weight}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  option: {
    flex: 1,
    height: 44,
    borderRadius: borderRadius.md,
    borderWidth: borderWidth.base,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    fontFamily: fontFamily.bold,
  },
});
