import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp, Address } from '../../context/AppContext';
import { CartStackParamList } from '../../navigation/types';
import {
  Typography,
  Card,
  Button,
  Input,
  PriceSummaryCard,
  Avatar,
  Divider,
} from '../../design-system/components';
import { getStyles } from './CheckoutScreen.styles';
import { fontSize } from '../../design-system/tokens/typography';

type Props = NativeStackScreenProps<CartStackParamList, 'Checkout'>;

export default function CheckoutScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const {
    cart,
    addresses,
    addAddress,
    placeOrder,
    user,
  } = useApp();

  // Retrieve coupon params passed from CartScreen
  const routeParams = route.params as { appliedCoupon?: string; couponDiscount?: number } | undefined;
  const appliedCoupon = routeParams?.appliedCoupon || null;
  const couponDiscount = routeParams?.couponDiscount || 0;

  // ── States ────────────────────────────────────
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState('');

  // Modals
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showNewAddressModal, setShowNewAddressModal] = useState(false);
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);

  // Address Form State
  const [newLabel, setNewLabel] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newZip, setNewZip] = useState('');

  // Set default address on mount
  useEffect(() => {
    if (addresses.length > 0) {
      setSelectedAddressId(addresses[0].id);
    }
  }, [addresses]);

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId);

  // ── Calculations ──────────────────────────────
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * 10 * item.quantity, 0);
  const deliveryFee = subtotal > 1000 || subtotal === 0 ? 0 : 40;
  const total = Math.max(0, subtotal + deliveryFee - couponDiscount);

  // ── Address Handlers ──────────────────────────
  const handleAddNewAddress = () => {
    if (!newLabel || !newStreet || !newCity || !newZip) {
      alert('Please fill out all address fields.');
      return;
    }
    
    // Add address in AppContext
    const addressDetails = {
      label: ((newLabel === 'Home' || newLabel === 'Work' || newLabel === 'Other') ? newLabel : 'Home') as 'Home' | 'Work' | 'Other',
      recipientName: user.name,
      phone: user.phone,
      addressLine1: newStreet,
      pincode: newZip,
      city: newCity,
      state: 'Telangana', // default mock state
      isDefault: false,
    };
    
    addAddress(addressDetails);
    
    // Reset state & close
    setNewLabel('');
    setNewStreet('');
    setNewCity('');
    setNewZip('');
    setShowNewAddressModal(false);
  };

  // ── Checkout / Razorpay Flow ─────────────────
  const handlePlaceOrder = () => {
    if (!selectedAddressId) {
      setOrderError('Please select a delivery address.');
      return;
    }
    setOrderError('');
    setIsPlacingOrder(true);

    // Simulate POST /orders (generating order id)
    setTimeout(() => {
      setIsPlacingOrder(false);
      setShowRazorpayModal(true);
    }, 800);
  };

  const handleRazorpaySuccess = () => {
    setShowRazorpayModal(false);
    setIsPlacingOrder(true);

    // Simulate POST /payments/verify API call
    setTimeout(() => {
      const generatedOrderId = `MM-${Math.floor(1000 + Math.random() * 9000)}`;
      const generatedOrderNumber = `#MM-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      
      // Update Context state (adds to order history & clears cart)
      placeOrder(total);
      
      setIsPlacingOrder(false);
      
      // Navigate to Order Success Screen
      navigation.replace('OrderSuccess', {
        orderId: generatedOrderId,
        orderNumber: generatedOrderNumber,
        estimatedDelivery: '30-45 mins',
      });
    }, 600);
  };

  const handleRazorpayFailure = () => {
    setShowRazorpayModal(false);
    setIsPlacingOrder(false);
    setOrderError('Payment was cancelled or failed. Please try again.');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Typography variant="h2">Checkout</Typography>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Delivery Address Section */}
        <Card style={styles.sectionCard} elevation="none">
          <View style={styles.sectionHeader}>
            <Typography variant="h3">Delivery Address</Typography>
            <Button
              title="+ Add New"
              variant="secondary"
              onPress={() => setShowNewAddressModal(true)}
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
          {cart.map((item) => (
            <View key={item.product.id} style={styles.orderSummaryRow}>
              <Typography variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
                {item.product.name} <Typography variant="caption" color="textSecondary">({item.product.weight})</Typography> × {item.quantity}
              </Typography>
              <Typography variant="bodySmall" style={{ fontWeight: '600' }}>
                ₹{Math.round(item.product.price * 10 * item.quantity)}
              </Typography>
            </View>
          ))}
        </Card>

        {/* Price Summary Breakdown */}
        <View style={styles.priceSummaryContainer}>
          <PriceSummaryCard
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            couponDiscount={couponDiscount}
            totalAmount={total}
            couponCode={appliedCoupon || undefined}
          />
        </View>

        {/* Notes input */}
        <Card style={styles.sectionCard} elevation="none">
          <Typography variant="body" color="textSecondary" style={{ fontWeight: '600', marginBottom: 8 }}>
            Add Delivery Notes (Optional)
          </Typography>
          <Input
            placeholder="E.g., Leave with security guard, ring bell, call on arrival..."
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={2}
            style={styles.notesInput}
          />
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
          title={isPlacingOrder ? 'Processing...' : `Place Order & Pay  ₹${Math.round(total)}`}
          onPress={handlePlaceOrder}
          disabled={isPlacingOrder}
          loading={isPlacingOrder}
          style={styles.payBtn}
        />
        <Typography color="textSecondary" style={styles.powerByText}>
          Secured Payments powered by <Typography style={{ fontWeight: 'bold', color: '#0B2B64' }}>Razorpay</Typography>
        </Typography>
      </View>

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
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* ────────────────── ADD NEW ADDRESS MODAL ────────────────── */}
      <Modal
        visible={showNewAddressModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowNewAddressModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.modalHeader}>
              <Typography variant="h3">Add New Address</Typography>
              <TouchableOpacity onPress={() => setShowNewAddressModal(false)}>
                <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled">
              <Input
                placeholder="Label (e.g. Home, Office, Gym)"
                value={newLabel}
                onChangeText={setNewLabel}
                containerStyle={styles.formInput}
              />
              <Input
                placeholder="Street Address"
                value={newStreet}
                onChangeText={setNewStreet}
                containerStyle={styles.formInput}
              />
              <Input
                placeholder="City"
                value={newCity}
                onChangeText={setNewCity}
                containerStyle={styles.formInput}
              />
              <Input
                placeholder="Zip Code"
                value={newZip}
                onChangeText={setNewZip}
                keyboardType="numeric"
                containerStyle={styles.formInput}
              />
              
              <Button
                title="Save Address"
                onPress={handleAddNewAddress}
                style={{ marginTop: 8, height: 48 }}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ────────────────── RAZORPAY SIMULATOR SHEET ────────────────── */}
      <Modal
        visible={showRazorpayModal}
        animationType="slide"
        transparent
        onRequestClose={handleRazorpayFailure}
      >
        <View style={styles.modalOverlay}>
          <View>
            {/* Razorpay Brand Header */}
            <View style={styles.razorpayHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="card" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
                <Typography style={styles.razorpayLogo}>Razorpay</Typography>
              </View>
              <Typography style={styles.razorpayAmount}>₹{Math.round(total)}</Typography>
            </View>

            {/* Simulated Checkout Area */}
            <View style={styles.razorpayBody}>
              <Typography variant="h3" style={{ marginBottom: 4 }}>MeatMeets Checkout</Typography>
              <Typography variant="bodySmall" color="textSecondary" style={{ marginBottom: 16 }}>
                Fresh Meat Order (Prefill: {user.name} — {user.email})
              </Typography>
              
              <Divider style={{ marginVertical: 8 }} />

              <View style={styles.razorpayOptions}>
                <Button
                  title={`Pay Now  ₹${Math.round(total)} (Success)`}
                  onPress={handleRazorpaySuccess}
                  style={[styles.razorpayBtn, { backgroundColor: '#1A5FCE' }]}
                />
                <Button
                  title="Cancel Payment (Simulation Error)"
                  variant="outline"
                  onPress={handleRazorpayFailure}
                  style={styles.razorpayBtn}
                  textStyle={{ color: theme.colors.error }}
                />
              </View>

              <Typography align="center" variant="caption" color="textSecondary">
                This is a simulated Razorpay checkout for development testing.
              </Typography>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
