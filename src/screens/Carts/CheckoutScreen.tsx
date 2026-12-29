import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import { CartStackParamList } from '../../navigation/types';
import {
  Typography,
  Card,
  Button,
  PriceSummaryCard,
  StackScreenHeader,
  ConfirmDialog,
} from '../../design-system/components';
import { apiClient } from '../../services/apiClient';
import { groupByProduct, totalPrice, totalWeight } from '../../services/groupByProduct';
import { SundayNotice } from '../../components/SundayNotice';
import { getStyles } from './CheckoutScreen.styles';
import { fontSize } from '../../design-system/tokens/typography';

type Props = NativeStackScreenProps<CartStackParamList, 'Checkout'>;

export default function CheckoutScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const {
    cart,
    bill,
    addresses,
    placeOrder,
  } = useApp();

  // ── States ────────────────────────────────────
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState('');

  // Until this loads, no address is marked. The server still refuses one it can't deliver to.
  const [servedPincodes, setServedPincodes] = useState<string[]>([]);
  useEffect(() => {
    apiClient.get('/delivery').then(
      (res) => setServedPincodes(res.data.map((a: { pincode: string }) => a.pincode)),
      () => {}
    );
  }, []);
  const isServed = (pincode: string) =>
    !servedPincodes.length || servedPincodes.includes(pincode);

  // Modals
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  // Start on the default address, and move to an address the customer has just added.
  const addressCount = useRef(addresses.length);
  useEffect(() => {
    const last = addresses[addresses.length - 1];
    const hasNew = addresses.length > addressCount.current;
    addressCount.current = addresses.length;
    setSelectedAddressId((current) => {
      if (addresses.some((a) => a.id === current) && !hasNew) return current;
      if (current && hasNew) return last.id;
      return (addresses.find((a) => a.isDefault) ?? last)?.id ?? '';
    });
  }, [addresses]);

  const products = groupByProduct(cart);
  const selectedAddress = addresses.find((a) => a.id === selectedAddressId);
  const isBlocked = !!selectedAddress && !isServed(selectedAddress.pincode);

  const handleReview = () => {
    setOrderError(selectedAddress ? '' : 'Please select a delivery address.');
    setConfirmVisible(!!selectedAddress);
  };

  const handlePlaceOrder = async () => {
    setConfirmVisible(false);
    setIsPlacingOrder(true);
    try {
      const { id, orderNumber, deliveryDay } = await placeOrder(selectedAddressId);
      navigation.replace('OrderSuccess', { orderId: id, orderNumber, deliveryDay });
    } catch (e: any) {
      setOrderError(e.message);
      setIsPlacingOrder(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <StackScreenHeader title="Checkout" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <SundayNotice />

        {/* Delivery Address Section */}
        <Card style={styles.sectionCard} elevation="none">
          <View style={styles.sectionHeader}>
            <Typography variant="h3">Delivery Address</Typography>
            <Button
              title="+ Add New"
              variant="secondary"
              onPress={() => {
                navigation.getParent()?.navigate('ProfileTab', {
                  screen: 'AddAddress',
                  params: { fromCheckout: true },
                });
              }}
              style={{ height: 32, paddingHorizontal: 12 }}
              textStyle={{ fontSize: fontSize.sm }}
            />
          </View>

          {selectedAddress ? (
            <View style={styles.addressContent}>
              <View style={[styles.avatarIconContainer, { backgroundColor: theme.colors.primaryLight }]}>
                <Ionicons name="location-outline" size={24} color={theme.colors.primary} />
              </View>
              <View style={styles.addressDetails}>
                <View style={styles.addressLabelRow}>
                  <Typography variant="body" style={{ fontWeight: 'bold' }}>
                    {selectedAddress.label}
                  </Typography>
                </View>
                <Typography variant="bodySmall" color="textSecondary">
                  {selectedAddress.addressLine1}, {selectedAddress.city} - {selectedAddress.pincode}
                </Typography>
                {isBlocked ? (
                  <Typography variant="bodySmall" color="error">
                    Not delivering here. Please change the address.
                  </Typography>
                ) : null}
              </View>
              <Button
                title="Change"
                variant="outline"
                onPress={() => setShowAddressModal(true)}
                style={{ height: 32, paddingHorizontal: 12 }}
                textStyle={{ fontSize: fontSize.sm }}
              />
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => setShowAddressModal(true)}
              style={{ alignItems: 'center', paddingVertical: 12 }}
            >
              <Typography color="error">No address selected. Tap to add/select.</Typography>
            </TouchableOpacity>
          )}
        </Card>

        {/* Order Summary Section */}
        <Card style={styles.sectionCard} elevation="none">
          <Typography variant="h3" style={{ marginBottom: 12 }}>
            Order Summary
          </Typography>
          {products.map((packs) => (
            <View key={packs[0].product.id} style={styles.orderSummaryRow}>
              <Typography variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
                {packs[0].product.name}, {totalWeight(packs)} (
                {packs.map((p) => `${p.quantity} × ${p.product.weight}`).join(' + ')})
              </Typography>
              <Typography variant="bodySmall" style={{ fontWeight: '600' }}>
                ₹{Math.round(totalPrice(packs))}
              </Typography>
            </View>
          ))}
        </Card>

        {/* Price Summary Breakdown */}
        <View style={styles.priceSummaryContainer}>
          <PriceSummaryCard
            bill={bill}
            itemCount={products.length}
          />
        </View>

        {/* Payment Method */}
        <Card style={styles.sectionCard} elevation="none">
          <View style={styles.addressContent}>
            <View style={[styles.avatarIconContainer, { backgroundColor: theme.colors.primaryLight }]}>
              <Ionicons name="cash-outline" size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.addressDetails}>
              <Typography variant="body" style={{ fontWeight: 'bold' }}>
                Cash on Delivery
              </Typography>
              <Typography variant="bodySmall" color="textSecondary">
                Pay when your order arrives
              </Typography>
            </View>
          </View>
        </Card>


        {/* Error message */}
        {orderError ? (
          <Typography color="error" style={{ textAlign: 'center', marginTop: 16, fontWeight: '500' }}>
            {orderError}
          </Typography>
        ) : null}
      </ScrollView>

      {/* Checkout Footer */}
      <View
        style={[
          styles.footer,
          { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border },
        ]}
      >
        <Button
          title={isPlacingOrder ? 'Processing...' : `Place Order  ₹${Math.round(bill.total)}`}
          onPress={handleReview}
          disabled={isPlacingOrder || isBlocked}
          loading={isPlacingOrder}
          style={styles.payBtn}
        />
      </View>

      <ConfirmDialog
        visible={confirmVisible}
        title="Place This Order?"
        message={[
          `Pay ₹${Math.round(bill.total)} in cash on delivery.`,
          bill.deliveryDay && `Expected delivery: ${bill.deliveryDay}.`,
          selectedAddress && `To ${selectedAddress.addressLine1}, ${selectedAddress.pincode}.`,
        ]
          .filter(Boolean)
          .join('\n')}
        iconName="bag-check-outline"
        cancelAction={{ label: 'Go Back', onPress: () => setConfirmVisible(false) }}
        confirmAction={{ label: 'Place Order', variant: 'primary', onPress: handlePlaceOrder }}
        onDismiss={() => setConfirmVisible(false)}
      />

      {/* ────────────────── SELECT ADDRESS MODAL ────────────────── */}
      <Modal
        visible={showAddressModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAddressModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.modalHeader}>
              <Typography variant="h3">Select Delivery Address</Typography>
              <TouchableOpacity onPress={() => setShowAddressModal(false)}>
                <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={addresses}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setSelectedAddressId(item.id);
                    setOrderError('');
                    setShowAddressModal(false);
                  }}
                  style={styles.addressSelectItem}
                >
                  <Ionicons
                    name={selectedAddressId === item.id ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={selectedAddressId === item.id ? theme.colors.primary : theme.colors.textDisabled}
                    style={{ marginRight: 12 }}
                  />
                  <View style={{ flex: 1 }}>
                    <Typography variant="body" style={{ fontWeight: 'bold' }}>
                      {item.label}
                    </Typography>
                    <Typography variant="bodySmall" color="textSecondary">
                      {item.addressLine1}, {item.city} - {item.pincode}
                    </Typography>
                    {isServed(item.pincode) ? null : (
                      <Typography variant="bodySmall" color="error">
                        Not delivering here
                      </Typography>
                    )}
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

    </View>
  );
}
