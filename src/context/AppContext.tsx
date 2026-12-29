import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  apiClient,
  saveTokens,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setSessionExpiredCallback,
} from '../services/apiClient';
import { mapCart, mapOrder, mapProduct } from '../services/mappers';

export interface WeightVariant {
  weight: number;
  label: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
}

export interface NutritionalInfo {
  calories: number;
  protein: number;
  fat: number;
  carbohydrates: number;
  per100g: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  weight: string;
  price: number;
  badge: string;
  description: string;
  images: string[];
  imageUri?: string;
  weightVariants: WeightVariant[];
  nutritionalInfo?: NutritionalInfo;
}

/** One pack size of a product, in the cart or in an order. */
export interface CartItem {
  sku: string;
  product: Pick<Product, 'id' | 'name' | 'weight' | 'price' | 'imageUri'>;
  quantity: number;
  weightGrams?: number;
  /** Why this can't be ordered right now, such as "Only 2 left". */
  problem?: string;
}

/** The cart's price in rupees, always worked out by the backend. */
export interface Bill {
  subtotal: number;
  deliveryFee: number;
  /** The fee before free delivery applies. */
  standardDeliveryFee: number;
  freeDeliveryAbove: number;
  deliveryDay?: string;
  discount: number;
  total: number;
  couponCode?: string;
  couponError?: string;
}

export interface StatusHistoryEntry {
  status: OrderStatus;
  timestamp: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  deliveryDay?: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  status: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  address: Omit<Address, 'id' | 'label' | 'isDefault'>;
  paymentMethod: string;
  cancellationReason?: string;
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  recipientName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  pincode: string;
  city: string;
  state: string;
  isDefault: boolean;
}

export interface Notification {
  id: string;
  type: 'order_update' | 'promo' | 'delivery' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isUnread: boolean;
  dateGroup: 'Today' | 'Yesterday' | 'Earlier';
}

export interface User {
  name: string;
  email: string;
  phone: string;
  avatarUri?: string;
  membership: string;
  loggedIn: boolean;
}

const EMPTY_BILL: Bill = {
  subtotal: 0,
  deliveryFee: 0,
  standardDeliveryFee: 0,
  freeDeliveryAbove: 0,
  discount: 0,
  total: 0,
};

