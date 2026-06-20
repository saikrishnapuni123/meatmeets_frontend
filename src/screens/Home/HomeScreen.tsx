// ─────────────────────────────────────────────
// MeatMeets — Home Discovery Screen
// Route: MainTabs/HomeTab/Home
// ─────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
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
  SearchBar,
  BannerCarousel,
  EmptyState,
  Badge,
  Card,
} from '../../design-system/components';
import { HomeStackParamList } from '../../navigation/types';
import { getStyles } from './HomeScreen.styles';
import { palette } from '../../design-system/tokens/colors';

const CATEGORIES = ['All', 'Beef', 'Poultry', 'Pork', 'Lamb'];

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  promo: string;
  emoji: string;
  color: string;
  glow: string;
  productId: string;
}

export default function HomeScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { products, cart, savedProducts, addToCart, toggleFavorite, user } = useApp();

  // ── States ────────────────────────────────────
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoadingBanners, setIsLoadingBanners] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  // ── Mock Banners Database ─────────────────────
  const banners: Banner[] = [
    {
      id: '1',
      title: 'A5 Wagyu Ribeye',
      subtitle: 'Premium imported Kagoshima beef',
      promo: '20% OFF THIS SUNDAY',
      emoji: '🥩',
      color: palette.brand100,
      glow: palette.brand400,
      productId: '1',
    },
    {
      id: '2',
      title: 'Dry-Aged Tomahawk',
      subtitle: 'USDA Prime dry-aged 45 days',
      promo: 'LIMITED QUANTITY AVAILABLE',
      emoji: '🍖',
      color: palette.accent100,
      glow: palette.accent400,
      productId: '2',
    },
    {
      id: '3',
      title: 'Heritage Pork Chops',
      subtitle: 'Berkshire breed thick cut chops',
      promo: 'FRESH ARRIVAL TODAY',
      emoji: '🥓',
      color: palette.success100,
      glow: palette.success500,
      productId: '4',
    },
  ];

  // ── Simulated Loading on mount ────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingBanners(false);
      setIsLoadingProducts(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleBannerPress = (banner: Banner) => {
    navigation.navigate('ProductDetail', { productId: banner.productId });
  };

  // ── Helper cart count ─────────────────────────
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // ── Filter products by category chip ──────────
  const featuredProducts = products.filter(
    (p) => p.rating >= 4.8 && (selectedCategory === 'All' || p.category === selectedCategory)
  );

  const allProducts = products.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  );

  // ── Navigation helpers ────────────────────────
  const handleProductPress = (id: string) => {
    navigation.navigate('ProductDetail', { productId: id });
  };

  const handleSeeAll = () => {
    navigation.navigate('ProductListing', {
      categoryId: selectedCategory !== 'All' ? selectedCategory : undefined,
      categoryName: selectedCategory !== 'All' ? selectedCategory : 'All Products',
    });
  };

  const handleSearchBarPress = () => {
    navigation.navigate('SearchResults', { query: '' });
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
          <TouchableOpacity style={[styles.iconBtn, { borderColor: theme.colors.border }]} activeOpacity={0.7}>
            <Ionicons name="notifications-outline" size={20} color={theme.colors.textPrimary} />
            <View style={[styles.notificationDot, { backgroundColor: theme.colors.primary }]} />
          </TouchableOpacity>

          {/* Cart Button */}
          <TouchableOpacity
            style={[styles.iconBtn, { borderColor: theme.colors.border }]}
            activeOpacity={0.7}
            onPress={() => navigation.getParent()?.navigate('CartTab')}
          >
            <Ionicons name="cart-outline" size={20} color={theme.colors.textPrimary} />
            {cartItemCount > 0 && (
              <View style={[styles.cartBadgeContainer, { backgroundColor: theme.colors.primary }]}>
                <Typography style={styles.cartBadgeText}>{cartItemCount}</Typography>
              </View>
            )}
          </TouchableOpacity>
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

        {/* Tappable SearchBar */}
        <SearchBar
          editable={false}
          onPress={handleSearchBarPress}
          placeholder="Search premium steaks, wagyu, poultry..."
          style={styles.searchBarContainer}
        />

        {/* Banner Carousel */}
        <View style={styles.carouselContainer}>
          {isLoadingBanners ? (
            <View style={styles.skeletonBanner} />
          ) : (
            <BannerCarousel banners={banners} onBannerPress={handleBannerPress} />
          )}
        </View>

        {/* Shop By Category Section */}
        <View style={styles.sectionHeader}>
          <Typography style={styles.sectionTitle}>Shop by Category</Typography>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.categoryBtn,
                  {
                    backgroundColor: isActive ? theme.colors.primary : theme.colors.surface,
                    borderColor: isActive ? theme.colors.primary : theme.colors.border,
                  },
                ]}
              >
                <Typography
                  variant="bodySmall"
                  style={[
                    styles.categoryText,
                    {
                      color: isActive ? theme.colors.onPrimary : theme.colors.textSecondary,
                    },
                  ]}
                >
                  {cat}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Featured Products */}
        <View style={styles.sectionHeader}>
          <Typography style={styles.sectionTitle}>Featured Products</Typography>
          <TouchableOpacity onPress={handleSeeAll} activeOpacity={0.7}>
            <Typography variant="bodySmall" color="primary" style={styles.seeAllText}>
              See all
            </Typography>
          </TouchableOpacity>
        </View>

        {isLoadingProducts ? (
          <View style={styles.gridContainer}>
            {[1, 2, 3, 4].map((i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </View>
        ) : featuredProducts.length === 0 ? (
          <EmptyState
            emoji="🥩"
            title="No featured products found"
            subtitle="Try changing the category filter above"
          />
        ) : (
          <View style={styles.gridContainer}>
            {featuredProducts.slice(0, 4).map((product) => {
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

        {/* All Products */}
        <View style={styles.sectionHeader}>
          <Typography style={styles.sectionTitle}>All Products</Typography>
        </View>

        {isLoadingProducts ? (
          <View style={styles.gridContainer}>
            {[1, 2, 3, 4].map((i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </View>
        ) : allProducts.length === 0 ? (
          <EmptyState emoji="🍖" title="No products found" />
        ) : (
          <View style={styles.gridContainer}>
            {allProducts.map((product) => {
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
