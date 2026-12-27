import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Typography } from '../Typography';
import { Button } from '../Button';
import { spacing } from '../../tokens/spacing';
import { fontFamily } from '../../tokens/typography';

export interface EmptyStateProps {
  emoji?: string;
  title: string;
  subtitle?: string;
  buttonTitle?: string;
  onButtonPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  emoji = '🥩',
  title,
  subtitle,
  buttonTitle,
  onButtonPress,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Typography style={styles.emoji}>{emoji}</Typography>
      <Typography variant="h2" align="center" style={styles.title}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="body" color="textSecondary" align="center" style={styles.subtitle}>
          {subtitle}
        </Typography>
      ) : null}
      {buttonTitle && onButtonPress ? (
        <Button title={buttonTitle} onPress={onButtonPress} style={styles.btn} />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[6],
    width: '100%',
  },
  emoji: {
    fontSize: 54,
    lineHeight: 64,
    marginBottom: spacing[4],
  },
  title: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[1.5],
  },
  subtitle: {
    lineHeight: 20,
    marginBottom: spacing[6],
  },
  btn: {
    paddingHorizontal: spacing[6],
  },
});
