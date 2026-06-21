import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';

export interface IconButtonProps {
  /** The icon to render inside the button */
  icon: React.ReactNode;
  onPress?: () => void;
  /** Show a small coloured dot in the top-right corner */
  showDot?: boolean;
  dotColor?: string;
  /** Show a numbered badge in the top-right corner */
  badgeCount?: number;
  /** Size of the circular button (default 40) */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  showDot = false,
  dotColor,
  badgeCount,
  size = 40,
  style,
}) => {
  const { theme } = useTheme();
  const badgeColor = dotColor ?? theme.colors.primary;
  const hasBadge = typeof badgeCount === 'number' && badgeCount > 0;

  return (
    // Outer wrapper provides extra hit-area padding so the badge
    // is never clipped — the button itself is visually 'size × size'
    <View style={[styles.wrapper, style]}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={[
          styles.btn,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
          },
        ]}
      >
        {icon}
      </TouchableOpacity>

      {/* Notification dot — sits outside the button, anchored via wrapper */}
      {showDot && !hasBadge && (
        <View
          style={[
            styles.dot,
            { backgroundColor: badgeColor, borderColor: theme.colors.background },
          ]}
        />
      )}

      {/* Numbered badge — sits outside the button, anchored via wrapper */}
      {hasBadge && (
        <View
          style={[
            styles.badge,
            { backgroundColor: badgeColor, borderColor: theme.colors.background },
          ]}
        >
          <Text style={styles.badgeText}>
            {(badgeCount as number) > 99 ? '99+' : badgeCount}
          </Text>
        </View>
      )}
    </View>
  );
};

const BADGE_SIZE = 18;
const DOT_SIZE = 9;

const styles = StyleSheet.create({
  // Wrapper is slightly larger than the button so the badge
  // renders outside the button bounds without being clipped.
  wrapper: {
    // No explicit size — wraps the button naturally
  },
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borderWidth.thin,
  },
  // Dot: small indicator, no number
  dot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    borderWidth: 1.5,
  },
  // Badge: numbered pill
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 12,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
