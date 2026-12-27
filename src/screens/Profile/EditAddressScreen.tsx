import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Switch,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Input,
  Button,
  StackScreenHeader,
  ConfirmDialog,
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';
import * as Location from 'expo-location';

type EditAddressRouteProp = RouteProp<ProfileStackParamList, 'EditAddress'>;

export default function EditAddressScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const route = useRoute<EditAddressRouteProp>();
  const { addresses, updateAddress } = useApp();

  const { addressId } = route.params;
  const address = addresses.find((addr) => addr.id === addressId);

  if (!address) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="alert-circle-outline" size={48} color={theme.colors.error} />
        <Typography variant="body" style={{ marginVertical: inset.md, fontWeight: 'bold' }}>
          Address Not Found
        </Typography>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const [label, setLabel] = useState<'Home' | 'Work' | 'Other'>(address.label);
  const [recipientName, setRecipientName] = useState(address.recipientName);
  const [phone, setPhone] = useState(address.phone);
  const [addressLine1, setAddressLine1] = useState(address.addressLine1);
  const [addressLine2, setAddressLine2] = useState(address.addressLine2 || '');
  const [pincode, setPincode] = useState(address.pincode);
  const [city, setCity] = useState(address.city);
  const [state, setState] = useState(address.state);
  const [isDefault, setIsDefault] = useState(address.isDefault);

  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState('');
  const [pincodeSuccess, setPincodeSuccess] = useState('');
  const [errorDialogVisible, setErrorDialogVisible] = useState(false);
  const [successDialogVisible, setSuccessDialogVisible] = useState(false);

  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleAutoDetectLocation = async () => {
    setDetectingLocation(true);
    setLocationError('');
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('Permission to access location was denied. Please allow location permissions in settings.');
        setDetectingLocation(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const coords = location.coords;

      // Reverse geocode
      const [geocode] = await Location.reverseGeocodeAsync({
        latitude: coords.latitude,
        longitude: coords.longitude,
      });

      if (geocode) {
        setAddressLine1(geocode.name || geocode.street || '');
        setAddressLine2(geocode.subregion || geocode.district || '');
        setPincode(geocode.postalCode || '');
        setCity(geocode.city || geocode.subregion || '');
        setState(geocode.region || '');
        
        if (geocode.postalCode) {
          setPincodeSuccess(`Detected location: ${geocode.city || geocode.subregion}, ${geocode.region || ''}`);
          setPincodeError('');
        }
      } else {
        setLocationError('Could not geocode the detected location. Please enter details manually.');
      }
    } catch (e) {
      console.error('Location auto-detect error:', e);
      setLocationError('Error detecting location. Please make sure location services are enabled.');
    } finally {
      setDetectingLocation(false);
    }
  };

  const fetchPincodeDetails = async (pin: string) => {
    if (pin.length !== 6) return;
    setPincodeLoading(true);
    setPincodeError('');
    setPincodeSuccess('');
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();
      if (data && data[0] && data[0].Status === 'Success') {
        const postOffice = data[0].PostOffice[0];
        setCity(postOffice.District);
        setState(postOffice.State);
        setPincodeSuccess(`Valid Pincode: ${postOffice.District}, ${postOffice.State}`);
      } else {
        setPincodeError('Invalid pincode. Please check and try again.');
      }
    } catch (e) {
      setPincodeError('Could not fetch pincode details.');
    } finally {
      setPincodeLoading(false);
    }
  };

  const handlePincodeChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(0, 6);
    setPincode(cleaned);
    if (cleaned.length === 6) {
      fetchPincodeDetails(cleaned);
    }
  };

  const handleSave = async () => {
    if (!recipientName || !phone || !addressLine1 || !pincode || !city || !state) {
      setErrorDialogVisible(true);
      return;
    }

    setIsSaving(true);
    try {
      await updateAddress(addressId, {
        label,
        recipientName,
        phone,
        addressLine1,
        addressLine2: addressLine2 || undefined,
        pincode,
        city,
        state,
        isDefault,
      });
      setIsSaving(false);
      setSuccessDialogVisible(true);
    } catch (err) {
      setIsSaving(false);
      setLocationError('Failed to save address changes. Please try again.');
    }
  };

  const isFormValid = recipientName.trim() && phone.trim() && addressLine1.trim() && pincode.length === 6 && city.trim() && state.trim() && !isSaving;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <StackScreenHeader title="Edit Address" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Label Picker */}
        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Address Label
          </Typography>
          <View style={styles.chipRow}>
            {(['Home', 'Work', 'Other'] as const).map((item) => {
              const isSelected = label === item;
              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  onPress={() => setLabel(item)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: isSelected ? theme.colors.primary : theme.colors.primaryLight,
                      borderColor: theme.colors.primary,
                    },
                  ]}
                >
                  <Typography
                    variant="bodySmall"
                    style={{
                      color: isSelected ? '#FFFFFF' : theme.colors.primary,
                      fontWeight: '700',
                    }}
                  >
                    {item}
                  </Typography>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Inputs */}
        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Recipient Name *
          </Typography>
          <Input
            placeholder="e.g. John Doe"
            value={recipientName}
            onChangeText={setRecipientName}
          />
        </View>

        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Phone Number *
          </Typography>
          <Input
            placeholder="e.g. +91 9876543210"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Address Line 1 *
          </Typography>
          <Input
            placeholder="House / Flat / Plot No., Building Name"
            value={addressLine1}
            onChangeText={setAddressLine1}
          />
        </View>

        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Address Line 2 (Optional)
          </Typography>
          <Input
            placeholder="Street Name, Area, Landmark"
            value={addressLine2}
            onChangeText={setAddressLine2}
          />
        </View>

        <View style={styles.formGroup}>
          <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
            Pincode *
          </Typography>
          <View style={styles.pincodeWrapper}>
            <Input
              placeholder="e.g. 500001"
              value={pincode}
              onChangeText={handlePincodeChange}
              keyboardType="numeric"
              maxLength={6}
              containerStyle={{ flex: 1 }}
            />
            {pincodeLoading && (
              <ActivityIndicator
                size="small"
                color={theme.colors.primary}
                style={styles.pincodeLoader}
              />
            )}
          </View>
          {pincodeError ? (
            <Typography variant="caption" color="error" style={styles.pincodeStatus}>
              {pincodeError}
            </Typography>
          ) : null}
          {pincodeSuccess ? (
            <Typography variant="caption" color="success" style={styles.pincodeStatus}>
              {pincodeSuccess}
            </Typography>
          ) : null}
        </View>

        <View style={styles.rowInputs}>
          <View style={[styles.formGroup, { flex: 1, marginRight: gap.sm }]}>
            <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
              City *
            </Typography>
            <Input
              placeholder="City"
              value={city}
              onChangeText={setCity}
            />
          </View>

          <View style={[styles.formGroup, { flex: 1 }]}>
            <Typography variant="bodySmall" color="textSecondary" style={styles.inputLabel}>
              State *
            </Typography>
            <Input
              placeholder="State"
              value={state}
              onChangeText={setState}
            />
          </View>
        </View>

        {/* Location Auto-Detection */}
        <View style={styles.formGroup}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleAutoDetectLocation}
            disabled={detectingLocation}
            style={[
              styles.detectButton,
              {
                borderColor: theme.colors.primary,
                backgroundColor: theme.colors.primaryLight,
              },
            ]}
          >
            {detectingLocation ? (
              <ActivityIndicator size="small" color={theme.colors.primary} />
            ) : (
              <Ionicons name="locate-outline" size={20} color={theme.colors.primary} />
            )}
            <Typography
              variant="body"
              color="primary"
              style={{ marginLeft: gap.sm, fontWeight: '700' }}
            >
              {detectingLocation ? 'Detecting Location...' : 'Auto-Detect Current Location'}
            </Typography>
          </TouchableOpacity>

          {locationError ? (
            <Typography variant="caption" color="error" style={{ marginTop: 4 }}>
              {locationError}
            </Typography>
          ) : null}
        </View>

        {/* Default Switch */}
        <View style={styles.toggleRow}>
          <Typography variant="body" color="textPrimary">
            Set as Default Delivery Address
          </Typography>
          <Switch
            value={isDefault}
            onValueChange={setIsDefault}
            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            thumbColor={'#FFFFFF'}
          />
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.bottomBar, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
        <Button
          title={isSaving ? 'Saving Changes...' : 'Save Changes'}
          onPress={handleSave}
          disabled={!isFormValid}
          loading={isSaving}
          style={{ backgroundColor: isFormValid ? theme.colors.primary : theme.colors.borderStrong }}
        />
      </View>

      {/* Validation error dialog */}
      <ConfirmDialog
        visible={errorDialogVisible}
        title="Missing Fields"
        message="Please fill in all required fields before saving."
        iconName="alert-circle-outline"
        iconVariant="danger"
        confirmAction={{
          label: 'OK',
          variant: 'primary',
          onPress: () => setErrorDialogVisible(false),
        }}
        onDismiss={() => setErrorDialogVisible(false)}
      />

      {/* Save success dialog */}
      <ConfirmDialog
        visible={successDialogVisible}
        title="Address Updated"
        message="Your delivery address has been updated successfully."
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
  formGroup: {
    marginBottom: inset.md,
  },
  inputLabel: {
    marginBottom: inset.sm,
    fontWeight: '600',
  },
  chipRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  chip: {
    paddingHorizontal: inset.md,
    paddingVertical: inset.sm,
    borderRadius: borderRadius.sm,
    borderWidth: borderWidth.thin,
    marginRight: gap.sm,
  },
  pincodeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  pincodeLoader: {
    position: 'absolute',
    right: 12,
  },
  pincodeStatus: {
    marginTop: 4,
    fontWeight: '500',
  },
  rowInputs: {
    flexDirection: 'row',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: inset.md,
    paddingVertical: inset.sm,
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
  detectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    marginBottom: inset.md,
  },
});
