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
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp, Product } from '../../context/AppContext';
import { PRODUCT_IMAGES } from '../../context/ProductImageMapping';
import { apiClient } from '../../services/apiClient';
import { API_BASE_URL } from '../../config/api';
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
  const [product, setProduct] = useState<Product | undefined>(products.find((p) => p.id === productId));

  // ── States ────────────────────────────────────
  const [selectedWeight, setSelectedWeight] = useState<string>('500g');
  const [isNutritionExpanded, setIsNutritionExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // ── Fetch dynamic details on mount ────────────
  useEffect(() => {
    const loadProductDetails = async () => {
      setIsLoading(true);
      try {
        const res = await apiClient.get(`/products/${productId}`);
        if (res.success && res.data) {
          const p = res.data;
          const catName = p.categoryId?.name || 'Mutton';
          const firstVariant = p.weightVariants && p.weightVariants[0];
          const weightLabel = firstVariant?.label || '500g';
          const frontendPrice = firstVariant ? firstVariant.price / 1000 : 0;
          const badge = p.freshnessTags?.[0] || 'Fresh Cut';
          
          const firstImage = p.images?.[0];
          let imageUri = undefined;
          if (firstImage) {
            imageUri = firstImage.startsWith('http') 
              ? firstImage 
              : API_BASE_URL.replace('/api', '') + firstImage;
          }

          const mappedVariants = (p.weightVariants || []).map((v: any) => ({
            weight: v.weight,
            label: v.label,
            price: v.price / 1000,
            compareAtPrice: v.compareAtPrice ? v.compareAtPrice / 1000 : undefined,
            sku: v.sku,
          }));

          const tagsJoined = (p.tags || []).join(' ').toLowerCase();
          const isBoneless = tagsJoined.includes('boneless') || p.name.toLowerCase().includes('boneless');
          const isLiver = tagsJoined.includes('liver') || p.name.toLowerCase().includes('liver');
          const isKidney = tagsJoined.includes('kidney') || p.name.toLowerCase().includes('kidney');
          
          let icon = '🍖';
          if (isBoneless || isLiver || isKidney) {
            icon = '🥩';
          }

          const mappedProduct: Product = {
            id: p._id,
            name: p.name,
            category: catName,
            weight: weightLabel,
            price: frontendPrice,
            rating: 4.8,
            badge: badge,
            icon: icon,
            description: p.description || '',
            images: (p.images || []).map((img: string) => 
              img.startsWith('http') ? img : API_BASE_URL.replace('/api', '') + img
            ),
            imageUri: imageUri,
            weightVariants: mappedVariants,
            nutritionalInfo: p.nutritionalInfo ? {
              calories: p.nutritionalInfo.calories,
              protein: p.nutritionalInfo.protein,
              fat: p.nutritionalInfo.fat,
              carbohydrates: p.nutritionalInfo.carbohydrates,
              per100g: p.nutritionalInfo.per100g,
            } : undefined,
          };

          setProduct(mappedProduct);
          if (mappedVariants[0]) {
            setSelectedWeight(mappedVariants[0].label);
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
  const originalPrice = selectedVariant?.compareAtPrice || (currentPrice * 1.12);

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
                ) : PRODUCT_IMAGES[product.id] ? (
                  <Image source={PRODUCT_IMAGES[product.id]} style={styles.galleryImage} resizeMode="cover" />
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

          {/* Rating row removed */}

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
                  {product.nutritionalInfo?.protein ?? 22}g
                </Typography>
              </View>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Fat</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  {product.nutritionalInfo?.fat ?? 14}g
                </Typography>
              </View>
              <View style={styles.nutritionItem}>
                <Typography variant="caption" color="textSecondary">Energy</Typography>
                <Typography variant="body" color="textPrimary" style={styles.nutritionVal}>
                  {product.nutritionalInfo?.calories ?? 198} kcal
                </Typography>
              </View>
              {product.nutritionalInfo?.carbohydrates !== undefined && (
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
                ) : PRODUCT_IMAGES[item.id] ? (
                  <Image source={PRODUCT_IMAGES[item.id]} style={styles.similarImage} resizeMode="cover" />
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
