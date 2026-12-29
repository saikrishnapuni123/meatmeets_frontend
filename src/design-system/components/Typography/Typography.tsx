import React from 'react';
import { Platform, Text, TextProps, StyleProp, TextStyle } from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { textStyles } from '../../tokens/typography';

export interface TypographyProps extends TextProps {
  variant?: keyof typeof textStyles;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}

/**
 * Some Android phones draw text slightly wider than it was measured, and the last letter or word
 * drops to a second line nobody sees. A space at the end gives it room and isn't visible.
 */
const ROOM = Platform.OS === 'android' ? ' ' : null;

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color,
  align = 'auto',
  style,
  children,
  ...props
}) => {
  const { theme } = useTheme();

  // Resolve color from theme or use custom string, default to textPrimary
  const resolvedColor = color
    ? (theme.colors[color as keyof typeof theme.colors] || color)
    : theme.colors.textPrimary;

  const fontStyle = textStyles[variant];

  return (
    <Text
      style={[
        {
          color: resolvedColor,
          textAlign: align,
        },
        fontStyle,
        style,
      ]}
      {...props}
    >
      {children}
      {ROOM}
    </Text>
  );
};
