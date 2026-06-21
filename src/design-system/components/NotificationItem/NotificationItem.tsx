import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { Card } from '../Card';
import { useTheme } from '../../themes/ThemeContext';
import { palette } from '../../tokens/colors';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';
import { fontFamily } from '../../tokens/typography';

export interface NotificationType {
  id: string;
  type: 'order_update' | 'promo' | 'delivery' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isUnread: boolean;
}

export interface NotificationItemProps {
  notification: NotificationType;
  onPress?: (notification: NotificationType) => void;
  onDismiss?: (id: string) => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onPress,
  onDismiss,
}) => {
  const { theme } = useTheme();

  let iconName: keyof typeof Ionicons.glyphMap = 'notifications';
  let iconColor = theme.colors.primary;
  let iconBg = theme.colors.primaryLight;

  if (notification.type === 'order_update') {
    iconName = 'bicycle';
    iconColor = theme.colors.info;
    iconBg = theme.colors.infoLight;
  } else if (notification.type === 'promo') {
    iconName = 'pricetag';
    iconColor = theme.colors.accent;
    iconBg = theme.colors.accentLight;
  } else if (notification.type === 'delivery') {
    iconName = 'location';
    iconColor = theme.colors.success;
    iconBg = theme.colors.successLight;
  }

  return (
    <Card
      onPress={() => onPress?.(notification)}
      style={[
        styles.container,
        {
          borderColor: theme.colors.border,
          backgroundColor: notification.isUnread ? theme.colors.surfaceRaised : theme.colors.surface,
        },
      ]}
      elevation={notification.isUnread ? 'xs' : 'none'}
    >
      <View style={styles.content}>
        {/* Unread dot indicator */}
        {notification.isUnread && (
          <View style={[styles.unreadDot, { backgroundColor: palette.info500 }]} />
        )}

        {/* Icon Badge */}
        <View style={[styles.iconBadge, { backgroundColor: iconBg, marginLeft: notification.isUnread ? 0 : 10 }]}>
          <Ionicons name={iconName} size={20} color={iconColor} />
        </View>

        {/* Text Details */}
        <View style={styles.textContainer}>
          <Typography variant="bodySmall" style={styles.title} numberOfLines={1}>
            {notification.title}
          </Typography>
          <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
            {notification.message}
          </Typography>
          <Typography variant="caption" color="textDisabled" style={{ marginTop: 6, fontSize: 10 }}>
            {notification.timestamp}
          </Typography>
        </View>

        {/* Dismiss Button */}
        {onDismiss && (
          <TouchableOpacity
            onPress={() => onDismiss(notification.id)}
            style={styles.dismissBtn}
            activeOpacity={0.7}
          >
            <Ionicons name="close-outline" size={18} color={theme.colors.textDisabled} />
          </TouchableOpacity>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[2],
    marginBottom: spacing[2],
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 4,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: spacing[3],
    marginRight: spacing[1],
  },
  title: {
    fontFamily: fontFamily.bold,
  },
  dismissBtn: {
    padding: spacing[2],
    alignSelf: 'flex-start',
  },
});
