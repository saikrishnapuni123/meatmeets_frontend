import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

export default function ProfileScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { user, notifications, logout } = useApp();

  const unreadCount = notifications.filter((n) => n.isUnread).length;

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => logout() },
      ]
    );
  };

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
      onPress: () => Alert.alert('Help & Support', 'Our customer support is coming soon!'),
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
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={
                    item.onPress
                      ? item.onPress
                      : () => item.route && navigation.navigate(item.route)
                  }
                  style={styles.menuRow}
                >
                  <View style={styles.menuLeft}>
                    <Ionicons
                      name={item.icon as any}
                      size={22}
                      color={theme.colors.primary}
                      style={styles.menuIcon}
                    />
                    <Typography variant="body" color="textPrimary">
                      {item.label}
                    </Typography>
                  </View>

                  <View style={styles.menuRight}>
                    {item.badgeCount !== undefined && item.badgeCount > 0 && (
                      <View style={[styles.redDot, { backgroundColor: theme.colors.error }]} />
                    )}
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={theme.colors.textDisabled}
                    />
                  </View>
                </TouchableOpacity>
                {!isLast && <Divider />}
              </React.Fragment>
            );
          })}
        </Card>

        {/* Logout Button */}
        <Button
          title="Log Out"
          variant="outline"
          onPress={handleLogout}
          style={[styles.logoutBtn, { borderColor: theme.colors.error }]}
          textStyle={{ color: theme.colors.error }}
        />
      </ScrollView>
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
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: inset.base,
    paddingHorizontal: inset.md,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: gap.base,
    width: 24,
    textAlign: 'center',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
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
