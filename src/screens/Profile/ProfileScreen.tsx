import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Switch,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Badge,
  Card,
  Input,
  Button,
} from '../../design-system/components';
import { getStyles } from './ProfileScreen.styles';

interface SettingsItem {
  icon: string;
  label: string;
  value: string | null;
  destructive?: boolean;
  actionKey?: 'editProfile' | 'orders' | 'favorites' | 'payments' | 'addresses' | 'logout';
}

interface SettingsGroup {
  title: string;
  items: SettingsItem[];
}

export default function ProfileScreen() {
  const { theme, toggleTheme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    user,
    orders,
    savedProducts,
    products,
    paymentMethods,
    addresses,
    login,
    logout,
    updateProfile,
    addPaymentMethod,
    deletePaymentMethod,
    addAddress,
    deleteAddress,
    addToCart,
    toggleFavorite,
  } = useApp();

  const [activeModal, setActiveModal] = useState<'editProfile' | 'orders' | 'favorites' | 'payments' | 'addresses' | null>(null);

  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');
  const [newAddressLabel, setNewAddressLabel] = useState('');
  const [newAddressStreet, setNewAddressStreet] = useState('');
  const [newAddressCity, setNewAddressCity] = useState('');
  const [newAddressZip, setNewAddressZip] = useState('');

  const settingsGroups: SettingsGroup[] = [
    {
      title: 'My Account',
      items: [
        { icon: 'person-outline', label: 'Edit Profile Details', value: null, actionKey: 'editProfile' },
        { icon: 'receipt-outline', label: 'Order History', value: `${orders.length} Orders`, actionKey: 'orders' },
        { icon: 'heart-outline', label: 'Saved Products', value: `${savedProducts.length} Items`, actionKey: 'favorites' },
        { icon: 'card-outline', label: 'Payment Methods', value: `${paymentMethods.length} Saved`, actionKey: 'payments' },
        { icon: 'location-outline', label: 'Delivery Addresses', value: `${addresses.length} Saved`, actionKey: 'addresses' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: 'moon-outline', label: 'Dark Theme Mode', value: 'switch' },
        { icon: 'notifications-outline', label: 'Push Notifications', value: 'Enabled' },
      ],
    },
    {
      title: 'Support & Info',
      items: [
        { icon: 'help-circle-outline', label: 'Help & FAQ', value: null },
        { icon: 'shield-checkmark-outline', label: 'Privacy Policy', value: null },
        { icon: 'log-out-outline', label: 'Log Out', value: null, destructive: true, actionKey: 'logout' },
      ],
    },
  ];

  const handleAction = (item: SettingsItem) => {
    if (item.actionKey === 'logout') {
      logout();
      return;
    }
    if (item.actionKey) {
      if (item.actionKey === 'editProfile') {
        setEditName(user.name);
        setEditEmail(user.email);
      }
      setActiveModal(item.actionKey);
    }
  };

  const handleSaveProfile = () => {
    updateProfile(editName, editEmail);
    setActiveModal(null);
  };

  const handleAddCard = () => {
    if (!newCardNumber || !newCardExpiry) return;
    addPaymentMethod({
      cardholder: user.name,
      cardNumber: newCardNumber,
      expiry: newCardExpiry,
    });
    setNewCardNumber('');
    setNewCardExpiry('');
  };

  const handleAddAddress = () => {
    if (!newAddressLabel || !newAddressStreet || !newAddressCity || !newAddressZip) return;
    addAddress({
      label: newAddressLabel,
      street: newAddressStreet,
      city: newAddressCity,
      zip: newAddressZip,
    });
    setNewAddressLabel('');
    setNewAddressStreet('');
    setNewAddressCity('');
    setNewAddressZip('');
  };

  const handleLogin = () => {
    if (!loginEmail) return;
    login(loginEmail);
    setLoginEmail('');
    setLoginPassword('');
  };

  if (!user.loggedIn) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center' }]}>
        <View style={styles.loginCard}>
          <Typography style={styles.loginEmoji}>🥩</Typography>
          <Typography variant="h1" align="center" style={{ marginBottom: 4 }}>Welcome to MeatMeets</Typography>
          <Typography variant="body" color="textSecondary" align="center" style={{ lineHeight: 22, marginBottom: 24 }}>
            Sign in to browse and purchase premium steaks.
          </Typography>

          <Input
            placeholder="Email Address"
            value={loginEmail}
            onChangeText={setLoginEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            containerStyle={{ width: '100%' }}
          />

          <Input
            placeholder="Password"
            value={loginPassword}
            onChangeText={setLoginPassword}
            secureTextEntry
            containerStyle={{ width: '100%', marginTop: 16 }}
          />

          <Button
            title="Sign In"
            onPress={handleLogin}
            style={styles.loginBtn}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Typography variant="h2">Profile</Typography>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <Card
          style={styles.profileCard}
          elevation="sm"
        >
          <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
            <Typography style={styles.avatarText}>
              {user.name ? user.name.slice(0, 2).toUpperCase() : 'ME'}
            </Typography>
          </View>
          <View style={styles.profileDetails}>
            <Typography variant="h2" color="textPrimary">{user.name}</Typography>
            <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: 2 }}>{user.email}</Typography>
            <View style={[styles.badge, { backgroundColor: theme.colors.accentLight }]}>
              <Ionicons name="ribbon-outline" size={14} color={theme.colors.accent} />
              <Typography variant="caption" color="accent" style={{ fontWeight: 'bold' }}> {user.membership}</Typography>
            </View>
          </View>
        </Card>

        {/* Settings Groups */}
        {settingsGroups.map((group, groupIdx) => (
          <View key={groupIdx} style={styles.groupContainer}>
            <Typography variant="overline" color="textSecondary" style={styles.groupTitle}>{group.title}</Typography>
            <View
              style={[
                styles.groupCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              {group.items.map((item, itemIdx) => {
                const isLast = itemIdx === group.items.length - 1;
                return (
                  <View key={itemIdx}>
                    <View style={[styles.itemRow, isLast && styles.noBorder, { borderBottomColor: theme.colors.border }]}>
                      <View style={styles.itemLeft}>
                        <Ionicons
                          name={item.icon as any}
                          size={20}
                          color={item.destructive ? theme.colors.error : theme.colors.textSecondary}
                          style={styles.itemIcon}
                        />
                        <Typography
                          variant="body"
                          style={{
                            color: item.destructive ? theme.colors.error : theme.colors.textPrimary,
                            fontWeight: item.destructive ? 'bold' : '500',
                          }}
                        >
                          {item.label}
                        </Typography>
                      </View>

                      {/* Right Hand Value/Action */}
                      {item.value === 'switch' ? (
                        <Switch
                          value={theme.isDark}
                          onValueChange={toggleTheme}
                          trackColor={{ false: theme.colors.borderStrong, true: theme.colors.primaryLight }}
                          thumbColor={theme.isDark ? theme.colors.primary : theme.colors.textDisabled}
                        />
                      ) : (
                        <TouchableOpacity onPress={() => handleAction(item)} style={styles.itemRight}>
                          {item.value && (
                            <Typography variant="bodySmall" color="textSecondary" style={styles.itemValText}>
                              {item.value}
                            </Typography>
                          )}
                          {!item.destructive && (
                            <Ionicons name="chevron-forward" size={16} color={theme.colors.textDisabled} />
                          )}
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Dynamic Interactive Modals */}
      
      {/* 1. EDIT PROFILE MODAL */}
      <Modal visible={activeModal === 'editProfile'} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContent} elevation="lg">
            <Typography variant="h2" style={{ marginBottom: 16 }}>Edit Profile</Typography>
            
            <Input
              placeholder="Full Name"
              value={editName}
              onChangeText={setEditName}
              containerStyle={{ marginBottom: 12 }}
            />
            <Input
              placeholder="Email Address"
              value={editEmail}
              onChangeText={setEditEmail}
              keyboardType="email-address"
              containerStyle={{ marginBottom: 16 }}
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity onPress={() => setActiveModal(null)} style={[styles.cancelBtn, { borderColor: theme.colors.border }]}>
                <Typography variant="body" color="textSecondary">Cancel</Typography>
              </TouchableOpacity>
              <Button title="Save" onPress={handleSaveProfile} style={styles.saveBtn} />
            </View>
          </Card>
        </View>
      </Modal>

      {/* 2. ORDER HISTORY MODAL */}
      <Modal visible={activeModal === 'orders'} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContentLarge} elevation="lg">
            <View style={styles.modalHeader}>
              <Typography variant="h2">Order History</Typography>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {orders.length === 0 ? (
                <Typography variant="body" color="textSecondary" align="center" style={{ marginTop: 24 }}>No orders placed yet.</Typography>
              ) : (
                orders.map((order) => (
                  <View key={order.id} style={[styles.orderCard, { borderColor: theme.colors.border }]}>
                    <View style={styles.orderHeader}>
                      <Typography variant="body" style={{ fontWeight: 'bold' }}>Order ID: {order.id}</Typography>
                      <Typography variant="caption" color="textSecondary">{order.date}</Typography>
                    </View>
                    <View style={styles.orderItems}>
                      {order.items.map((item, index) => (
                        <Typography key={index} variant="bodySmall" color="textSecondary" style={{ marginVertical: 2 }}>
                          • {item.product.name} (x{item.quantity})
                        </Typography>
                      ))}
                    </View>
                    <Typography variant="price" color="primary" style={{ marginTop: 4, textAlign: 'right' }}>
                      Total Paid: ${order.total.toFixed(2)}
                    </Typography>
                  </View>
                ))
              )}
            </ScrollView>
          </Card>
        </View>
      </Modal>

      {/* 3. SAVED PRODUCTS MODAL */}
      <Modal visible={activeModal === 'favorites'} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContentLarge} elevation="lg">
            <View style={styles.modalHeader}>
              <Typography variant="h2">Saved Products</Typography>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {savedProducts.length === 0 ? (
                <Typography variant="body" color="textSecondary" align="center" style={{ marginTop: 24 }}>No saved products yet.</Typography>
              ) : (
                products
                  .filter((p) => savedProducts.includes(p.id))
                  .map((product) => (
                    <View key={product.id} style={[styles.favItemCard, { borderColor: theme.colors.border }]}>
                      <Typography style={{ fontSize: 32 }}>{product.icon}</Typography>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Typography variant="body" style={{ fontWeight: 'bold' }}>{product.name}</Typography>
                        <Typography variant="bodySmall" color="primary" style={{ fontWeight: 'bold', marginTop: 2 }}>
                          ${product.price.toFixed(2)}
                        </Typography>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <TouchableOpacity
                          onPress={() => {
                            addToCart(product, 1);
                          }}
                          style={[styles.favCartBtn, { backgroundColor: theme.colors.success }]}
                        >
                          <Ionicons name="cart-outline" size={16} color="#FFFFFF" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => toggleFavorite(product.id)}
                          style={[styles.favCartBtn, { backgroundColor: theme.colors.primary, marginLeft: 6 }]}
                        >
                          <Ionicons name="trash-outline" size={16} color="#FFFFFF" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))
              )}
            </ScrollView>
          </Card>
        </View>
      </Modal>

      {/* 4. PAYMENT METHODS MODAL */}
      <Modal visible={activeModal === 'payments'} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContentLarge} elevation="lg">
            <View style={styles.modalHeader}>
              <Typography variant="h2">Payment Methods</Typography>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {paymentMethods.map((method) => (
                <View key={method.id} style={[styles.paymentCardItem, { borderColor: theme.colors.border }]}>
                  <Ionicons name="card-outline" size={32} color={theme.colors.textPrimary} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Typography variant="body" style={{ fontWeight: 'bold' }}>{method.cardNumber}</Typography>
                    <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                      {method.cardholder} • Exp: {method.expiry}
                    </Typography>
                  </View>
                  {paymentMethods.length > 1 && (
                    <TouchableOpacity onPress={() => deletePaymentMethod(method.id)}>
                      <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
                    </TouchableOpacity>
                  )}
                </View>
              ))}

              <View style={[styles.addCardForm, { borderTopColor: theme.colors.border }]}>
                <Typography variant="body" style={{ fontWeight: 'bold', marginBottom: 12 }}>Add Credit/Debit Card</Typography>
                <Input
                  placeholder="Card Number"
                  value={newCardNumber}
                  onChangeText={setNewCardNumber}
                  keyboardType="numeric"
                  maxLength={19}
                  containerStyle={{ marginBottom: 12 }}
                />
                <Input
                  placeholder="Expiry Date (MM/YY)"
                  value={newCardExpiry}
                  onChangeText={setNewCardExpiry}
                  maxLength={5}
                  containerStyle={{ marginBottom: 16 }}
                />
                <Button title="Add Card" onPress={handleAddCard} style={{ width: '100%' }} />
              </View>
            </ScrollView>
          </Card>
        </View>
      </Modal>

      {/* 5. DELIVERY ADDRESSES MODAL */}
      <Modal visible={activeModal === 'addresses'} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContentLarge} elevation="lg">
            <View style={styles.modalHeader}>
              <Typography variant="h2">Delivery Addresses</Typography>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {addresses.map((addr) => (
                <View key={addr.id} style={[styles.paymentCardItem, { borderColor: theme.colors.border }]}>
                  <Ionicons name="location-outline" size={28} color={theme.colors.textPrimary} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Typography variant="body" style={{ fontWeight: 'bold' }}>{addr.label}</Typography>
                    <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                      {addr.street}, {addr.city} {addr.zip}
                    </Typography>
                  </View>
                  {addresses.length > 1 && (
                    <TouchableOpacity onPress={() => deleteAddress(addr.id)}>
                      <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
                    </TouchableOpacity>
                  )}
                </View>
              ))}

              <View style={[styles.addCardForm, { borderTopColor: theme.colors.border }]}>
                <Typography variant="body" style={{ fontWeight: 'bold', marginBottom: 12 }}>Add Delivery Address</Typography>
                <Input
                  placeholder="Address Label (e.g. Work, Home)"
                  value={newAddressLabel}
                  onChangeText={setNewAddressLabel}
                  containerStyle={{ marginBottom: 12 }}
                />
                <Input
                  placeholder="Street"
                  value={newAddressStreet}
                  onChangeText={setNewAddressStreet}
                  containerStyle={{ marginBottom: 12 }}
                />
                <View style={{ flexDirection: 'row', marginBottom: 16 }}>
                  <Input
                    placeholder="City"
                    value={newAddressCity}
                    onChangeText={setNewAddressCity}
                    containerStyle={{ flex: 2 }}
                  />
                  <Input
                    placeholder="Zip"
                    value={newAddressZip}
                    onChangeText={setNewAddressZip}
                    keyboardType="numeric"
                    containerStyle={{ flex: 1, marginLeft: 8 }}
                  />
                </View>
                <Button title="Add Address" onPress={handleAddAddress} style={{ width: '100%' }} />
              </View>
            </ScrollView>
          </Card>
        </View>
      </Modal>
    </View>
  );
}