interface AppContextType {
  products: Product[];
  productsLoading: boolean;
  refreshProducts: () => Promise<void>;
  cart: CartItem[];
  bill: Bill;
  /** Why the last cart change failed, until the customer closes the message. */
  cartError: string;
  clearCartError: () => void;
  savedProducts: string[];
  orders: Order[];
  addresses: Address[];
  notifications: Notification[];
  user: User;
  /** Adds the first pack size unless `sku` names another. The cart calls resolve to false after telling the customer what failed. */
  addToCart: (product: Product, quantity?: number, sku?: string) => Promise<boolean>;
  removeFromCart: (sku: string) => Promise<boolean>;
  updateCartQuantity: (sku: string, quantity: number) => Promise<boolean>;
  refreshCart: () => Promise<void>;
  applyCoupon: (code: string) => Promise<void>;
  removeCoupon: () => Promise<boolean>;
  toggleFavorite: (productId: string) => void;
  refreshOrders: () => Promise<void>;
  /** Places a cash on delivery order for everything in the cart. */
  placeOrder: (addressId: string) => Promise<Order>;
  addAddress: (address: Omit<Address, 'id'>) => Promise<void> | void;
  updateAddress: (id: string, address: Partial<Omit<Address, 'id'>>) => Promise<void> | void;
  deleteAddress: (id: string) => Promise<void> | void;
  setDefaultAddress: (id: string) => Promise<void> | void;
  updateProfile: (name: string, email: string) => Promise<void> | void;
  sendOtp: (phone: string, type?: 'login' | 'signup') => Promise<any>;
  verifyOtp: (phone: string, otp: string, isSignup?: boolean, name?: string, email?: string) => Promise<any>;
  logout: () => Promise<void> | void;
  /** Deletes the account and everything personal, then signs out. */
  deleteAccount: () => Promise<void>;
  /** Replaces the cart with the items of an earlier order. */
  reorder: (orderId: string) => Promise<boolean>;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bill, setBill] = useState<Bill>(EMPTY_BILL);
  const [cartError, setCartError] = useState('');
  const cartQueue = useRef<Promise<unknown>>(Promise.resolve());
  const [savedProducts, setSavedProducts] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [user, setUser] = useState<User>({
    name: '',
    email: '',
    phone: '',
    membership: 'Silver Member',
    loggedIn: false,
  });

  const fetchAddresses = async () => {
    try {
      const res = await apiClient.get('/addresses');
      if (res.success && res.data) {
        const mapped = res.data.map((addr: any) => ({
          id: addr._id,
          label: addr.label || 'Home',
          recipientName: addr.recipientName || '',
          phone: addr.phone || '',
          addressLine1: addr.addressLine1 || '',
          addressLine2: addr.addressLine2 || '',
          pincode: addr.pincode || '',
          city: addr.city || '',
          state: addr.state || '',
          isDefault: !!addr.isDefault,
        }));
        setAddresses(mapped);
      }
    } catch (e) {
      console.error('Failed to fetch addresses:', e);
    }
  };

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await getAccessToken();
        if (token) {
          const res = await apiClient.get('/users/me');
          if (res.success && res.data) {
            const userData = res.data;
            setUser({
              name: userData.name || '',
              email: userData.email || '',
              phone: userData.phone || '',
              avatarUri: userData.avatar || undefined,
              membership: userData.membership || 'Silver Member',
              loggedIn: true,
            });
            await AsyncStorage.setItem('@meatmeets/user_profile', JSON.stringify(userData));
            loadAccount();
          }
        }
      } catch (e) {
        console.error('Failed to restore session:', e);
      }
    };

    restoreSession();
    refreshProducts();

    setSessionExpiredCallback(() => {
      setUser({
        name: '',
        email: '',
        phone: '',
        membership: 'Silver Member',
        loggedIn: false,
      });
      clearAccount();
    });
  }, []);

  const refreshProducts = async () => {
    setProductsLoading(true);
    try {
      const res = await apiClient.get('/products?limit=100');
      setProducts(res.data.products.map(mapProduct));
    } catch (e) {
      console.error('Failed to fetch products:', e);
    } finally {
      setProductsLoading(false);
    }
  };

  const loadAccount = () => {
    fetchAddresses();
    refreshCart();
    refreshOrders();
  };

  const clearAccount = () => {
    setAddresses([]);
    setOrders([]);
    setCart([]);
    setBill(EMPTY_BILL);
  };

  const sendOtp = async (phone: string, type?: 'login' | 'signup') => {
    return await apiClient.post('/auth/send-otp', { phone, type });
  };

  const verifyOtp = async (
    phone: string,
    otp: string,
    isSignup?: boolean,
    name?: string,
    email?: string
  ) => {
    const res = await apiClient.post('/auth/verify-otp', { phone, otp });
    if (res.success && res.data) {
      const { accessToken, refreshToken, user: backendUser } = res.data;
      await saveTokens(accessToken, refreshToken);

      let finalUser = backendUser;

      if (isSignup && name) {
        try {
          const updateRes = await apiClient.patch('/users/me', { name, email });
          if (updateRes.success && updateRes.data) {
            finalUser = updateRes.data;
          }
        } catch (updateErr) {
          console.error('Failed to update profile during verification:', updateErr);
        }
      }

      const appUser: User = {
        name: finalUser.name || '',
        email: finalUser.email || '',
        phone: finalUser.phone || phone,
        avatarUri: finalUser.avatar || undefined,
        membership: finalUser.membership || 'Silver Member',
        loggedIn: true,
      };

      setUser(appUser);
      await AsyncStorage.setItem('@meatmeets/user_profile', JSON.stringify(finalUser));
      loadAccount();
      return res;
    }
    throw new Error('Authentication failed');
  };


  // One cart request at a time, so an earlier reply can't overwrite a later one.
  const sendCart = (send: () => Promise<any>): Promise<void> => {
    const sent = cartQueue.current.then(async () => {
      const { items, bill: newBill } = mapCart((await send()).data);
      setCart(items);
      setBill(newBill);
    });
    cartQueue.current = sent.catch(() => {});
    return sent;
  };

  const changeCart = (send: () => Promise<any>) =>
    sendCart(send).then(
      () => true,
      (e) => {
        setCartError(e.message);
        return false;
      }
    );

  const refreshCart = () =>
    sendCart(() => apiClient.get('/cart')).catch((e) => console.error('Failed to fetch cart:', e));

  const addToCart = (product: Product, quantity: number = 1, sku = product.weightVariants[0]?.sku) =>
    changeCart(() => apiClient.post('/cart/items', { productId: product.id, sku, quantity }));

  const removeFromCart = (sku: string) => changeCart(() => apiClient.delete(`/cart/items/${sku}`));

  const updateCartQuantity = (sku: string, quantity: number) =>
    changeCart(() => apiClient.patch(`/cart/items/${sku}`, { quantity }));

  const applyCoupon = (code: string) =>
    sendCart(() => apiClient.post('/cart/apply-coupon', { code }));

  const removeCoupon = () => changeCart(() => apiClient.delete('/cart/remove-coupon'));

  const toggleFavorite = (productId: string) => {
    setSavedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const refreshOrders = async () => {
    try {
      const res = await apiClient.get('/orders?limit=100');
      setOrders(res.data.map(mapOrder));
    } catch (e) {
      console.error('Failed to fetch orders:', e);
    }
  };

  const placeOrder = async (addressId: string) => {
    try {
      const res = await apiClient.post('/orders', { addressId, paymentMethod: 'cod' });
      const order = mapOrder(res.data.order);
      setOrders((prev) => [order, ...prev]);
      return order;
    } catch (e) {
      // The order may have been placed even though its reply was lost.
      refreshOrders();
      throw e;
    } finally {
      refreshCart();
    }
  };

  const addAddress = async (address: Omit<Address, 'id'>) => {
    try {
      const payload = {
        label: address.label,
        recipientName: address.recipientName,
        phone: address.phone,
        addressLine1: address.addressLine1,
        addressLine2: address.addressLine2,
        pincode: address.pincode,
        city: address.city,
        state: address.state,
        isDefault: address.isDefault,
      };
      const res = await apiClient.post('/addresses', payload);
      if (res.success && res.data) {
        const newAddr: Address = {
          id: res.data._id,
          label: res.data.label || 'Home',
          recipientName: res.data.recipientName || '',
          phone: res.data.phone || '',
          addressLine1: res.data.addressLine1 || '',
          addressLine2: res.data.addressLine2 || '',
          pincode: res.data.pincode || '',
          city: res.data.city || '',
          state: res.data.state || '',
          isDefault: !!res.data.isDefault,
        };
        setAddresses((prev) => {
          if (newAddr.isDefault) {
            return [...prev.map((a) => ({ ...a, isDefault: false })), newAddr];
          }
          return [...prev, newAddr];
        });
      }
    } catch (e) {
      console.error('Failed to add address:', e);
      throw e;
    }
  };

  const updateAddress = async (id: string, address: Partial<Omit<Address, 'id'>>) => {
    try {
      const payload = {
        label: address.label,
        recipientName: address.recipientName,
        phone: address.phone,
        addressLine1: address.addressLine1,
        addressLine2: address.addressLine2,
        pincode: address.pincode,
        city: address.city,
        state: address.state,
        isDefault: address.isDefault,
      };
      const res = await apiClient.put(`/addresses/${id}`, payload);
      if (res.success && res.data) {
        const updatedAddr: Address = {
          id: res.data._id,
          label: res.data.label || 'Home',
          recipientName: res.data.recipientName || '',
          phone: res.data.phone || '',
          addressLine1: res.data.addressLine1 || '',
          addressLine2: res.data.addressLine2 || '',
          pincode: res.data.pincode || '',
          city: res.data.city || '',
          state: res.data.state || '',
          isDefault: !!res.data.isDefault,
        };
        setAddresses((prev) =>
          prev.map((a) => {
            if (a.id !== id) return updatedAddr.isDefault ? { ...a, isDefault: false } : a;
            return updatedAddr;
          })
        );
      }
    } catch (e) {
      console.error('Failed to update address:', e);
      throw e;
    }
  };

  const deleteAddress = async (id: string) => {
    try {
      const res = await apiClient.delete(`/addresses/${id}`);
      if (res.success) {
        setAddresses((prev) => prev.filter((a) => a.id !== id));
      }
    } catch (e) {
      console.error('Failed to delete address:', e);
      throw e;
    }
  };

  const setDefaultAddress = async (id: string) => {
    try {
      const res = await apiClient.patch(`/addresses/${id}/set-default`);
      if (res.success) {
        setAddresses((prev) =>
          prev.map((a) => ({ ...a, isDefault: a.id === id }))
        );
      }
    } catch (e) {
      console.error('Failed to set default address:', e);
      throw e;
    }
  };

  const updateProfile = async (name: string, email: string) => {
    try {
      const res = await apiClient.patch('/users/me', { name, email });
      if (res.success && res.data) {
        const updated = res.data;
        setUser((prev) => ({
          ...prev,
          name: updated.name || name,
          email: updated.email || email,
          avatarUri: undefined,
        }));
        await AsyncStorage.setItem('@meatmeets/user_profile', JSON.stringify(updated));
      }
    } catch (error) {
      console.error('updateProfile API error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      const refreshToken = await getRefreshToken();
      if (refreshToken) {
        await apiClient.post('/auth/logout', { refreshToken }).catch(() => {});
      }
    } catch (e) {
      console.error('Logout error:', e);
    } finally {
      await clearTokens();
      await AsyncStorage.removeItem('@meatmeets/user_profile');
      setUser({
        name: '',
        email: '',
        phone: '',
        membership: 'Silver Member',
        loggedIn: false,
      });
      clearAccount();
    }
  };

  const deleteAccount = async () => {
    await apiClient.delete('/users/me');
    await AsyncStorage.removeItem('@meatmeets/delivery_pincode');
    await logout();
  };

  const reorder = (orderId: string) => changeCart(() => apiClient.post(`/orders/${orderId}/reorder`));

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isUnread: false } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isUnread: false })));
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        products,
        productsLoading,
        refreshProducts,
        cart,
        bill,
        cartError,
        clearCartError: () => setCartError(''),
        savedProducts,
        orders,
        addresses,
        notifications,
        user,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        refreshCart,
        applyCoupon,
        removeCoupon,
        toggleFavorite,
        refreshOrders,
        placeOrder,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        updateProfile,
        sendOtp,
        verifyOtp,
        logout,
        deleteAccount,
        reorder,
        markNotificationRead,
        markAllNotificationsRead,
        dismissNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
