import React from 'react';
import { Text, TextProps, StyleProp, TextStyle } from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { textStyles } from '../../tokens/typography';

export interface TypographyProps extends TextProps {
  variant?: keyof typeof textStyles;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}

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
    </Text>
  );
};
