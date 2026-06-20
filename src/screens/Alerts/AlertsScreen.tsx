import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../design-system/themes/ThemeContext';
import {
  Typography,
  Card,
} from '../../design-system/components';
import { getStyles } from './AlertsScreen.styles';

const ALERTS = [
  {
    id: '1',
    type: 'promo',
    title: 'Weekend BBQ Special!',
    description: 'Get 20% off all premium beef cuts including Wagyu Ribeye and Tomahawk. Use code: BBQ20',
    time: '2 hours ago',
    unread: true,
    icon: 'flame',
    color: '#E65100',
  },
  {
    id: '2',
    type: 'restock',
    title: 'Fresh Restock Alert',
    description: 'A new shipment of Japanese Miyazaki A5 Wagyu has just arrived. Order before it sells out!',
    time: '5 hours ago',
    unread: true,
    icon: 'restaurant',
    color: '#2E7D32',
  },
  {
    id: '3',
    type: 'order',
    title: 'Order Delivered 🎉',
    description: 'Your order #MM-9831 has been successfully delivered. Enjoy your premium cuts!',
    time: 'Yesterday',
    unread: false,
    icon: 'checkmark-circle',
    color: '#1565C0',
  },
  {
    id: '4',
    type: 'system',
    title: 'Welcome to MeatMeets!',
    description: 'Thank you for choosing MeatMeets. Complete your profile details to unlock personalized recommendations.',
    time: '3 days ago',
    unread: false,
    icon: 'heart',
    color: '#C8201E',
  },
];

export default function AlertsScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="h2">Alerts</Typography>
        <TouchableOpacity>
          <Typography variant="bodySmall" color="primary" style={{ fontWeight: '600' }}>
            Mark all as read
          </Typography>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.listContainer}>
          {ALERTS.map((alert) => (
            <Card
              key={alert.id}
              elevation="xs"
              style={[
                styles.alertCard,
                {
                  borderColor: alert.unread ? theme.colors.primary : theme.colors.border,
                },
              ]}
            >
              {/* Icon Container */}
              <View style={[styles.iconContainer, { backgroundColor: alert.color + '15' }]}>
                <Ionicons name={alert.icon as any} size={24} color={alert.color} />
              </View>

              {/* Text Details */}
              <View style={styles.textContainer}>
                <View style={styles.cardHeader}>
                  <Typography variant="body" style={{ fontWeight: 'bold' }}>{alert.title}</Typography>
                  {alert.unread && (
                    <View style={[styles.unreadDot, { backgroundColor: theme.colors.primary }]} />
                  )}
                </View>
                
                <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: 4, lineHeight: 18 }}>
                  {alert.description}
                </Typography>

                <View style={styles.cardFooter}>
                  <Ionicons name="time-outline" size={12} color={theme.colors.textDisabled} />
                  <Typography variant="caption" color="textDisabled" style={{ marginLeft: 4 }}>
                    {alert.time}
                  </Typography>
                </View>
              </View>

              {/* Action Chevron */}
              <Ionicons name="chevron-forward" size={16} color={theme.colors.textDisabled} style={styles.chevron} />
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
