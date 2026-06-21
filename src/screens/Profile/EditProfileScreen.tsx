import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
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
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

export default function EditProfileScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { user, updateProfile } = useApp();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [avatarUri, setAvatarUri] = useState(user.avatarUri || '');
  const [isLoading, setIsLoading] = useState(false);

  const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        'Permission Required',
        'We need access to your gallery to update your profile photo.'
      );
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!pickerResult.canceled && pickerResult.assets && pickerResult.assets.length > 0) {
      setAvatarUri(pickerResult.assets[0].uri);
    }
  };

  const isDirty = name !== user.name || email !== user.email || avatarUri !== (user.avatarUri || '');

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => {
      updateProfile(name, email, avatarUri);
      setIsLoading(false);
      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    }, 1000);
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
          Edit Profile
        </Typography>
        <View style={{ width: 24 }} />
      </View>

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
            source={avatarUri}
            name={name}
            size={100}
            showEditOverlay
            onEditPress={handlePickImage}
          />
          <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: gap.sm }}>
            Tap to change photo
          </Typography>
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
    marginRight: 24, // balance back button space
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
