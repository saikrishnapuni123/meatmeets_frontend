// ─────────────────────────────────────────────
// MeatMeets — Home Stack Navigator
// Handles: Home ↔ ProductListing ↔ ProductDetail ↔ SearchResults
// ─────────────────────────────────────────────
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeStackParamList } from './types';
import HomeScreen from '../screens/Home';
import ProductListingScreen from '../screens/ProductListing';
import ProductDetailScreen from '../screens/ProductDetails';
import { View } from 'react-native';
import { Typography } from '../design-system/components';

// Simple placeholder for SearchResults
function SearchResultsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Typography variant="h2">Search Results</Typography>
    </View>
  );
}

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ProductListing" component={ProductListingScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
    </Stack.Navigator>
  );
}
