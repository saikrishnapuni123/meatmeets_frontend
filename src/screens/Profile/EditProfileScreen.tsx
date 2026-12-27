import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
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
  Input,
  Button,
  Divider,
  StackScreenHeader,
  ConfirmDialog,
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

export default function EditProfileScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { user, updateProfile } = useApp();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [isLoading, setIsLoading] = useState(false);
  const [successDialogVisible, setSuccessDialogVisible] = useState(false);

  const isDirty = name !== user.name || email !== user.email;

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(async () => {
      try {
        await updateProfile(name, email);
        setIsLoading(false);
        setSuccessDialogVisible(true);
      } catch (err) {
        setIsLoading(false);
        console.error('Failed to save profile changes', err);
      }
    }, 1000);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <StackScreenHeader title="Edit Profile" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {isDirty && (
          <View style={[styles.banner, { backgroundColor: theme.colors.warningLight }]}>
            <Ionicons name="information-circle-outline" size={16} color={theme.colors.warning} />
            <Typography variant="bodySmall" color="warning" style={{ marginLeft: 6 }}>
              You have unsaved changes.
            </Typography>
          </View>
        )}

        {/* Profile Pic Section */}
        <View style={styles.avatarSection}>
          <Avatar
            name={name}
            size={100}
          />
        </View>

        {/* Inputs */}
        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Full Name
          </Typography>
          <Input
            placeholder="Gourmet Chef"
            value={name}
            onChangeText={setName}
            containerStyle={styles.inputContainer}
          />
        </View>

        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Email Address
          </Typography>
          <Input
            placeholder="chef@meatmeets.in"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            containerStyle={styles.inputContainer}
          />
        </View>

        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Phone Number (Cannot be changed)
          </Typography>
          <Input
            value={user.phone}
            editable={false}
            containerStyle={[styles.inputContainer, { backgroundColor: theme.colors.backgroundAlt }]}
            style={{ color: theme.colors.textDisabled }}
            rightIcon={
              <Ionicons
                name="lock-closed"
                size={18}
                color={theme.colors.textDisabled}
              />
            }
          />
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.bottomBar, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
        <Button
          title={isLoading ? 'Saving Changes...' : 'Save Changes'}
          onPress={handleSave}
          disabled={!isDirty || isLoading}
          loading={isLoading}
          style={{ backgroundColor: isDirty ? theme.colors.primary : theme.colors.borderStrong }}
        />
      </View>

      {/* Gallery permission dialog removed */}

      {/* Save success dialog */}
      <ConfirmDialog
        visible={successDialogVisible}
        title="Profile Updated"
        message="Your profile has been saved successfully."
        iconName="checkmark-circle-outline"
        iconVariant="success"
        confirmAction={{
          label: 'Done',
          variant: 'primary',
          onPress: () => {
            setSuccessDialogVisible(false);
            navigation.goBack();
          },
        }}
        onDismiss={() => {
          setSuccessDialogVisible(false);
          navigation.goBack();
        }}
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
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: inset.sm,
    borderRadius: borderRadius.sm,
    marginBottom: inset.md,
  },
  avatarSection: {
    alignItems: 'center',
    marginVertical: inset.lg,
  },
  formGroup: {
    marginBottom: inset.md,
  },
  inputLabel: {
    marginBottom: inset.sm,
    fontWeight: '600',
  },
  inputContainer: {
    width: '100%',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: inset.md,
    paddingBottom: 40,
    borderTopWidth: borderWidth.thin,
  },
});
