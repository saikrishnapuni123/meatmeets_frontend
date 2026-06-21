import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import { CartStackParamList } from '../../navigation/types';
import {
  Typography,
  Badge,
  Card,
  Button,
  Input,
  CartItem,
  PriceSummaryCard,
  EmptyState,
  Skeleton,
} from '../../design-system/components';
import { getStyles } from './CartScreen.styles';
import { fontSize } from '../../design-system/tokens/typography';

type NavigationProp = NativeStackNavigationProp<CartStackParamList, 'Cart'>;

export default function CartScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<NavigationProp>();
  const { cart, updateCartQuantity, removeFromCart } = useApp();

  // ── States ────────────────────────────────────
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [couponError, setCouponError] = useState('');

  // ── Simulated GET /cart on mount ──────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // ── Handlers ──────────────────────────────────
  const handleQuantityChange = (productId: string, newQty: number) => {
    setIsUpdating(true);
    // Simulate PATCH /cart/items/:sku API call
    setTimeout(() => {
      updateCartQuantity(productId, newQty);
      setIsUpdating(false);
    }, 250);
  };

  const handleRemove = (productId: string) => {
    setIsUpdating(true);
    // Simulate DELETE /cart/items/:sku API call
    setTimeout(() => {
      removeFromCart(productId);
      setIsUpdating(false);
    }, 250);
  };

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    setIsApplyingCoupon(true);
    setCouponError('');

    // Simulate POST /cart/apply-coupon API call
    setTimeout(() => {
      if (code === 'MEAT50') {
        setAppliedCoupon('MEAT50');
        setCouponDiscount(50);
        setCouponCode('');
      } else if (code === 'MEAT100') {
        setAppliedCoupon('MEAT100');
        setCouponDiscount(100);
        setCouponCode('');
      } else {
        setCouponError('Invalid coupon code. Try MEAT50.');
      }
      setIsApplyingCoupon(false);
    }, 600);
  };

  const handleRemoveCoupon = () => {
    setIsUpdating(true);
    // Simulate DELETE /cart/remove-coupon API call
    setTimeout(() => {
      setAppliedCoupon(null);
      setCouponDiscount(0);
      setIsUpdating(false);
    }, 300);
  };

  // ── Calculations ──────────────────────────────
  const totalItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  // Convert price to INR using factor of 10
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * 10 * item.quantity, 0);
  const deliveryFee = subtotal > 1000 || subtotal === 0 ? 0 : 40;
  const total = Math.max(0, subtotal + deliveryFee - couponDiscount);

  // ── Navigation ────────────────────────────────
  const handleProceedToCheckout = () => {
    // Navigate to Checkout stack screen
    navigation.navigate('Checkout', {
      // Pass coupon details so checkout can render them
      // We can cast because we will type/read them inside Checkout
      ...({ appliedCoupon, couponDiscount } as any)
    });
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <Typography variant="h2" style={{ flexShrink: 0 }} numberOfLines={1}>My Cart</Typography>
        </View>

        {/* Skeleton list */}
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.itemsList}>
            {[1, 2, 3].map((key) => (
              <View key={key} style={styles.skeletonItem}>
                <Skeleton width={50} height={50} borderRadius={8} />
                <View style={styles.skeletonDetails}>
                  <Skeleton width="60%" height={16} style={{ marginBottom: 6 }} />
                  <Skeleton width="40%" height={12} style={{ marginBottom: 6 }} />
                  <Skeleton width="30%" height={14} />
                </View>
                <Skeleton width={90} height={30} borderRadius={6} />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  }

  if (cart.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <Typography variant="h2" style={{ flexShrink: 0 }} numberOfLines={1}>My Cart</Typography>
          <Badge label="0 Items" style={styles.badgeContainer} variant="neutral" />
        </View>

        <View style={styles.emptyStateContainer}>
          <EmptyState
            emoji="🛒"
            title="Your cart is empty"
            subtitle="Browse our premium selection of fresh meats and add them to your cart."
            buttonTitle="Browse Products"
            onButtonPress={() => {
              // Navigate to Home Tab
              navigation.getParent()?.navigate('HomeTab');
            }}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="h2" style={{ flexShrink: 0 }} numberOfLines={1}>My Cart</Typography>
        <Badge
          label={`${totalItemCount} item${totalItemCount !== 1 ? 's' : ''}`}
          style={styles.badgeContainer}
          variant="neutral"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cart Items List */}
        <View style={styles.itemsList}>
          {cart.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemove}
            />
          ))}
        </View>

        {/* Coupon Code Section */}
        <View style={styles.couponSection}>
          <Typography variant="body" color="textSecondary" style={styles.couponTitle}>
            Have a coupon?
          </Typography>
          {appliedCoupon ? (
            <Card style={styles.appliedCouponCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="pricetag" size={16} color={theme.colors.success} style={{ marginRight: 8 }} />
                <Typography color="success" style={styles.appliedCouponText}>
                  {appliedCoupon} applied (₹{couponDiscount} saved)
                </Typography>
              </View>
              <Button
                title="Remove"
                variant="outline"
                onPress={handleRemoveCoupon}
                style={{ height: 32, paddingHorizontal: 12 }}
                textStyle={{ fontSize: fontSize.sm }}
              />
            </Card>
          ) : (
            <View>
              <View style={styles.couponRow}>
                <Input
                  placeholder="Enter code (e.g. MEAT50)"
                  value={couponCode}
                  onChangeText={(val) => {
                    setCouponCode(val);
                    if (couponError) setCouponError('');
                  }}
                  autoCapitalize="characters"
                  containerStyle={styles.couponInput}
                />
                <Button
                  title="Apply"
                  onPress={handleApplyCoupon}
                  loading={isApplyingCoupon}
                  style={styles.couponBtn}
                />
              </View>
              {couponError ? (
                <Typography color="error" style={styles.couponErrorText}>
                  {couponError}
                </Typography>
              ) : null}
            </View>
          )}
        </View>

        {/* Bill Summary */}
        <View style={styles.priceSummaryContainer}>
          <PriceSummaryCard
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            couponDiscount={couponDiscount}
            totalAmount={total}
            couponCode={appliedCoupon || undefined}
          />
        </View>
      </ScrollView>

      {/* Checkout Footer */}
      <View
        style={[
          styles.footer,
          { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
        ]}
      >
        <Button
          title="Proceed to Checkout"
          onPress={handleProceedToCheckout}
          disabled={isUpdating}
          loading={isUpdating}
          style={styles.checkoutBtn}
          leftIcon={<Ionicons name="arrow-forward-outline" size={20} color={theme.colors.onPrimary} />}
        />
      </View>
    </View>
  );
}
