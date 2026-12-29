import React, { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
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
import { groupByProduct, totalPrice, totalWeight } from '../../services/groupByProduct';
import { getStyles } from './CartScreen.styles';
import { fontSize } from '../../design-system/tokens/typography';

type NavigationProp = NativeStackNavigationProp<CartStackParamList, 'Cart'>;

export default function CartScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<NavigationProp>();
  const { cart, bill, refreshCart, updateCartQuantity, removeFromCart, applyCoupon, removeCoupon } =
    useApp();

  // ── States ────────────────────────────────────
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [isTypingCoupon, setIsTypingCoupon] = useState(false);

  useFocusEffect(
    useCallback(() => {
      refreshCart().finally(() => setIsLoading(false));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  // ── Handlers ──────────────────────────────────
  const whileUpdating = async (change: Promise<unknown>) => {
    setIsUpdating(true);
    await change;
    setIsUpdating(false);
  };
  const handleQuantityChange = (sku: string, quantity: number) =>
    whileUpdating(updateCartQuantity(sku, quantity));
  const handleRemove = (skus: string[]) => whileUpdating(Promise.all(skus.map(removeFromCart)));
  const handleRemoveCoupon = () => whileUpdating(removeCoupon());

  const handleApplyCoupon = async () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    setIsApplyingCoupon(true);
    setCouponError('');
    try {
      await applyCoupon(code);
      setCouponCode('');
    } catch (e: any) {
      setCouponError(e.message);
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  const products = groupByProduct(cart);
  const totalItemCount = products.length;

  // ── Navigation ────────────────────────────────
  const handleProceedToCheckout = () => navigation.navigate('Checkout');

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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cart Items List */}
        <View style={styles.itemsList}>
          {products.map((packs) => (
            <CartItem
              key={packs[0].product.id}
              packs={packs}
              summary={`${totalWeight(packs)} · ₹${Math.round(totalPrice(packs))}`}
              onQuantityChange={handleQuantityChange}
              onRemove={() => handleRemove(packs.map((p) => p.sku))}
            />
          ))}
        </View>

        {/* Coupon Code Section */}
        <View style={styles.couponSection}>
          <Typography variant="body" color="textSecondary" style={styles.couponTitle}>
            Have a coupon?
          </Typography>
          {bill.couponCode ? (
            <Card style={styles.appliedCouponCard}>
              <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="pricetag" size={16} color={bill.couponError ? theme.colors.error : theme.colors.success} style={{ marginRight: 8 }} />
                <Typography color={bill.couponError ? 'error' : 'success'} style={[styles.appliedCouponText, { flexShrink: 1 }]}>
                  {bill.couponError
                    ? `${bill.couponCode}: ${bill.couponError}`
                    : `${bill.couponCode} applied (₹${bill.discount} saved)`}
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
                  placeholder="Enter code"
                  value={couponCode}
                  onChangeText={(val) => {
                    setCouponCode(val);
                    if (couponError) setCouponError('');
                  }}
                  autoCapitalize="characters"
                  onFocus={() => setIsTypingCoupon(true)}
                  onBlur={() => setIsTypingCoupon(false)}
                  containerStyle={styles.couponInput}
                />
                <Button
                  title="Apply"
                  variant="secondary"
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
          <PriceSummaryCard bill={bill} itemCount={totalItemCount} />
        </View>
      </ScrollView>

      {/* Checkout Footer. Hidden while typing a coupon, so it can't cover the Apply button. */}
      <View
        style={[
          styles.footer,
          isTypingCoupon && { display: 'none' },
          { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
        ]}
      >
        <Button
          title="Proceed to Checkout"
          onPress={handleProceedToCheckout}
          disabled={isUpdating || cart.some((item) => item.problem)}
          loading={isUpdating}
          style={styles.checkoutBtn}
          leftIcon={<Ionicons name="arrow-forward-outline" size={20} color={theme.colors.onPrimary} />}
        />
      </View>
    </View>
  );
}
