// ─────────────────────────────────────────────
// MeatMeets — Home Discovery Screen
// Route: MainTabs/HomeTab/Home
// ─────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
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
} from '../../design-system/components';
import { HomeStackParamList } from '../../navigation/types';
import { getStyles } from './HomeScreen.styles';

export default function HomeScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { products, cart, savedProducts, addToCart, toggleFavorite, user, notifications } = useApp();

  // ── States ────────────────────────────────────
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  // ── Simulated Loading on mount ────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingProducts(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // ── Helper counts ─────────────────────────────
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const unreadNotificationCount = notifications.filter((n) => n.isUnread).length;

  // ── Navigation helpers ────────────────────────
  const handleProductPress = (id: string) => {
    navigation.navigate('ProductDetail', { productId: id });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />

      {/* Header bar */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="displayMedium" color="primary" style={styles.logoText}>
          MeatMeets
        </Typography>

        <View style={styles.headerRight}>
          {/* Notification Button */}
          <IconButton
            icon={<Ionicons name="notifications-outline" size={20} color={theme.colors.textPrimary} />}
            onPress={() => navigation.getParent()?.navigate('AlertsTab')}
            badgeCount={unreadNotificationCount}
          />

          {/* Cart Button */}
          <IconButton
            icon={<Ionicons name="cart-outline" size={20} color={theme.colors.textPrimary} />}
            onPress={() => navigation.getParent()?.navigate('CartTab')}
            badgeCount={cartItemCount}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* User Greeting */}
        <View style={styles.greetingContainer}>
          <Typography variant="h2" color="textPrimary" style={styles.greetingTitle}>
            Good Morning, {user?.name || 'Arjun'} 👋
          </Typography>
          <Typography variant="body" color="textSecondary" style={styles.greetingSubtitle}>
            What would you like today?
          </Typography>
        </View>

        {/* Premium Cuts Section */}
        <View style={styles.sectionHeader}>
          <Typography style={styles.sectionTitle}>Our Premium Mutton Cuts</Typography>
        </View>

        {isLoadingProducts ? (
          <View style={styles.gridContainer}>
            {[1, 2, 3, 4].map((i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </View>
        ) : products.length === 0 ? (
          <View style={styles.gridContainer}>
            <Typography variant="body" color="textSecondary">
              No products available at the moment.
            </Typography>
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {products.map((product) => {
              const isFavorited = savedProducts.includes(product.id);
              const isAdded = cart.some((item) => item.product.id === product.id);

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorited={isFavorited}
                  isAddedToCart={isAdded}
                  onPress={() => handleProductPress(product.id)}
                  onFavoritePress={() => toggleFavorite(product.id)}
                  onAddPress={() => addToCart(product, 1)}
                />
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
