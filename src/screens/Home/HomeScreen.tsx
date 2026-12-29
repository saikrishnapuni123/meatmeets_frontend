// ─────────────────────────────────────────────
// MeatMeets — Home Discovery Screen
// Route: MainTabs/HomeTab/Home
// ─────────────────────────────────────────────
import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  ProductCard,
  ProductCardSkeleton,
  IconButton,
  Button,
  Link,
  EmptyState,
} from '../../design-system/components';
import { HomeStackParamList } from '../../navigation/types';
import { useDeliveryArea } from '../../hooks/useDeliveryArea';
import { groupByProduct } from '../../services/groupByProduct';
import { SundayNotice } from '../../components/SundayNotice';
import { LocationPicker } from './LocationPicker';
import { getStyles } from './HomeScreen.styles';

const greeting = () => {
  const hour = new Date().getHours();
  return hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
};

export default function HomeScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { products, productsLoading, refreshProducts, cart, addToCart, updateCartQuantity, user } = useApp();
  const { area, checkPincode, checkLocation } = useDeliveryArea();
  const [isPicking, setIsPicking] = useState(false);

  const checkArea = (check: () => void) => {
    setIsPicking(false);
    check();
  };

  // ── Helper counts ─────────────────────────────
  const cartItemCount = groupByProduct(cart).length;

  // ── Navigation helpers ────────────────────────
  const handleProductPress = (id: string) => {
    navigation.navigate('ProductDetail', { productId: id });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />

      {/* Header bar */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          style={styles.location}
          onPress={() => setIsPicking(true)}
          accessibilityRole="button"
          accessibilityLabel="Change delivery location"
        >
          <Ionicons name="location" size={26} color={theme.colors.primary} />
          <View style={styles.locationText}>
            <Typography variant="h4" numberOfLines={1}>
              {'name' in area ? area.name : 'Select a location'}
            </Typography>
            <Typography variant="caption" color="textSecondary" numberOfLines={1}>
              {area.status === 'served'
                ? `Hyderabad ${area.pincode}`
                : area.status === 'not_served'
                  ? 'Not delivering here yet'
                  : 'Tap to choose your area'}
            </Typography>
          </View>
          <Ionicons name="chevron-down" size={18} color={theme.colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          {/* Cart Button */}
          <IconButton
            icon={<Ionicons name="cart-outline" size={20} color={theme.colors.textPrimary} />}
            onPress={() => navigation.getParent()?.navigate('CartTab')}
            badgeCount={cartItemCount}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* User Greeting */}
        <View style={styles.greetingContainer}>
          <Typography variant="h2" color="textPrimary" style={styles.greetingTitle}>
            {greeting()}, {user?.name || 'there'} 👋
          </Typography>
          <Typography variant="body" color="textSecondary" style={styles.greetingSubtitle}>
            Fresh mutton for your Sunday.
          </Typography>
          <SundayNotice />
        </View>

        {area.status === 'served' ? (
          <View style={styles.sectionHeader}>
            <Typography style={styles.sectionTitle}>Our Mutton Cuts</Typography>
          </View>
        ) : null}

        {area.status === 'locating' || area.status === 'checking' ? (
          <View style={styles.finding}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Typography variant="body" color="textSecondary" align="center">
              {area.status === 'locating' ? 'Finding your location…' : 'Checking if we deliver to you…'}
            </Typography>
            <Link variant="label" align="center" onPress={() => setIsPicking(true)}>
              Choose location manually
            </Link>
          </View>
        ) : area.status !== 'served' ? (
          <View style={styles.finding}>
            <EmptyState
              emoji="📍"
              title={
                area.status === 'unknown'
                  ? 'Where should we deliver?'
                  : 'Currently not delivering to this location'
              }
              subtitle={
                area.status === 'unknown'
                  ? area.message
                  : `We're not in ${area.pincode} yet. You can choose another location.`
              }
            />
            <Button title="Use Current Location" onPress={() => checkArea(checkLocation)} />
            <Button
              title="Choose Location Manually"
              variant="outline"
              onPress={() => setIsPicking(true)}
            />
          </View>
        ) : productsLoading ? (
          <View style={styles.gridContainer}>
            {[1, 2, 3, 4].map((i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </View>
        ) : products.length === 0 ? (
          <View style={styles.gridContainer}>
            <Typography variant="body" color="textSecondary">
              We couldn't load any products.
            </Typography>
            <Button title="Try Again" variant="outline" onPress={refreshProducts} />
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantityOf={(sku) => cart.find((item) => item.sku === sku)?.quantity ?? 0}
                onPress={() => handleProductPress(product.id)}
                onAdd={(sku) => addToCart(product, 1, sku)}
                onQuantityChange={updateCartQuantity}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <LocationPicker
        visible={isPicking}
        onClose={() => setIsPicking(false)}
        onPincode={(pincode) => checkArea(() => checkPincode(pincode))}
        onUseLocation={() => checkArea(checkLocation)}
      />
    </View>
  );
}
