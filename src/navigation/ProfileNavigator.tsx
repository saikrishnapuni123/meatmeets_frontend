// ─────────────────────────────────────────────
// MeatMeets — Profile Stack Navigator
// Handles all Profile tab sub-screens
// ─────────────────────────────────────────────
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ProfileStackParamList } from './types';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';
import AddressListScreen from '../screens/Profile/AddressListScreen';
import AddAddressScreen from '../screens/Profile/AddAddressScreen';
import EditAddressScreen from '../screens/Profile/EditAddressScreen';
import OrderHistoryScreen from '../screens/Profile/OrderHistoryScreen';
import OrderDetailScreen from '../screens/Profile/OrderDetailScreen';
import LiveOrderTrackingScreen from '../screens/Profile/LiveOrderTrackingScreen';
import NotificationsScreen from '../screens/Profile/NotificationsScreen';
import SettingsScreen from '../screens/Profile/SettingsScreen';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Profile"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="AddressList" component={AddressListScreen} />
      <Stack.Screen name="AddAddress" component={AddAddressScreen} />
      <Stack.Screen name="EditAddress" component={EditAddressScreen} />
      <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
      <Stack.Screen name="LiveOrderTracking" component={LiveOrderTrackingScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
