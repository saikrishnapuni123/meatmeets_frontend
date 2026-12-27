import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  apiClient,
  saveTokens,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setSessionExpiredCallback,
} from '../services/apiClient';
import { API_BASE_URL } from '../config/api';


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
  rating: number;
  badge: string;
  icon: string;
  description: string;
  images: string[];
  imageUri?: string;
  weightVariants: WeightVariant[];
  nutritionalInfo?: NutritionalInfo;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StatusHistoryEntry {
  status: OrderStatus;
  timestamp: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  status: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  address: Address;
  paymentMethod: string;
  estimatedDelivery: string;
  cancellationReason?: string;
}

export interface PaymentMethod {
  id: string;
  cardholder: string;
  cardNumber: string;
  expiry: string;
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

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Boneless Mutton',
    category: 'Mutton',
    weight: '500g',
    price: 18.99,
    rating: 4.9,
    badge: 'Tender Cut',
    icon: '🥩',
    description: 'Fresh, pasture-raised boneless mutton, hand-diced into bite-sized cubes. Incredibly lean, tender, and rich in flavor. Ideal for classic curries, stews, and succulent mutton tikka.',
    images: [],
    weightVariants: [{ weight: 500, label: '500g', price: 18.99, sku: 'M-500' }],
  },
  {
    id: '2',
    name: 'Tender Mutton (With Bone)',
    category: 'Mutton',
    weight: '1kg',
    price: 24.99,
    rating: 4.8,
    badge: 'Curry Cut',
    icon: '🍖',
    description: 'A premium mix of shoulder and leg cuts with bone. The bone marrow adds deep, rich flavor and gelatinous thickness to stews, slow-cooked curries, and biryanis.',
    images: [],
    weightVariants: [{ weight: 1000, label: '1kg', price: 24.99, sku: 'M-1000' }],
  },
  {
    id: '3',
    name: 'Fresh Mutton Liver (Kaleji)',
    category: 'Offal',
    weight: '250g',
    price: 8.50,
    rating: 4.7,
    badge: 'Iron Rich',
    icon: '🥩',
    description: 'Fresh, nutrient-dense mutton liver. High in iron, protein, and essential vitamins. Soft and velvety texture when prepared right. Best enjoyed pan-seared with sautéed onions, green chilies, and traditional spices.',
    images: [],
    weightVariants: [{ weight: 250, label: '250g', price: 8.50, sku: 'M-250' }],
  },
  {
    id: '4',
    name: 'Fresh Mutton Kidney (Gurda)',
    category: 'Offal',
    weight: '250g',
    price: 9.00,
    rating: 4.6,
    badge: 'Premium Quality',
    icon: '🥩',
    description: 'Tender and fresh mutton kidneys, carefully cleaned and prepared. A delicacy known for its unique texture and robust, earthy flavor. Perfect for sautéing or slow-cooking in spiced gravies.',
    images: [],
    weightVariants: [{ weight: 250, label: '250g', price: 9.00, sku: 'MK-250' }],
  },
];

const MOCK_ADDRESS_1: Address = {
  id: '1',
  label: 'Home',
  recipientName: 'Gourmet Chef',
  phone: '+91 98765 43210',
  addressLine1: '12-3 MG Road, Banjara Hills',
  addressLine2: 'Near Central Mall',
  pincode: '500034',
  city: 'Hyderabad',
  state: 'Telangana',
  isDefault: true,
};

const MOCK_ADDRESS_2: Address = {
  id: '2',
  label: 'Work',
  recipientName: 'Gourmet Chef',
  phone: '+91 98765 43210',
  addressLine1: 'HITEC City, Madhapur',
  pincode: '500081',
  city: 'Hyderabad',
  state: 'Telangana',
  isDefault: false,
};

