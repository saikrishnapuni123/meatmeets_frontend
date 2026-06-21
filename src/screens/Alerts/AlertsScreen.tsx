import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Card,
  EmptyState,
} from '../../design-system/components';
import { getStyles } from './AlertsScreen.styles';

export default function AlertsScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { notifications, markAllNotificationsRead, markNotificationRead } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="h2">Alerts</Typography>
        {notifications.some((n) => n.isUnread) && (
          <TouchableOpacity onPress={markAllNotificationsRead}>
            <Typography variant="bodySmall" color="primary" style={{ fontWeight: '600' }}>
              Mark all as read
            </Typography>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.listContainer}>
          {notifications.length === 0 ? (
            <EmptyState
              emoji="🔔"
              title="No alerts yet"
              subtitle="We'll notify you when there's an update on your order or promo."
            />
          ) : (
            notifications.map((notification) => {
              let icon = 'notifications-outline';
              let color = '#7A7571';

              if (notification.type === 'order_update') {
                icon = 'bicycle-outline';
                color = '#1565C0';
              } else if (notification.type === 'promo') {
                icon = 'flame-outline';
                color = '#E65100';
              } else if (notification.type === 'delivery') {
                icon = 'checkmark-circle-outline';
                color = '#2E7D32';
              } else if (notification.type === 'system') {
                icon = 'heart-outline';
                color = '#C8201E';
              }

              return (
                <TouchableOpacity
                  key={notification.id}
                  activeOpacity={0.8}
                  onPress={() => markNotificationRead(notification.id)}
                >
                  <Card
                    elevation="xs"
                    style={[
                      styles.alertCard,
                      {
                        borderColor: notification.isUnread ? theme.colors.primary : theme.colors.border,
                      },
                    ]}
                  >
                    {/* Icon Container */}
                    <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
                      <Ionicons name={icon as any} size={24} color={color} />
                    </View>

                    {/* Text Details */}
                    <View style={styles.textContainer}>
                      <View style={styles.cardHeader}>
                        <Typography variant="body" style={{ fontWeight: 'bold' }}>
                          {notification.title}
                        </Typography>
                        {notification.isUnread && (
                          <View style={[styles.unreadDot, { backgroundColor: theme.colors.primary }]} />
                        )}
                      </View>
                      
                      <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: 4, lineHeight: 18 }}>
                        {notification.message}
                      </Typography>

                      <View style={styles.cardFooter}>
                        <Ionicons name="time-outline" size={12} color={theme.colors.textDisabled} />
                        <Typography variant="caption" color="textDisabled" style={{ marginLeft: 4 }}>
                          {notification.timestamp}
                        </Typography>
                      </View>
                    </View>

                    {/* Action Chevron */}
                    <Ionicons name="chevron-forward" size={16} color={theme.colors.textDisabled} style={styles.chevron} />
                  </Card>
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}
