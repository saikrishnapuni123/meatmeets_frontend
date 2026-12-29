// ─────────────────────────────────────────────
// MeatMeets — Home Discovery Screen
// Route: MainTabs/HomeTab/Home
// ─────────────────────────────────────────────
import React, { useState } from 'react';
import {
  View,
  ScrollView,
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
} from '../../design-system/components';
import { HomeStackParamList } from '../../navigation/types';
import { useDeliveryArea } from '../../hooks/useDeliveryArea';
import { DeliveryAreaPicker } from './DeliveryAreaPicker';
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
  const [isChangingArea, setIsChangingArea] = useState(false);

  const checkArea = (check: () => void) => {
    setIsChangingArea(false);
    check();
  };

  // ── Helper counts ─────────────────────────────
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // ── Navigation helpers ────────────────────────
  const handleProductPress = (id: string) => {
    navigation.navigate('ProductDetail', { productId: id });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />

      {/* Header bar */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="h1" color="primary">
          MeatMeets
        </Typography>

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
            Fresh mutton, delivered every Sunday.
          </Typography>
          {area.status === 'served' ? (
            <Typography variant="bodySmall" color="textSecondary" style={styles.greetingSubtitle}>
              Delivering to {area.pincode}{' '}
              <Link variant="bodySmall" onPress={() => setIsChangingArea(!isChangingArea)}>
                {isChangingArea ? 'Cancel' : 'Change'}
              </Link>
            </Typography>
          ) : null}
        </View>

        {area.status === 'served' && !isChangingArea ? (
          <View style={styles.sectionHeader}>
            <Typography style={styles.sectionTitle}>Our Mutton Cuts</Typography>
          </View>
        ) : null}

        {area.status !== 'served' || isChangingArea ? (
          <DeliveryAreaPicker
            area={area}
            onPincode={(pincode) => checkArea(() => checkPincode(pincode))}
            onUseLocation={() => checkArea(checkLocation)}
          />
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
    </View>
  );
}
