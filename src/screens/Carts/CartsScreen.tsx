import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Badge,
  Card,
  Button,
} from '../../design-system/components';
import { getStyles } from './CartsScreen.styles';

export default function CartsScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { cart, updateCartQuantity, placeOrder } = useApp();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const discount = subtotal > 50 ? subtotal * 0.1 : 0; // 10% discount for orders over $50
  const total = subtotal - discount + deliveryFee;

  const handleCheckout = () => {
    placeOrder(total);
    setCheckoutSuccess(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="h2" color="textPrimary">My Cart</Typography>
        <Badge
          label={`${cart.reduce((acc, item) => acc + item.quantity, 0)} Items`}
          style={styles.badgeContainer}
          variant="primary"
        />
      </View>

      {cart.length === 0 && !checkoutSuccess ? (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIconContainer, { backgroundColor: theme.colors.surfaceAlt }]}>
            <Ionicons name="cart-outline" size={64} color={theme.colors.textDisabled} />
          </View>
          <Typography variant="h3" style={{ marginBottom: 8 }}>Your Cart is Empty</Typography>
          <Typography variant="body" color="textSecondary" align="center" style={{ lineHeight: 22, marginBottom: 24 }}>
            Browse our premium butcher selection to add items to your cart.
          </Typography>
        </View>
      ) : checkoutSuccess ? (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIconContainer, { backgroundColor: theme.colors.primaryLight }]}>
            <Ionicons name="checkmark-circle-outline" size={64} color={theme.colors.success} />
          </View>
          <Typography variant="h3" style={{ marginBottom: 8 }}>Order Placed!</Typography>
          <Typography variant="body" color="textSecondary" align="center" style={{ lineHeight: 22, marginBottom: 24 }}>
            Thank you for ordering. Your cuts are being prepared. You can view your order in the Profile tab.
          </Typography>
          <Button
            title="Close"
            onPress={() => setCheckoutSuccess(false)}
            style={styles.shopBtn}
          />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {/* Items List */}
            <View style={styles.itemsList}>
              {cart.map((item) => (
                <Card
                  key={item.product.id}
                  style={styles.cartItemCard}
                  elevation="xs"
                >
                  <View style={[styles.itemEmojiContainer, { backgroundColor: theme.colors.backgroundAlt }]}>
                    <Typography style={styles.itemEmoji}>{item.product.icon}</Typography>
                  </View>

                  <View style={styles.itemDetails}>
                    <Typography variant="body" style={{ fontWeight: '600' }} numberOfLines={1}>
                      {item.product.name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                      {item.product.weight}
                    </Typography>
                    <Typography variant="body" color="primary" style={{ fontWeight: 'bold', marginTop: 4 }}>
                      ${item.product.price.toFixed(2)}
                    </Typography>
                  </View>

                  {/* Quantity Control */}
                  <View style={styles.qtyContainer}>
                    <TouchableOpacity
                      onPress={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      style={[styles.qtyBtn, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}
                    >
                      <Ionicons name="remove" size={16} color={theme.colors.textPrimary} />
                    </TouchableOpacity>
                    <Typography variant="body" style={styles.qtyText}>{item.quantity}</Typography>
                    <TouchableOpacity
                      onPress={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      style={[styles.qtyBtn, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}
                    >
                      <Ionicons name="add" size={16} color={theme.colors.textPrimary} />
                    </TouchableOpacity>
                  </View>
                </Card>
              ))}
            </View>

            {/* Bill Summary */}
            <Card
              style={styles.summaryCard}
              elevation="sm"
            >
              <Typography variant="h3" style={{ marginBottom: 16 }}>Order Summary</Typography>

              <View style={styles.summaryRow}>
                <Typography variant="body" color="textSecondary">Subtotal</Typography>
                <Typography variant="body" style={{ fontWeight: '500' }}>
                  ${subtotal.toFixed(2)}
                </Typography>
              </View>

              {discount > 0 && (
                <View style={styles.summaryRow}>
                  <Typography variant="body" color="success">10% Bulk Discount</Typography>
                  <Typography variant="body" color="success" style={{ fontWeight: '500' }}>
                    -${discount.toFixed(2)}
                  </Typography>
                </View>
              )}

              <View style={styles.summaryRow}>
                <Typography variant="body" color="textSecondary">Delivery Fee</Typography>
                <Typography variant="body" style={{ fontWeight: '500' }}>
                  {deliveryFee === 0 ? (
                    <Typography variant="body" color="success" style={{ fontWeight: 'bold' }}>FREE</Typography>
                  ) : (
                    `$${deliveryFee.toFixed(2)}`
                  )}
                </Typography>
              </View>

              <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

              <View style={styles.totalRow}>
                <Typography variant="h3">Total Amount</Typography>
                <Typography variant="displayMedium" color="primary" style={{ fontWeight: 'bold' }}>
                  ${total.toFixed(2)}
                </Typography>
              </View>

              {deliveryFee > 0 && (
                <View style={[styles.freeShippingTip, { backgroundColor: theme.colors.accentLight }]}>
                  <Ionicons name="gift-outline" size={16} color={theme.colors.accent} style={{ marginRight: 6 }} />
                  <Typography variant="bodySmall" color="textPrimary">
                    Add <Typography variant="bodySmall" style={{ fontWeight: 'bold' }}>${(100 - subtotal).toFixed(2)}</Typography> more for FREE shipping!
                  </Typography>
                </View>
              )}
            </Card>
          </ScrollView>

          {/* Checkout Footer */}
          <View style={[styles.footer, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
            <Button
              title="Proceed to Checkout"
              onPress={handleCheckout}
              style={styles.checkoutBtn}
              leftIcon={<Ionicons name="arrow-forward-outline" size={20} color={theme.colors.onPrimary} />}
            />
          </View>
        </View>
      )}
    </View>
  );
}
