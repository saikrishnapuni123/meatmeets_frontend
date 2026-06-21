import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Avatar,
  Typography,
  Divider,
  Button,
  Card,
  Badge,
  ListItem,
  ConfirmDialog,
} from '../../design-system/components';
import { inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

export default function ProfileScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { user, notifications, logout } = useApp();

  const unreadCount = notifications.filter((n) => n.isUnread).length;

  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);
  const [helpDialogVisible, setHelpDialogVisible] = useState(false);

  const menuItems = [
    {
      icon: 'person-outline',
      label: 'Edit Profile',
      route: 'EditProfile' as const,
    },
    {
      icon: 'receipt-outline',
      label: 'My Orders',
      route: 'OrderHistory' as const,
    },
    {
      icon: 'location-outline',
      label: 'Addresses',
      route: 'AddressList' as const,
    },
    {
      icon: 'notifications-outline',
      label: 'Notifications',
      route: 'Notifications' as const,
      badgeCount: unreadCount,
    },
    {
      icon: 'settings-outline',
      label: 'Settings',
      route: 'Settings' as const,
    },
    {
      icon: 'help-circle-outline',
      label: 'Help & Support',
      onPress: () => setHelpDialogVisible(true),
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="h2">My Profile</Typography>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Hero Card */}
        <Card
          style={[styles.heroCard, { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary }]}
          elevation="sm"
        >
          <View style={styles.heroRow}>
            <Avatar
              source={user.avatarUri}
              name={user.name}
              size={80}
              showEditOverlay
              onEditPress={() => navigation.navigate('EditProfile')}
            />
            <View style={styles.heroDetails}>
              <Typography variant="h3" color="textPrimary">
                {user.name}
              </Typography>
              <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: 2 }}>
                {user.phone}
              </Typography>
              <Badge
                label="GOLD MEMBER"
                variant="primary"
                style={styles.membershipBadge}
              />
            </View>
          </View>
        </Card>

        {/* Menu Section */}
        <Card style={styles.menuContainer} elevation="xs">
          {menuItems.map((item, index) => {
            const isLast = index === menuItems.length - 1;
            return (
              <React.Fragment key={item.label}>
                <ListItem
                  title={item.label}
                  iconName={item.icon as any}
                  noIconBackground
                  rightComponent={
                    item.badgeCount !== undefined && item.badgeCount > 0 ? (
                      <View style={[styles.redDot, { backgroundColor: theme.colors.error }]} />
                    ) : undefined
                  }
                  onPress={
                    item.onPress
                      ? item.onPress
                      : () => item.route && navigation.navigate(item.route)
                  }
                />
                {!isLast && <Divider />}
              </React.Fragment>
            );
          })}
        </Card>

        {/* Logout Button */}
        <Button
          title="Log Out"
          variant="outline"
          onPress={() => setLogoutDialogVisible(true)}
          style={[styles.logoutBtn, { borderColor: theme.colors.error }]}
          textStyle={{ color: theme.colors.error }}
        />
      </ScrollView>

      {/* Logout Confirm Dialog */}
      <ConfirmDialog
        visible={logoutDialogVisible}
        title="Log Out"
        message="Are you sure you want to log out of your account?"
        iconName="log-out-outline"
        iconVariant="danger"
        cancelAction={{
          label: 'Cancel',
          onPress: () => setLogoutDialogVisible(false),
        }}
        confirmAction={{
          label: 'Log Out',
          variant: 'danger',
          onPress: () => {
            setLogoutDialogVisible(false);
            logout();
          },
        }}
        onDismiss={() => setLogoutDialogVisible(false)}
      />

      {/* Help & Support Dialog */}
      <ConfirmDialog
        visible={helpDialogVisible}
        title="Help & Support"
        message="Our customer support team is available 9 AM – 9 PM, Monday to Saturday. We'll be adding in-app chat support soon!"
        iconName="headset-outline"
        iconVariant="info"
        confirmAction={{
          label: 'Got It',
          variant: 'primary',
          onPress: () => setHelpDialogVisible(false),
        }}
        onDismiss={() => setHelpDialogVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: 56,
    paddingBottom: inset.base,
    borderBottomWidth: borderWidth.thin,
  },
  scrollContent: {
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: inset.lg,
    paddingBottom: Platform.OS === 'ios' ? 120 : 100,
  },
  heroCard: {
    borderRadius: borderRadius.lg,
    borderWidth: borderWidth.base,
    padding: inset.lg,
    marginBottom: inset.lg,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroDetails: {
    flex: 1,
    marginLeft: gap.base,
  },
  membershipBadge: {
    marginTop: inset.sm,
  },
  menuContainer: {
    borderRadius: borderRadius.md,
    padding: 0,
    overflow: 'hidden',
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: gap.sm,
  },
  logoutBtn: {
    marginTop: inset.lg,
  },
});
