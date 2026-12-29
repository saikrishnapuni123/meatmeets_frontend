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
  Share,
  StatusBar,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp, Product } from '../../context/AppContext';
import { apiClient } from '../../services/apiClient';
import { mapProduct } from '../../services/mappers';
import {
  Typography,
  Badge,
  Button,
  Card,
  WeightSelector,
  QuantitySelector,
  EmptyState,
  ConfirmDialog,
} from '../../design-system/components';
import { SundayNotice } from '../../components/SundayNotice';
import { HomeStackParamList } from '../../navigation/types';
import { getStyles } from './ProductDetailsScreen.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'ProductDetail'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProductDetailsScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = getStyles(theme);
  const { products, cart, savedProducts, addToCart, updateCartQuantity, toggleFavorite } = useApp();
  const { productId } = route.params;

  // Find product
  const [product, setProduct] = useState<Product | undefined>(products.find((p) => p.id === productId));

  // ── States ────────────────────────────────────
  const [selectedWeight, setSelectedWeight] = useState<string>('500g');
  const [isNutritionExpanded, setIsNutritionExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [addedVisible, setAddedVisible] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // ── Fetch dynamic details on mount ────────────
  useEffect(() => {
    const loadProductDetails = async () => {
      setIsLoading(true);
      try {
        const res = await apiClient.get(`/products/${productId}`);
        if (res.success && res.data) {
          const loaded = mapProduct(res.data);
          setProduct(loaded);
          if (loaded.weightVariants[0]) {
            setSelectedWeight(loaded.weightVariants[0].label);
          }
        }
      } catch (err) {
        console.error('Failed to load product details from API:', err);
        const localProd = products.find((p) => p.id === productId);
        if (localProd) {
          setProduct(localProd);
          if (localProd.weightVariants?.[0]) {
            setSelectedWeight(localProd.weightVariants[0].label);
          }
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadProductDetails();
  }, [productId, products]);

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
  const selectedVariant = product.weightVariants?.find((v) => v.label === selectedWeight) || product.weightVariants?.[0];
  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const originalPrice = selectedVariant?.compareAtPrice;

  const isFavorited = savedProducts.includes(product.id);
  const cartItem = cart.find((item) => item.sku === selectedVariant?.sku);
  const cartQty = cartItem ? cartItem.quantity : 0;

  // Get similar products (exclude current)
  const similarProducts = products.filter((p) => p.id !== product.id);

  const handleImageScroll = (e: any) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveImageIndex(index);
  };

  const handleShare = () => {
    Share.share({ message: `${product.name} from MeatMeets, fresh mutton delivered on Sundays in Hyderabad.` });
  };

  const handleAddToCart = async () => {
    if (await addToCart(product, 1, selectedVariant?.sku)) setAddedVisible(true);
  };

  // ── Skeleton Loader component ────────────────
  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background, paddingTop: insets.top }]}>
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
    <View style={[styles.container, { backgroundColor: theme.colors.background, paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />

      {/* Floating Action Header */}
      <View style={[styles.floatingHeader, { top: insets.top + 12 }]}>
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
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Horizontal Image Gallery */}
        <View style={[styles.galleryContainer, { backgroundColor: theme.colors.surfaceAlt }]}>
          <FlatList
            data={product.images && product.images.length > 0 ? product.images : [null]}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleImageScroll}
            renderItem={({ item }) => (
              <View style={styles.gallerySlide}>
                {item ? (
                  <Image source={{ uri: item }} style={styles.galleryImage} resizeMode="cover" />
                ) : (
                  <View style={[styles.galleryImage, { alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.surfaceAlt }]}>
                    <Typography style={{ fontSize: 72 }}>🍖</Typography>
                  </View>
                )}
              </View>
            )}
          />
          {/* Gallery Pagination Indicators */}
          <View style={styles.galleryIndicators}>
            {(product.images && product.images.length > 0 ? product.images : [null]).map((_, index) => (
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
            <Badge label="FARM FRESH" variant="success" />
            <Badge label="NO PRESERVATIVES" variant="info" />
          </View>

          {/* Title & Reviews */}
          <Typography variant="h2" color="textPrimary" style={styles.productTitle}>
            {product.name}
          </Typography>

          <SundayNotice />

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Weight Option Selector (Design System component) */}
          <Typography variant="body" color="textSecondary" style={styles.sectionLabel}>
            Select Weight
          </Typography>
          <WeightSelector
            weights={product.weightVariants?.map((v) => v.label) || ['500g']}
            selectedWeight={selectedWeight}
            onSelectWeight={setSelectedWeight}
          />

          {/* Price display */}
          <View style={styles.priceRow}>
            <Typography variant="price" color="textPrimary" style={styles.currentPrice}>
              ₹{Math.round(currentPrice)}
            </Typography>
            {originalPrice ? (
              <Typography variant="bodySmall" color="textDisabled" style={styles.originalPrice}>
                ₹{Math.round(originalPrice)}
              </Typography>
            ) : null}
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

          {/* Expandable Nutritional Info Accordion, for items that have it */}
          {product.nutritionalInfo ? (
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
          ) : null}

          {product.nutritionalInfo && isNutritionExpanded && (
            <View style={styles.nutritionContent}>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Protein</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  {product.nutritionalInfo.protein}g
                </Typography>
              </View>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Fat</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  {product.nutritionalInfo.fat}g
                </Typography>
              </View>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Energy</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  {product.nutritionalInfo.calories} kcal
                </Typography>
              </View>
              {product.nutritionalInfo.carbohydrates !== undefined && (
                <View style={styles.nutritionItem}>
                  <Typography variant="caption" color="textSecondary">Carbs</Typography>
                  <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                    {product.nutritionalInfo.carbohydrates}g
                  </Typography>
                </View>
              )}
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
                {item.imageUri ? (
                  <Image source={{ uri: item.imageUri }} style={styles.similarImage} resizeMode="cover" />
                ) : (
                  <View style={[styles.similarImage, { backgroundColor: theme.colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' }]}>
                    <Typography style={{ fontSize: 24 }}>🍖</Typography>
                  </View>
                )}
                <Typography variant="bodySmall" color="textPrimary" style={styles.similarName} numberOfLines={1}>
                  {item.name}
                </Typography>
                <View style={styles.similarPriceRow}>
                  <Typography variant="caption" color="textPrimary" style={styles.similarPrice}>
                    ₹{Math.round(item.price)}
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
            ₹{Math.round(currentPrice * Math.max(cartQty, 1))}
          </Typography>
        </View>

        <View>
          {cartQty > 0 ? (
            <QuantitySelector
              quantity={cartQty}
              onIncrement={() => updateCartQuantity(cartItem!.sku, cartQty + 1)}
              onDecrement={() => updateCartQuantity(cartItem!.sku, cartQty - 1)}
              style={styles.stepper}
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

      <ConfirmDialog
        visible={addedVisible}
        title="Added to Cart"
        message={`${product.name} (${selectedWeight}) is in your cart.`}
        iconName="checkmark-circle-outline"
        iconVariant="success"
        cancelAction={{ label: 'Keep Shopping', onPress: () => setAddedVisible(false) }}
        confirmAction={{
          label: 'View Cart',
          variant: 'primary',
          onPress: () => {
            setAddedVisible(false);
            navigation.getParent()?.navigate('CartTab');
          },
        }}
        onDismiss={() => setAddedVisible(false)}
      />
    </View>
  );
}
