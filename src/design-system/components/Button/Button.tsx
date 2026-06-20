import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, TextStyle, ActivityIndicator, StyleProp } from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { Typography } from '../Typography';
import { borderRadius } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  leftIcon,
  style,
  textStyle,
}) => {
  const { theme } = useTheme();

  let buttonStyle: ViewStyle = {};
  let labelColor: string = 'textOnBrand';

  switch (variant) {
    case 'primary':
      buttonStyle = { backgroundColor: theme.colors.primary };
      labelColor = 'textOnBrand';
      break;
    case 'secondary':
      buttonStyle = { backgroundColor: theme.colors.primaryLight };
      labelColor = 'primary';
      break;
    case 'outline':
      buttonStyle = {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: theme.colors.borderStrong,
      };
      labelColor = 'textPrimary';
      break;
    case 'danger':
      buttonStyle = { backgroundColor: theme.colors.error };
      labelColor = 'white';
      break;
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.baseButton,
        buttonStyle,
        (disabled || loading) && { opacity: 0.5 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" size="small" />
      ) : (
        <>
          {leftIcon}
          <Typography
            variant="button"
            color={labelColor}
            style={[styles.baseText, leftIcon ? { marginLeft: 8 } : {}, textStyle]}
          >
            {title}
          </Typography>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    height: 50,
    borderRadius: borderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[4],
  },
  baseText: {
    textAlign: 'center',
  },
});
