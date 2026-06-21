// ─────────────────────────────────────────────
// MeatMeets — Navigation Type Definitions
// Central param list for all stacks & tabs
// ─────────────────────────────────────────────

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  OTPVerification: { phone: string; isSignup?: boolean; name?: string; email?: string };
  ForgotPassword: undefined;
  ResetPassword: { token: string };
};

export type HomeStackParamList = {
  Home: undefined;
  ProductListing: { categoryId?: string; categoryName?: string };
  ProductDetail: { productId: string };
  SearchResults: { query: string };
};

export type CartStackParamList = {
  Cart: undefined;
  Checkout: undefined;
  OrderSuccess: { orderId: string; orderNumber: string; estimatedDelivery: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  AddressList: undefined;
  AddAddress: { fromCheckout?: boolean } | undefined;
  EditAddress: { addressId: string };
  OrderHistory: undefined;
  OrderDetail: { orderId: string };
  LiveOrderTracking: { orderId: string };
  Notifications: undefined;
  Settings: undefined;
};

export type MainTabsParamList = {
  HomeTab: undefined;
  CartTab: undefined;
  ProfileTab: undefined;
};
