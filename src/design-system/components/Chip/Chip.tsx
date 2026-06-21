import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';
import { fontFamily } from '../../tokens/typography';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  variant?: 'primary' | 'neutral';
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  variant = 'primary',
}) => {
  const { theme } = useTheme();

  let activeBg = theme.colors.primary;
  let inactiveBg = theme.colors.surface;
  let activeText = theme.colors.onPrimary;
  let inactiveText = theme.colors.textSecondary;
  let activeBorder = theme.colors.primary;
  let inactiveBorder = theme.colors.border;

  if (variant === 'neutral') {
    activeBg = theme.colors.primaryLight;
    activeText = theme.colors.primary;
    activeBorder = theme.colors.primary;
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? activeBg : inactiveBg,
          borderColor: selected ? activeBorder : inactiveBorder,
        },
      ]}
    >
      <Typography
        variant="bodySmall"
        style={[
          styles.text,
          {
            color: selected ? activeText : inactiveText,
          },
        ]}
      >
        {label}
      </Typography>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[1.5],
    borderRadius: borderRadius.full,
    borderWidth: borderWidth.thin,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: fontFamily.semiBold,
  },
});
