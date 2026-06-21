import React from 'react';
import { View, TouchableOpacity, StyleSheet, StyleProp, ViewStyle, TouchableOpacityProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { inset, gap } from '../../tokens/spacing';
import { borderRadius } from '../../tokens/shape';
import { fontFamily } from '../../tokens/typography';

export interface ListItemProps extends TouchableOpacityProps {
  /** The main title text */
  title: string;
  /** Name of the left icon from Ionicons */
  iconName?: keyof typeof Ionicons.glyphMap;
  /** Color of the left icon (defaults to primary) */
  iconColor?: string;
  /** Background color of the left icon container (defaults to primaryLight) */
  iconBgColor?: string;
  /** Whether to hide the colored icon background wrapper */
  noIconBackground?: boolean;
  /** Custom right side component (e.g. Switch, badge, or text). If omitted and onPress is provided, shows a chevron */
  rightComponent?: React.ReactNode;
  /** Whether to show the chevron-forward icon on the right (defaults to true if onPress is present and no rightComponent is provided) */
  showChevron?: boolean;
  /** Whether the row style is destructive (e.g. red colors for Delete Account) */
  isDestructive?: boolean;
  /** Additional row container styles */
  containerStyle?: StyleProp<ViewStyle>;
}

export const ListItem: React.FC<ListItemProps> = ({
  title,
  iconName,
  iconColor,
  iconBgColor,
  noIconBackground = false,
  rightComponent,
  showChevron,
  isDestructive = false,
  containerStyle,
  onPress,
  ...touchableProps
}) => {
  const { theme } = useTheme();

  // Determine colors based on destructive state
  const activeIconColor = isDestructive
    ? theme.colors.error
    : (iconColor || theme.colors.primary);
    
  const activeIconBgColor = isDestructive
    ? theme.colors.errorLight
    : (iconBgColor || theme.colors.primaryLight);

  const activeTextColor = isDestructive ? 'error' : 'textPrimary';

  const renderLeftIcon = () => {
    if (!iconName) return null;
    if (noIconBackground) {
      return (
        <Ionicons name={iconName} size={22} color={activeIconColor} />
      );
    }
    return (
      <View style={[styles.iconWrapper, { backgroundColor: activeIconBgColor }]}>
        <Ionicons name={iconName} size={18} color={activeIconColor} />
      </View>
    );
  };

  const hasOnPress = onPress !== undefined;
  const shouldShowChevron = showChevron ?? (hasOnPress && !rightComponent);

  return (
    <TouchableOpacity
      activeOpacity={hasOnPress ? 0.7 : 1}
      onPress={onPress}
      disabled={!hasOnPress}
      style={[styles.container, containerStyle]}
      {...touchableProps}
    >
      <View style={styles.leftContainer}>
        {renderLeftIcon()}
        <Typography
          variant="body"
          color={activeTextColor}
          style={[styles.title, { marginLeft: iconName ? gap.base : 0 }]}
        >
          {title}
        </Typography>
      </View>

      <View style={styles.rightContainer}>
        {rightComponent}
        {shouldShowChevron && (
          <Ionicons
            name="chevron-forward"
            size={18}
            color={isDestructive ? theme.colors.error : theme.colors.textDisabled}
            style={{ marginLeft: gap.sm }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: inset.base,
    paddingHorizontal: inset.md,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
