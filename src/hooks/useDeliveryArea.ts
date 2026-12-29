import { useCallback, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { apiClient } from '../services/apiClient';

const PINCODE_KEY = '@meatmeets/delivery_pincode';

export type DeliveryArea =
  | { status: 'locating' }
  | { status: 'checking'; pincode: string }
  | { status: 'unknown'; message: string }
  | { status: 'served' | 'not_served'; pincode: string; name: string };

async function currentPincode() {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) throw new Error('Location is turned off for MeatMeets. Choose your area or pincode instead.');
  const position =
    (await Location.getLastKnownPositionAsync({ maxAge: 10 * 60 * 1000 })) ??
    (await Location.getCurrentPositionAsync());
  const [place] = await Location.reverseGeocodeAsync(position.coords);
  if (!place?.postalCode) throw new Error("We couldn't find your pincode. Please choose your area.");
  return place.postalCode.replace(/\s/g, '');
}

/** Whether we deliver to the customer: to the pincode they typed, or else to where they are now. */
export function useDeliveryArea() {
  const [area, setArea] = useState<DeliveryArea>({ status: 'locating' });
  // Only the newest check counts, so a slow location can't replace a typed pincode.
  const newest = useRef(0);

  const run = useCallback(async (getPincode: () => Promise<string>) => {
    const id = ++newest.current;
    const show = (next: DeliveryArea) => id === newest.current && setArea(next);
    show({ status: 'locating' });
    let pincode: string;
    try {
      pincode = await getPincode();
    } catch (e: any) {
      show({
        status: 'unknown',
        message: e.message?.includes('incode')
          ? e.message
          : "We couldn't find your location. Please choose your area or pincode.",
      });
      return;
    }
    show({ status: 'checking', pincode });
    try {
      const { data } = await apiClient.get(`/delivery/${pincode}`);
      show({ status: data.serviceable ? 'served' : 'not_served', pincode, name: data.area });
    } catch {
      show({ status: 'unknown', message: "We couldn't check your pincode. Please try again." });
    }
  }, []);

  const checkPincode = (pincode: string) =>
    run(async () => {
      await AsyncStorage.setItem(PINCODE_KEY, pincode);
      return pincode;
    });

  const checkLocation = () =>
    run(async () => {
      await AsyncStorage.removeItem(PINCODE_KEY);
      return currentPincode();
    });

  useEffect(() => {
    run(async () => (await AsyncStorage.getItem(PINCODE_KEY)) ?? currentPincode());
  }, [run]);

  return { area, checkPincode, checkLocation };
}
