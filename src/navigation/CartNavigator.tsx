// ─────────────────────────────────────────────
// MeatMeets — Cart Stack Navigator
// Handles: Cart ↔ Checkout ↔ OrderSuccess
// ─────────────────────────────────────────────
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CartStackParamList } from './types';
import CartScreen from '../screens/Carts/CartScreen';
import CheckoutScreen from '../screens/Carts/CheckoutScreen';
import OrderSuccessScreen from '../screens/Carts/OrderSuccessScreen';

const Stack = createNativeStackNavigator<CartStackParamList>();

export default function CartNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Cart"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
    </Stack.Navigator>
  );
}
