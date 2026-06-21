import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Linking,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import { Typography, Divider, Card } from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';
import { palette } from '../../design-system/tokens/colors';

export default function SettingsScreen() {
  const { theme, toggleTheme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { logout } = useApp();

  const [pushEnabled, setPushEnabled] = useState(true);

  const handlePushToggle = (value: boolean) => {
    setPushEnabled(value);
    if (value) {
      Alert.alert(
        'Push Notifications',
        'Push notification permission request is simulated. Real notifications require production Expo client setup.'
      );
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your orders, addresses, and account details will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Permanently',
          style: 'destructive',
          onPress: () => {
            logout();
            Alert.alert('Deleted', 'Your account has been deleted.');
          },
        },
      ]
    );
  };

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open the link.');
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Typography variant="h2" style={styles.headerTitle}>
          Settings
        </Typography>
        <View style={{ width: 24 }} />
      </View>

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
          <View style={styles.itemRow}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primaryLight }]}>
                <Ionicons name="notifications-outline" size={18} color={theme.colors.primary} />
              </View>
              <Typography variant="body" color="textPrimary">
                Push Notifications
              </Typography>
            </View>
            <Switch
              value={pushEnabled}
              onValueChange={handlePushToggle}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={'#FFFFFF'}
            />
          </View>

          <Divider />

          {/* Dark Mode Row */}
          <View style={styles.itemRow}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primaryLight }]}>
                <Ionicons
                  name={theme.isDark ? 'moon' : 'sunny-outline'}
                  size={18}
                  color={theme.colors.primary}
                />
              </View>
              <Typography variant="body" color="textPrimary">
                Dark Mode
              </Typography>
            </View>
            <Switch
              value={theme.isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={'#FFFFFF'}
            />
          </View>
        </Card>

        {/* SECTION: About */}
        <Typography variant="overline" color="textSecondary" style={styles.sectionLabel}>
          About
        </Typography>
        <Card style={styles.groupCard} elevation="xs">
          {/* App Version */}
          <View style={styles.itemRow}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: palette.neutral100 }]}>
                <Ionicons name="information-circle-outline" size={18} color={palette.neutral600} />
              </View>
              <Typography variant="body" color="textPrimary">
                App Version
              </Typography>
            </View>
            <Typography variant="bodySmall" color="textSecondary" style={{ fontWeight: '600' }}>
              1.0.0
            </Typography>
          </View>

          <Divider />

          {/* Privacy Policy */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleOpenLink('https://meatmeets.in/privacy')}
            style={styles.itemRow}
          >
            <View style={styles.itemLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primaryLight }]}>
                <Ionicons name="document-text-outline" size={18} color={theme.colors.primary} />
              </View>
              <Typography variant="body" color="textPrimary">
                Privacy Policy
              </Typography>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.textDisabled} />
          </TouchableOpacity>

          <Divider />

          {/* Terms of Service */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleOpenLink('https://meatmeets.in/terms')}
            style={styles.itemRow}
          >
            <View style={styles.itemLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primaryLight }]}>
                <Ionicons name="document-outline" size={18} color={theme.colors.primary} />
              </View>
              <Typography variant="body" color="textPrimary">
                Terms of Service
              </Typography>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.textDisabled} />
          </TouchableOpacity>

          <Divider />

          {/* Rate App */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleOpenLink('https://play.google.com/store')}
            style={styles.itemRow}
          >
            <View style={styles.itemLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primaryLight }]}>
                <Ionicons name="star-outline" size={18} color={theme.colors.primary} />
              </View>
              <Typography variant="body" color="textPrimary">
                Rate the App
              </Typography>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.textDisabled} />
          </TouchableOpacity>
        </Card>

        {/* SECTION: Account Actions */}
        <Typography variant="overline" color="textSecondary" style={styles.sectionLabel}>
          Account Actions
        </Typography>
        <Card style={[styles.groupCard, { marginBottom: inset.xl }]} elevation="xs">
          {/* Delete Account */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleDeleteAccount}
            style={styles.itemRow}
          >
            <View style={styles.itemLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: theme.colors.errorLight }]}>
                <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
              </View>
              <Typography variant="body" color="error" style={{ fontWeight: '600' }}>
                Delete Account
              </Typography>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.error} />
          </TouchableOpacity>
        </Card>
      </ScrollView>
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
  backButton: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    marginRight: 24,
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
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: inset.base,
    paddingHorizontal: inset.md,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: gap.base,
  },
});
