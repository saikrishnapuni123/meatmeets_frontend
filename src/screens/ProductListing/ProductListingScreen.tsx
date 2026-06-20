// ─────────────────────────────────────────────
// MeatMeets — Product Listing Screen
// Route: MainTabs/HomeTab/ProductListing
// Params: { categoryId?: string, categoryName?: string }
// ─────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp, Product } from '../../context/AppContext';
import {
  Typography,
  ProductCard,
  ProductCardSkeleton,
  EmptyState,
} from '../../design-system/components';
import { HomeStackParamList } from '../../navigation/types';
import { getStyles } from './ProductListingScreen.styles';

type ListingRouteProp = RouteProp<HomeStackParamList, 'ProductListing'>;
type ListingNavProp = NativeStackNavigationProp<HomeStackParamList, 'ProductListing'>;

const CATEGORIES = ['All', 'Beef', 'Poultry', 'Pork', 'Lamb'];
const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
];

export default function ProductListingScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<ListingNavProp>();
  const route = useRoute<ListingRouteProp>();

  // Params
  const { categoryId, categoryName } = route.params || {};

  const { products: dbProducts, cart, savedProducts, addToCart, toggleFavorite } = useApp();

  // ── States ────────────────────────────────────
  const [selectedCategory, setSelectedCategory] = useState(categoryId || 'All');
  const [sortBy, setSortBy] = useState('default');
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);

  // ── Initial / Category filter load ────────────
  useEffect(() => {
    setIsLoading(true);
    setPage(1);
    setHasNextPage(true);

    const timer = setTimeout(() => {
      // Get base list filtered by category
      let filtered = dbProducts.filter(
        (p) => selectedCategory === 'All' || p.category === selectedCategory
      );

      // Sort
      filtered = sortProducts(filtered, sortBy);

      // Simulate pagination page 1 (limit to 4 products)
      const pageProducts = filtered.slice(0, 4);
      setDisplayedProducts(pageProducts);
      setHasNextPage(filtered.length > pageProducts.length);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [selectedCategory, sortBy, dbProducts]);

  // ── Sort function helper ──────────────────────
  const sortProducts = (items: Product[], sortOption: string): Product[] => {
    const copy = [...items];
    switch (sortOption) {
      case 'price_asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return copy.sort((a, b) => b.price - a.price);
      case 'rating':
        return copy.sort((a, b) => b.rating - a.rating);
      default:
        return copy;
    }
  };

  // ── Load next page (Infinite Scroll Mock) ──────
  const loadNextPage = () => {
    if (isLoadingMore || !hasNextPage || isLoading) return;

    setIsLoadingMore(true);

    setTimeout(() => {
      let filtered = dbProducts.filter(
        (p) => selectedCategory === 'All' || p.category === selectedCategory
      );

      filtered = sortProducts(filtered, sortBy);

      const nextPage = page + 1;
      const startIndex = (nextPage - 1) * 4;
      const endIndex = startIndex + 4;
      const nextBatch = filtered.slice(startIndex, endIndex);

      if (nextBatch.length > 0) {
        setDisplayedProducts((prev) => [...prev, ...nextBatch]);
        setPage(nextPage);
        setHasNextPage(filtered.length > endIndex);
      } else {
        setHasNextPage(false);
      }
      setIsLoadingMore(false);
    }, 1200);
  };

  const handleProductPress = (id: string) => {
    navigation.navigate('ProductDetail', { productId: id });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />

      {/* Header bar */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Typography variant="h2" style={styles.headerTitle}>
          {selectedCategory !== 'All' ? `${selectedCategory} Cuts` : categoryName || 'All Products'}
        </Typography>
      </View>

      {/* Filter / Sort Row */}
      <View style={styles.filterSortContainer}>
        {/* Category chips */}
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
                    { color: isActive ? theme.colors.onPrimary : theme.colors.textSecondary },
                  ]}
                >
                  {cat}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Sort option buttons */}
        <View style={styles.sortRow}>
          <Typography variant="caption" color="textSecondary" style={styles.sortLabel}>
            Sort by:
          </Typography>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {SORT_OPTIONS.map((opt) => {
              const isSelected = sortBy === opt.value;
              return (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => setSortBy(opt.value)}
                  style={[
                    styles.sortOptionBtn,
                    {
                      backgroundColor: isSelected ? theme.colors.primaryLight : theme.colors.surface,
                      borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                    },
                  ]}
                  activeOpacity={0.8}
                >
                  <Typography
                    variant="caption"
                    style={[
                      styles.sortOptionText,
                      { color: isSelected ? theme.colors.primary : theme.colors.textSecondary },
                    ]}
                  >
                    {opt.label}
                  </Typography>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Main product list */}
      {isLoading ? (
        <View style={styles.skeletonGrid}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </View>
      ) : displayedProducts.length === 0 ? (
        <EmptyState
          emoji="🥩"
          title="No Products Found"
          subtitle="We couldn't find any premium cuts matching this filter."
        />
      ) : (
        <FlatList
          data={displayedProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.scrollContent}
          columnWrapperStyle={styles.gridContainer}
          onEndReached={loadNextPage}
          onEndReachedThreshold={0.2}
          renderItem={({ item }) => {
            const isFavorited = savedProducts.includes(item.id);
            const isAdded = cart.some((cItem) => cItem.product.id === item.id);

            return (
              <ProductCard
                product={item}
                isFavorited={isFavorited}
                isAddedToCart={isAdded}
                onPress={() => handleProductPress(item.id)}
                onFavoritePress={() => toggleFavorite(item.id)}
                onAddPress={() => addToCart(item, 1)}
              />
            );
          }}
          ListFooterComponent={
            isLoadingMore ? (
              <View style={styles.loaderContainer}>
                <ActivityIndicator size="small" color={theme.colors.primary} />
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
}