const MOCK_ORDERS: Order[] = [
  {
    id: 'MM-2026-00123',
    orderNumber: 'MM-2026-00123',
    date: '2026-06-18',
    items: [{ product: PRODUCTS[0], quantity: 1 }, { product: PRODUCTS[3], quantity: 2 }],
    subtotal: 36.99,
    deliveryFee: 49,
    discount: 0,
    total: 85.99,
    status: 'out_for_delivery',
    statusHistory: [
      { status: 'pending', timestamp: '18 Jun, 10:00 AM' },
      { status: 'confirmed', timestamp: '18 Jun, 10:05 AM' },
      { status: 'processing', timestamp: '18 Jun, 10:30 AM' },
      { status: 'packed', timestamp: '18 Jun, 11:00 AM' },
      { status: 'out_for_delivery', timestamp: '18 Jun, 11:45 AM' },
    ],
    address: MOCK_ADDRESS_1,
    paymentMethod: 'UPI — chef@paytm',
    estimatedDelivery: 'Today, 12:30 PM',
  },
  {
    id: 'MM-2026-00098',
    orderNumber: 'MM-2026-00098',
    date: '2026-06-10',
    items: [{ product: PRODUCTS[3], quantity: 2 }],
    subtotal: 18.00,
    deliveryFee: 49,
    discount: 10,
    total: 57.00,
    status: 'delivered',
    statusHistory: [
      { status: 'pending', timestamp: '10 Jun, 9:00 AM' },
      { status: 'confirmed', timestamp: '10 Jun, 9:05 AM' },
      { status: 'processing', timestamp: '10 Jun, 9:20 AM' },
      { status: 'packed', timestamp: '10 Jun, 9:50 AM' },
      { status: 'out_for_delivery', timestamp: '10 Jun, 10:30 AM' },
      { status: 'delivered', timestamp: '10 Jun, 11:15 AM' },
    ],
    address: MOCK_ADDRESS_1,
    paymentMethod: '•••• •••• •••• 4321',
    estimatedDelivery: '10 Jun, 11:15 AM',
  },
  {
    id: 'MM-2026-00067',
    orderNumber: 'MM-2026-00067',
    date: '2026-05-25',
    items: [{ product: PRODUCTS[1], quantity: 1 }],
    subtotal: 24.99,
    deliveryFee: 49,
    discount: 0,
    total: 73.99,
    status: 'cancelled',
    statusHistory: [
      { status: 'pending', timestamp: '25 May, 3:00 PM' },
      { status: 'cancelled', timestamp: '25 May, 3:05 PM' },
    ],
    address: MOCK_ADDRESS_2,
    paymentMethod: 'UPI — chef@paytm',
    estimatedDelivery: '25 May',
    cancellationReason: 'Changed my mind',
  },
];

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'order_update',
    title: 'Order Out for Delivery 🛵',
    message: 'Your order #MM-2026-00123 is on its way! ETA: 12:30 PM',
    timestamp: 'Just now',
    isUnread: true,
    dateGroup: 'Today',
  },
  {
    id: 'n2',
    type: 'promo',
    title: 'Weekend Special: 20% Off Mutton!',
    message: 'Use code MUTTON20 at checkout. Valid till Sunday midnight.',
    timestamp: '2 hours ago',
    isUnread: true,
    dateGroup: 'Today',
  },
  {
    id: 'n3',
    type: 'delivery',
    title: 'Order Delivered ✅',
    message: 'Your order #MM-2026-00098 has been delivered. Enjoy your meal!',
    timestamp: 'Yesterday 11:15 AM',
    isUnread: false,
    dateGroup: 'Yesterday',
  },
  {
    id: 'n4',
    type: 'system',
    title: 'Profile Updated',
    message: 'Your profile information was successfully updated.',
    timestamp: 'Yesterday 9:00 AM',
    isUnread: false,
    dateGroup: 'Yesterday',
  },
  {
    id: 'n5',
    type: 'promo',
    title: 'New: Premium Boneless Mutton 🥩',
    message: 'Fresh, pasture-raised boneless mutton is now available. Try it today!',
    timestamp: '25 May',
    isUnread: false,
    dateGroup: 'Earlier',
  },
];

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  savedProducts: string[];
  orders: Order[];
  paymentMethods: PaymentMethod[];
  addresses: Address[];
  notifications: Notification[];
  user: User;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  placeOrder: (total: number, addressId?: string) => Order;
  addPaymentMethod: (card: Omit<PaymentMethod, 'id'>) => void;
  deletePaymentMethod: (id: string) => void;
  addAddress: (address: Omit<Address, 'id'>) => Promise<void> | void;
  updateAddress: (id: string, address: Partial<Omit<Address, 'id'>>) => Promise<void> | void;
  deleteAddress: (id: string) => Promise<void> | void;
  setDefaultAddress: (id: string) => Promise<void> | void;
  updateProfile: (name: string, email: string) => Promise<void> | void;
  sendOtp: (phone: string, type?: 'login' | 'signup') => Promise<any>;
  verifyOtp: (phone: string, otp: string, isSignup?: boolean, name?: string, email?: string) => Promise<any>;
  login: (email: string) => void;
  logout: () => Promise<void> | void;
  cancelOrder: (orderId: string, reason: string) => void;
  reorder: (orderId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedProducts, setSavedProducts] = useState<string[]>(['1', '4']);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: '1', cardholder: 'Gourmet Chef', cardNumber: '•••• •••• •••• 4321', expiry: '12/29' },
  ]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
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
            fetchAddresses();
          }
        }
      } catch (e) {
        console.error('Failed to restore session:', e);
      }
    };

    restoreSession();
    fetchProducts();

    setSessionExpiredCallback(() => {
      setUser({
        name: '',
        email: '',
        phone: '',
        membership: 'Silver Member',
        loggedIn: false,
      });
      setCart([]);
    });
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await apiClient.get('/products');
      if (res.success && res.data && res.data.products) {
        const mapped = res.data.products.map((p: any) => {
          const catName = p.categoryId?.name || 'Mutton';
          const firstVariant = p.variants && p.variants[0];
          const weightLabel = firstVariant?.label || '500g';
          const frontendPrice = firstVariant ? firstVariant.price / 1000 : 0;
          const badge = p.badge || 'Fresh Cut';
          
          const firstImage = p.images?.[0];
          let imageUri = undefined;
          if (firstImage) {
            imageUri = firstImage.startsWith('http') 
              ? firstImage 
              : API_BASE_URL.replace('/api', '') + firstImage;
          }

          const mappedVariants = (p.variants || []).map((v: any) => ({
            weight: v.weightGrams,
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

          return {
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
              per100g: true,
            } : undefined,
          };
        });
        setProducts(mapped);
      }
    } catch (e) {
      console.error('Failed to fetch products:', e);
    }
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
      fetchAddresses();
      return res;
    }
    throw new Error('Authentication failed');
  };


  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (productId: string) => {
    setSavedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const placeOrder = (total: number, addressId?: string): Order => {
    const defaultAddress = addresses.find((a) => a.isDefault) || addresses[0];
    const addr = addressId ? (addresses.find((a) => a.id === addressId) ?? defaultAddress) : defaultAddress;
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const orderId = `MM-2026-${String(Math.floor(100 + Math.random() * 900)).padStart(5, '0')}`;
    const newOrder: Order = {
      id: orderId,
      orderNumber: orderId,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal: Math.round(subtotal * 100) / 100,
      deliveryFee: 49,
      discount: Math.round((subtotal + 49 - total) * 100) / 100,
      total,
      status: 'pending',
      statusHistory: [{ status: 'pending', timestamp: new Date().toLocaleString('en-IN') }],
      address: addr,
      paymentMethod: paymentMethods[0]?.cardNumber || 'UPI',
      estimatedDelivery: 'Today, within 2 hours',
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const addPaymentMethod = (card: Omit<PaymentMethod, 'id'>) => {
    const newCard: PaymentMethod = {
      ...card,
      id: Math.random().toString(),
      cardNumber: `•••• •••• •••• ${card.cardNumber.slice(-4)}`,
    };
    setPaymentMethods((prev) => [...prev, newCard]);
  };

  const deletePaymentMethod = (id: string) => {
    setPaymentMethods((prev) => prev.filter((c) => c.id !== id));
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

  const login = (email: string) => {
    setUser({
      name: email.split('@')[0].replace(/[._]/g, ' ').toUpperCase(),
      email,
      phone: '',
      membership: 'Silver Member',
      loggedIn: true,
    });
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
      setAddresses([]);
      clearCart();
    }
  };

  const cancelOrder = (orderId: string, reason: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'cancelled',
              cancellationReason: reason,
              statusHistory: [
                ...o.statusHistory,
                { status: 'cancelled', timestamp: new Date().toLocaleString('en-IN') },
              ],
            }
          : o
      )
    );
  };

  const reorder = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    order.items.forEach((item) => addToCart(item.product, item.quantity));
  };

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
        cart,
        savedProducts,
        orders,
        paymentMethods,
        addresses,
        notifications,
        user,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleFavorite,
        placeOrder,
        addPaymentMethod,
        deletePaymentMethod,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        updateProfile,
        sendOtp,
        verifyOtp,
        login,
        logout,
        cancelOrder,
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
