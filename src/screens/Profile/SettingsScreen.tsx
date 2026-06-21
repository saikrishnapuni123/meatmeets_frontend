import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Switch,
  Linking,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Divider,
  Card,
  StackScreenHeader,
  ListItem,
  ConfirmDialog,
} from '../../design-system/components';
import { inset, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius } from '../../design-system/tokens/shape';
import { palette } from '../../design-system/tokens/colors';

export default function SettingsScreen() {
  const { theme, toggleTheme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { logout } = useApp();

  const [pushEnabled, setPushEnabled] = useState(true);
  const [pushInfoVisible, setPushInfoVisible] = useState(false);
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);
  const [linkErrorVisible, setLinkErrorVisible] = useState(false);

  const handlePushToggle = (value: boolean) => {
    setPushEnabled(value);
    if (value) {
      setPushInfoVisible(true);
    }
  };

  const handleDeleteAccount = () => {
    setDeleteConfirmVisible(true);
  };

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      setLinkErrorVisible(true);
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <StackScreenHeader title="Settings" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* SECTION: Preferences */}
        <Typography variant="overline" color="textSecondary" style={styles.sectionLabel}>
          Preferences
        </Typography>
        <Card style={styles.groupCard} elevation="xs">
          {/* Push Notifications Row */}
          <ListItem
            title="Push Notifications"
            iconName="notifications-outline"
            rightComponent={
              <Switch
                value={pushEnabled}
                onValueChange={handlePushToggle}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={'#FFFFFF'}
              />
            }
          />

          <Divider />

          {/* Dark Mode Row */}
          <ListItem
            title="Dark Mode"
            iconName={theme.isDark ? 'moon' : 'sunny-outline'}
            rightComponent={
              <Switch
                value={theme.isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={'#FFFFFF'}
              />
            }
          />
        </Card>

        {/* SECTION: About */}
        <Typography variant="overline" color="textSecondary" style={styles.sectionLabel}>
          About
        </Typography>
        <Card style={styles.groupCard} elevation="xs">
          {/* App Version */}
          <ListItem
            title="App Version"
            iconName="information-circle-outline"
            iconColor={palette.neutral600}
            iconBgColor={palette.neutral100}
            rightComponent={
              <Typography variant="bodySmall" color="textSecondary" style={{ fontWeight: '600' }}>
                1.0.0
              </Typography>
            }
          />

          <Divider />

          {/* Privacy Policy */}
          <ListItem
            title="Privacy Policy"
            iconName="document-text-outline"
            onPress={() => handleOpenLink('https://meatmeets.in/privacy')}
          />

          <Divider />

          {/* Terms of Service */}
          <ListItem
            title="Terms of Service"
            iconName="document-outline"
            onPress={() => handleOpenLink('https://meatmeets.in/terms')}
          />

          <Divider />

          {/* Rate App */}
          <ListItem
            title="Rate the App"
            iconName="star-outline"
            onPress={() => handleOpenLink('https://play.google.com/store')}
          />
        </Card>

        {/* SECTION: Account Actions */}
        <Typography variant="overline" color="textSecondary" style={styles.sectionLabel}>
          Account Actions
        </Typography>
        <Card style={[styles.groupCard, { marginBottom: inset.xl }]} elevation="xs">
          {/* Delete Account */}
          <ListItem
            title="Delete Account"
            iconName="trash-outline"
            isDestructive
            onPress={handleDeleteAccount}
          />
        </Card>
      </ScrollView>

      {/* Push notification info dialog */}
      <ConfirmDialog
        visible={pushInfoVisible}
        title="Push Notifications"
        message="Push notification permission request is simulated. Real notifications require production Expo client setup."
        iconName="notifications-outline"
        iconVariant="info"
        confirmAction={{
          label: 'Got It',
          variant: 'primary',
          onPress: () => setPushInfoVisible(false),
        }}
        onDismiss={() => setPushInfoVisible(false)}
      />

      {/* Delete account confirm dialog */}
      <ConfirmDialog
        visible={deleteConfirmVisible}
        title="Delete Account"
        message="This action cannot be undone. All your orders, addresses, and account details will be permanently deleted."
        iconName="trash-outline"
        iconVariant="danger"
        cancelAction={{
          label: 'Cancel',
          onPress: () => setDeleteConfirmVisible(false),
        }}
        confirmAction={{
          label: 'Delete Permanently',
          variant: 'danger',
          onPress: () => {
            setDeleteConfirmVisible(false);
            logout();
          },
        }}
        onDismiss={() => setDeleteConfirmVisible(false)}
      />

      {/* Link error dialog */}
      <ConfirmDialog
        visible={linkErrorVisible}
        title="Could Not Open Link"
        message="We were unable to open the link. Please try again later."
        iconName="alert-circle-outline"
        iconVariant="danger"
        confirmAction={{
          label: 'OK',
          variant: 'primary',
          onPress: () => setLinkErrorVisible(false),
        }}
        onDismiss={() => setLinkErrorVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: inset.md,
    paddingBottom: 120,
  },
  sectionLabel: {
    marginTop: inset.lg,
    marginBottom: inset.sm,
    paddingLeft: 4,
    fontWeight: 'bold',
  },
  groupCard: {
    borderRadius: borderRadius.md,
    padding: 0,
    overflow: 'hidden',
  },
});
