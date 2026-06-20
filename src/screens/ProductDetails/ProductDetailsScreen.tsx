// ─────────────────────────────────────────────
// MeatMeets — Product Detail Screen
// Route: MainTabs/HomeTab/ProductDetail
// Params: { productId: string }
// ─────────────────────────────────────────────
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Badge,
  Button,
  Card,
  WeightSelector,
  QuantitySelector,
  EmptyState,
} from '../../design-system/components';
import { HomeStackParamList } from '../../navigation/types';
import { getStyles } from './ProductDetailsScreen.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'ProductDetail'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProductDetailsScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { products, cart, savedProducts, addToCart, updateCartQuantity, toggleFavorite } = useApp();
  const { productId } = route.params;

  // Find product
  const product = products.find((p) => p.id === productId);

  // ── States ────────────────────────────────────
  const [selectedWeight, setSelectedWeight] = useState<string>('500g');
  const [isNutritionExpanded, setIsNutritionExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // ── Simulated Loading on mount ────────────────
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [productId]);

  const toggleNutrition = () => {
    setIsNutritionExpanded(!isNutritionExpanded);
  };

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <EmptyState
          emoji="🥩"
          title="Product Not Found"
          subtitle="The premium cut you are looking for does not exist or has been removed."
          buttonTitle="Back to Home"
          onButtonPress={() => navigation.goBack()}
          style={styles.errorStateContainer}
        />
      </View>
    );
  }

  // ── Variant calculations ──────────────────────
  let multiplier = 1.0;
  if (selectedWeight === '250g') multiplier = 0.6;
  if (selectedWeight === '1kg') multiplier = 1.8;

  const currentPrice = product.price * multiplier;
  const originalPrice = currentPrice * 1.12; // 12% mock discount

  const isFavorited = savedProducts.includes(product.id);
  const cartItem = cart.find((item) => item.product.id === product.id);
  const cartQty = cartItem ? cartItem.quantity : 0;

  // Get similar products (exclude current)
  const similarProducts = products.filter((p) => p.id !== product.id);

  const handleImageScroll = (e: any) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveImageIndex(index);
  };

  const handleShare = () => {
    alert(`MeatMeets: Checkout this premium ${product.name}!`);
  };

  const handleAddToCart = () => {
    addToCart(product, 1);
    alert(`${product.name} (${selectedWeight}) added to your cart!`);
  };

  // ── Skeleton Loader component ────────────────
  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.skeletonGallery} />
        <View style={styles.skeletonDetails}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={styles.skeletonBadge} />
            <View style={[styles.skeletonBadge, { width: 60 }]} />
          </View>
          <View style={styles.skeletonTitle} />
          <View style={styles.skeletonLineShort} />
          <View style={[styles.skeletonLineShort, { width: '50%' }]} />
          <View style={styles.skeletonBlock} />
          <View style={[styles.skeletonBlock, { height: 120 }]} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />

      {/* Floating Action Header */}
      <View style={styles.floatingHeader}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.headerIconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color={theme.colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.headerRightGroup}>
          <TouchableOpacity
            onPress={handleShare}
            style={[styles.headerIconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            activeOpacity={0.7}
          >
            <Ionicons name="share-outline" size={20} color={theme.colors.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleFavorite(product.id)}
            style={[styles.headerIconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isFavorited ? 'heart' : 'heart-outline'}
              size={20}
              color={isFavorited ? theme.colors.primary : theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Horizontal Image Gallery */}
        <View style={[styles.galleryContainer, { backgroundColor: theme.colors.surfaceAlt }]}>
          <FlatList
            data={[1, 2, 3]} // Mock 3 slides
            keyExtractor={(item) => item.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleImageScroll}
            renderItem={() => (
              <View style={styles.gallerySlide}>
                <Typography style={styles.galleryEmoji}>{product.icon}</Typography>
              </View>
            )}
          />
          {/* Gallery Pagination Indicators */}
          <View style={styles.galleryIndicators}>
            {[1, 2, 3].map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicatorDot,
                  {
                    width: index === activeImageIndex ? 14 : 6,
                    backgroundColor:
                      index === activeImageIndex
                        ? theme.colors.primary
                        : theme.colors.borderStrong,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Product Details Section */}
        <View style={styles.detailsContainer}>
          {/* Category & Freshness Badges */}
          <View style={styles.badgeRow}>
            <Badge label={product.category} variant="neutral" />
            <View style={[styles.freshnessTag, { backgroundColor: theme.colors.successLight, borderColor: theme.colors.success }]}>
              <Typography style={[styles.freshnessText, { color: theme.colors.success }]}>
                FARM FRESH
              </Typography>
            </View>
            <View style={[styles.freshnessTag, { backgroundColor: theme.colors.infoLight, borderColor: theme.colors.info }]}>
              <Typography style={[styles.freshnessText, { color: theme.colors.info }]}>
                NO PRESERVATIVES
              </Typography>
            </View>
          </View>

          {/* Title & Reviews */}
          <Typography variant="h1" color="textPrimary" style={styles.productTitle}>
            {product.name}
          </Typography>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color={theme.colors.rating} />
            <Typography variant="body" color="textPrimary" style={styles.ratingBold}>
              {product.rating}
            </Typography>
            <Typography variant="bodySmall" color="textSecondary" style={styles.reviewsCount}>
              · (128 verified reviews)
            </Typography>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Weight Option Selector (Design System component) */}
          <Typography variant="body" color="textSecondary" style={styles.sectionLabel}>
            Select Weight
          </Typography>
          <WeightSelector
            weights={['250g', '500g', '1kg']}
            selectedWeight={selectedWeight}
            onSelectWeight={setSelectedWeight}
          />

          {/* Price display */}
          <View style={styles.priceRow}>
            <Typography variant="price" color="textPrimary" style={styles.currentPrice}>
              ₹{Math.round(currentPrice * 10)}
            </Typography>
            <Typography variant="bodySmall" color="textDisabled" style={styles.originalPrice}>
              ₹{Math.round(originalPrice * 10)}
            </Typography>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Description */}
          <Typography variant="body" color="textSecondary" style={styles.sectionLabel}>
            Description
          </Typography>
          <Typography variant="body" color="textSecondary" style={styles.descriptionText}>
            {product.description}
          </Typography>

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Expandable Nutritional Info Accordion */}
          <TouchableOpacity
            style={styles.nutritionHeader}
            onPress={toggleNutrition}
            activeOpacity={0.7}
          >
            <Typography variant="body" color="textSecondary" style={styles.sectionLabel}>
              Nutritional Info (per 100g)
            </Typography>
            <Ionicons
              name={isNutritionExpanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          {isNutritionExpanded && (
            <View style={styles.nutritionContent}>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Protein</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  22g
                </Typography>
              </View>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Fat</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  14g
                </Typography>
              </View>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Energy</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  198 kcal
                </Typography>
              </View>
            </View>
          )}

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Similar products horizontal scroller */}
          <Typography variant="body" color="textSecondary" style={styles.sectionLabel}>
            Similar Products
          </Typography>
        </View>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={similarProducts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.similarList}
          renderItem={({ item }) => {
            const isAdded = cart.some((cItem) => cItem.product.id === item.id);
            return (
              <Card
                style={styles.similarCard}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
              >
                <Typography style={styles.similarEmoji}>{item.icon}</Typography>
                <Typography variant="bodySmall" color="textPrimary" style={styles.similarName} numberOfLines={1}>
                  {item.name}
                </Typography>
                <View style={styles.similarPriceRow}>
                  <Typography variant="caption" color="textPrimary" style={styles.similarPrice}>
                    ₹{Math.round(item.price * 10)}
                  </Typography>
                  <TouchableOpacity
                    onPress={() => addToCart(item, 1)}
                    style={[
                      styles.similarAddBtn,
                      { backgroundColor: isAdded ? theme.colors.success : theme.colors.primary },
                    ]}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={isAdded ? 'checkmark' : 'add'}
                      size={12}
                      color={theme.colors.onPrimary}
                    />
                  </TouchableOpacity>
                </View>
              </Card>
            );
          }}
        />
      </ScrollView>

      {/* Sticky Bottom Footer */}
      <View style={[styles.footer, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
        <View style={styles.footerPriceContainer}>
          <Typography variant="caption" color="textSecondary" style={styles.footerPriceLabel}>
            Total Price
          </Typography>
          <Typography variant="h2" color="textPrimary" style={styles.footerPriceVal}>
            ₹{Math.round(currentPrice * 10)}
          </Typography>
        </View>

        <View style={styles.actionBtnWrapper}>
          {cartQty > 0 ? (
            <QuantitySelector
              quantity={cartQty}
              onIncrement={() => updateCartQuantity(product.id, cartQty + 1)}
              onDecrement={() => updateCartQuantity(product.id, cartQty - 1)}
            />
          ) : (
            <Button
              title="Add to Cart"
              onPress={handleAddToCart}
              style={styles.addToCartBtn}
              leftIcon={<Ionicons name="cart-outline" size={20} color="#FFFFFF" />}
            />
          )}
        </View>
      </View>
    </View>
  );
}
