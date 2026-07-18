import { Platform } from 'react-native';

// For Android emulator, localhost is 10.0.2.2. For iOS/web it is localhost.
// If testing on a physical device, update this to your computer's local IP address.
const DEV_URL = Platform.select({
  android: 'http://10.0.2.2:3000/api',
  ios: 'http://localhost:3000/api',
  default: 'http://localhost:3000/api',
});

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || DEV_URL;
