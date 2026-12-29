import React, { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  OrderStatusStepper,
  Typography,
  Badge,
  Card,
  Button,
  Divider,
  StackScreenHeader,
  ConfirmDialog,
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

type OrderDetailRouteProp = RouteProp<ProfileStackParamList, 'OrderDetail'>;

export default function OrderDetailScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const route = useRoute<OrderDetailRouteProp>();
  const { orders, refreshOrders, reorder } = useApp();

  // Keep the status current while the customer watches it.
  useFocusEffect(
    useCallback(() => {
      refreshOrders();
      const timer = setInterval(refreshOrders, 30000);
      return () => clearInterval(timer);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  const [reorderSuccessVisible, setReorderSuccessVisible] = useState(false);

  const { orderId } = route.params;
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="alert-circle-outline" size={48} color={theme.colors.error} />
        <Typography variant="body" style={{ marginVertical: inset.md, fontWeight: 'bold' }}>
          Order Not Found
        </Typography>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const isReorderable = order.status === 'delivered';

  const handleReorder = async () => {
    if (await reorder(orderId)) setReorderSuccessVisible(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'success';
      case 'cancelled':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'info';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <StackScreenHeader title={`Order #${order.orderNumber}`} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Section 1: Order Status Badge */}
        <Card style={styles.sectionCard} elevation="xs">
          <View style={styles.statusRow}>
            <View>
              <Typography variant="body" style={{ fontWeight: 'bold' }}>
                Status
              </Typography>
              <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                Placed on {order.date}
              </Typography>
              {order.deliveryDay && order.status !== 'delivered' ? (
                <Typography variant="bodySmall" color="accent" style={{ marginTop: 4 }}>
                  Expected delivery: {order.deliveryDay}
                </Typography>
              ) : null}
            </View>
            <Badge label={order.status.replace(/_/g, ' ').toUpperCase()} variant={getStatusColor(order.status)} />
          </View>
        </Card>

        {/* Section 2: Order Status Stepper */}
        <Card style={styles.sectionCard} elevation="xs">
          <Typography variant="body" style={styles.sectionTitle}>
            Order Journey
          </Typography>
          <OrderStatusStepper
            currentStatus={order.status}
            statusHistory={order.statusHistory}
            orientation="vertical"
            style={{ marginTop: inset.md }}
          />
        </Card>

        {/* Section 3: Delivery Address */}
        <Card style={styles.sectionCard} elevation="xs">
          <Typography variant="body" style={styles.sectionTitle}>
            Delivery Address
          </Typography>
          <View style={styles.addressContainer}>
            <Typography variant="body" style={{ fontWeight: '600' }}>
              {order.address.recipientName}
            </Typography>
            <Typography variant="bodySmall" color="textSecondary" style={{ marginVertical: 2 }}>
              {order.address.phone}
            </Typography>
            <Typography variant="bodySmall" color="textSecondary" style={{ lineHeight: 18 }}>
              {order.address.addressLine1}
              {order.address.addressLine2 ? `, ${order.address.addressLine2}` : ''}
            </Typography>
            <Typography variant="bodySmall" color="textSecondary">
              {order.address.city}, {order.address.state} - {order.address.pincode}
            </Typography>
          </View>
        </Card>

        {/* Section 4: Items Ordered */}
        <Card style={styles.sectionCard} elevation="xs">
          <Typography variant="body" style={styles.sectionTitle}>
            Items Ordered
          </Typography>
          <View style={styles.itemsList}>
            {order.items.map((item, index) => {
              const isLast = index === order.items.length - 1;
              return (
                <View key={item.sku}>
                  <View style={styles.itemRow}>
                    {item.product.imageUri ? (
                      <Image
                        source={{ uri: item.product.imageUri }}
                        style={styles.itemImage}
                      />
                    ) : (
                      <Typography style={styles.itemEmoji}>
                        🥩
                      </Typography>
                    )}
                    <View style={styles.itemMeta}>
                      <Typography variant="bodySmall" style={{ fontWeight: 'bold' }}>
                        {item.product.name}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {item.product.weight}
                      </Typography>
                    </View>
                    <View style={styles.itemPricing}>
                      <Typography variant="bodySmall" color="textSecondary">
                        Qty: {item.quantity}
                      </Typography>
                      <Typography variant="bodySmall" style={{ fontWeight: '700', marginTop: 2 }}>
                        ₹{item.product.price * item.quantity}
                      </Typography>
                    </View>
                  </View>
                  {!isLast && <Divider style={{ marginVertical: inset.sm }} />}
                </View>
              );
            })}
          </View>
        </Card>

        {/* Section 5: Price Breakdown */}
        <Card style={styles.sectionCard} elevation="xs">
          <Typography variant="body" style={styles.sectionTitle}>
            Payment Summary
          </Typography>
          <View style={styles.summaryTable}>
            <View style={styles.summaryRow}>
              <Typography variant="bodySmall" color="textSecondary">Subtotal</Typography>
              <Typography variant="bodySmall" style={{ fontWeight: '600' }}>₹{Math.round(order.subtotal)}</Typography>
            </View>
            <View style={styles.summaryRow}>
              <Typography variant="bodySmall" color="textSecondary">Delivery Fee</Typography>
              <Typography variant="bodySmall" style={{ fontWeight: '600' }}>₹{Math.round(order.deliveryFee)}</Typography>
            </View>
            {order.discount > 0 && (
              <View style={styles.summaryRow}>
                <Typography variant="bodySmall" color="success">Discount</Typography>
                <Typography variant="bodySmall" color="success" style={{ fontWeight: '600' }}>-₹{Math.round(order.discount)}</Typography>
              </View>
            )}
            <Divider style={{ marginVertical: inset.sm }} />
            <View style={styles.summaryRow}>
              <Typography variant="body" style={{ fontWeight: 'bold' }}>Total Amount</Typography>
              <Typography variant="body" style={{ fontWeight: 'bold', color: theme.colors.primary }}>₹{Math.round(order.total)}</Typography>
            </View>
          </View>
        </Card>

        {/* Section 6: Payment Method */}
        <Card style={[styles.sectionCard, { marginBottom: inset.xl }]} elevation="xs">
          <Typography variant="body" style={styles.sectionTitle}>
            Payment Method
          </Typography>
          <View style={styles.paymentMethodRow}>
            <Ionicons name="card-outline" size={24} color={theme.colors.primary} />
            <Typography variant="bodySmall" style={{ marginLeft: gap.base, fontWeight: '600' }}>
              {order.paymentMethod}
            </Typography>
          </View>
        </Card>
      </ScrollView>

      {/* Fixed bottom action bar */}
      {isReorderable && (
        <View style={[styles.bottomBar, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
          <Button title="Reorder All Items" onPress={handleReorder} />
        </View>
      )}

      {/* Reorder success dialog */}
      <ConfirmDialog
        visible={reorderSuccessVisible}
        title="Added to Cart"
        message="Your cart now has the items from this order."
        iconName="cart-outline"
        iconVariant="success"
        cancelAction={{
          label: 'Stay Here',
          onPress: () => setReorderSuccessVisible(false),
        }}
        confirmAction={{
          label: 'Go to Cart',
          variant: 'primary',
          onPress: () => {
            setReorderSuccessVisible(false);
            navigation.getParent()?.navigate('CartTab');
          },
        }}
        onDismiss={() => setReorderSuccessVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: inset.md,
    paddingBottom: 160,
  },
  sectionCard: {
    borderRadius: borderRadius.md,
    marginBottom: inset.md,
    padding: inset.md,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: inset.sm,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deliveryEstRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressContainer: {
    marginTop: inset.xs,
  },
  itemsList: {
    marginTop: inset.xs,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemEmoji: {
    fontSize: 26,
    marginRight: gap.md,
  },
  itemImage: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.sm,
    marginRight: gap.md,
  },
  itemMeta: {
    flex: 1,
  },
  itemPricing: {
    alignItems: 'flex-end',
  },
  summaryTable: {
    marginTop: inset.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  paymentMethodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: inset.xs,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: inset.md,
    paddingBottom: 40,
    borderTopWidth: borderWidth.thin,
  },
});
