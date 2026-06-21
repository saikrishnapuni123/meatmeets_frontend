import React, { useMemo, useEffect, useRef } from 'react';
import {
  View,
  SectionList,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp, Notification } from '../../context/AppContext';
import {
  NotificationItem,
  NotificationType,
  Typography,
  EmptyState,
  Badge,
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

const AnimatedHeader = ({ title, count }: { title: string; count: number }) => {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        styles.sectionHeader,
        {
          opacity,
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <Typography variant="bodySmall" style={{ fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {title}
      </Typography>
      <Badge label={`${count}`} variant="neutral" />
    </Animated.View>
  );
};

export default function NotificationsScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    dismissNotification,
  } = useApp();

  const unreadCount = notifications.filter((n) => n.isUnread).length;

  const groupedSections = useMemo(() => {
    const today = notifications.filter((n) => n.dateGroup === 'Today');
    const yesterday = notifications.filter((n) => n.dateGroup === 'Yesterday');
    const earlier = notifications.filter((n) => n.dateGroup === 'Earlier');

    const sections = [];
    if (today.length > 0) {
      sections.push({ title: 'Today', data: today });
    }
    if (yesterday.length > 0) {
      sections.push({ title: 'Yesterday', data: yesterday });
    }
    if (earlier.length > 0) {
      sections.push({ title: 'Earlier', data: earlier });
    }
    return sections;
  }, [notifications]);

  const handleNotificationPress = (item: NotificationType) => {
    markNotificationRead(item.id);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
          </TouchableOpacity>
          <Typography variant="h2" style={{ marginLeft: gap.sm }}>
            Notifications
          </Typography>
          {unreadCount > 0 && (
            <Badge
              label={`${unreadCount} unread`}
              variant="error"
              style={{ marginLeft: gap.sm }}
            />
          )}
        </View>

        {unreadCount > 0 && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={markAllNotificationsRead}
          >
            <Typography variant="bodySmall" color="primary" style={{ fontWeight: '600' }}>
              Mark all read
            </Typography>
          </TouchableOpacity>
        )}
      </View>

      {/* Section List */}
      {notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            emoji="🔔"
            title="All Caught Up!"
            subtitle="You don't have any notifications right now. We will notify you when things happen!"
          />
        </View>
      ) : (
        <SectionList
          sections={groupedSections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          stickySectionHeadersEnabled
          renderSectionHeader={({ section: { title, data } }) => (
            <AnimatedHeader title={title} count={data.length} />
          )}
          renderItem={({ item }) => {
            const mappedNotification: NotificationType = {
              id: item.id,
              type: item.type,
              title: item.title,
              message: item.message,
              timestamp: item.timestamp,
              isUnread: item.isUnread,
            };

            return (
              <NotificationItem
                notification={mappedNotification}
                onPress={handleNotificationPress}
                onDismiss={dismissNotification}
              />
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: 56,
    paddingBottom: inset.base,
    borderBottomWidth: borderWidth.thin,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: inset.base,
    paddingTop: inset.lg,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  listContent: {
    paddingHorizontal: screenPadding.horizontal,
    paddingBottom: 120,
  },
});
