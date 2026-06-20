import React, { createContext, useContext, useState } from 'react';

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
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
}

export interface PaymentMethod {
  id: string;
  cardholder: string;
  cardNumber: string;
  expiry: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  zip: string;
}

export interface User {
  name: string;
  email: string;
  membership: string;
  loggedIn: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'A5 Wagyu Ribeye Steak',
    category: 'Beef',
    weight: '350g',
    price: 89.99,
    rating: 4.9,
    badge: 'Prime A5',
    icon: '🥩',
    description: 'Authentic A5 Grade Japanese Wagyu, imported from Kagoshima prefecture. Highly marbled, incredibly tender, melt-in-your-mouth ribeye steak. Best enjoyed cooked medium-rare on a hot cast iron skillet.',
  },
  {
    id: '2',
    name: 'Dry-Aged Tomahawk',
    category: 'Beef',
    weight: '1.2kg',
    price: 124.99,
    rating: 5.0,
    badge: 'Dry-Aged',
    icon: '🍖',
    description: 'USDA Prime Tomahawk steak, dry-aged for 45 days in our custom aging chamber to concentrate flavors and enhance tenderness. A dramatic center-cut ribeye with a long exposed bone. Ideal for reverse searing.',
  },
  {
    id: '3',
    name: 'Organic Chicken Breast',
    category: 'Poultry',
    weight: '500g',
    price: 14.50,
    rating: 4.7,
    badge: 'Fresh 100%',
    icon: '🍗',
    description: 'Free-range, organic chicken breasts. Raised without hormones or antibiotics on certified family farms. Exceptionally lean, protein-packed, juicy, and perfect for grilling or roasting.',
  },
  {
    id: '4',
    name: 'Heritage Pork Chops',
    category: 'Pork',
    weight: '450g',
    price: 22.99,
    rating: 4.8,
    badge: 'Best Seller',
    icon: '🥓',
    description: 'Berkshire heritage breed pork chops, thick-cut and double-boned. Renowned for its rich marbling, depth of flavor, and outstanding tenderness that far surpasses conventional pork.',
  },
  {
    id: '5',
    name: 'Premium Rack of Lamb',
    category: 'Lamb',
    weight: '800g',
    price: 48.00,
    rating: 4.9,
    badge: 'Imported',
    icon: '🥩',
    description: 'Grass-fed Australian rack of lamb, fully cap-off and French-trimmed. Sweet, delicate flavor and incredibly tender texture. Ready to be roasted whole or cut into individual chops.',
  },
];

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  savedProducts: string[]; // List of favorited product IDs
  orders: Order[];
  paymentMethods: PaymentMethod[];
  addresses: Address[];
  user: User;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  placeOrder: (total: number) => void;
  addPaymentMethod: (card: Omit<PaymentMethod, 'id'>) => void;
  deletePaymentMethod: (id: string) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;
  updateProfile: (name: string, email: string) => void;
  login: (email: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedProducts, setSavedProducts] = useState<string[]>(['1', '4']); // Pre-favorited items
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'MM-5831',
      date: '2026-06-10',
      items: [{ product: PRODUCTS[3], quantity: 2 }],
      total: 45.98,
    },
  ]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: '1', cardholder: 'Gourmet Chef', cardNumber: '•••• •••• •••• 4321', expiry: '12/29' },
  ]);
  const [addresses, setAddresses] = useState<Address[]>([
    { id: '1', label: 'Home', street: '123 Carnivore Lane', city: 'Meat City', zip: '90210' },
  ]);
  const [user, setUser] = useState<User>({
    name: 'Gourmet Chef',
    email: 'chef@meatmeets.com',
    membership: 'Gold Member',
    loggedIn: true,
  });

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

  const placeOrder = (total: number) => {
    if (cart.length === 0) return;
    const newOrder: Order = {
      id: `MM-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      total,
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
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

  const addAddress = (address: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...address,
      id: Math.random().toString(),
    };
    setAddresses((prev) => [...prev, newAddress]);
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const updateProfile = (name: string, email: string) => {
    setUser((prev) => ({ ...prev, name, email }));
  };

  const login = (email: string) => {
    setUser({
      name: email.split('@')[0].toUpperCase(),
      email,
      membership: 'Silver Member',
      loggedIn: true,
    });
  };

  const logout = () => {
    setUser((prev) => ({ ...prev, loggedIn: false }));
    clearCart();
  };

  return (
    <AppContext.Provider
      value={{
        products: PRODUCTS,
        cart,
        savedProducts,
        orders,
        paymentMethods,
        addresses,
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
        deleteAddress,
        updateProfile,
        login,
        logout,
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
