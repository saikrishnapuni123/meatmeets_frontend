// ─────────────────────────────────────────────
// MeatMeets — Splash Screen
// Route: AuthStack/Splash
// Handles: onboarding check → route decision
// ─────────────────────────────────────────────
import React, { useEffect, useRef } from 'react';
import {
  View,
  Animated,
  Easing,
  StatusBar,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CommonActions, useNavigation } from '@react-navigation/native';

import { palette } from '../../../design-system/tokens/colors';
import { fontFamily, fontSize, letterSpacing } from '../../../design-system/tokens/typography';
import { AuthStackParamList } from '../../../navigation/types';

// ─── Constants ────────────────────────────────
const ONBOARDING_SEEN_KEY = '@meatmeets/onboarding_seen';
const MIN_DISPLAY_MS = 2000;

type SplashNavProp = NativeStackNavigationProp<AuthStackParamList, 'Splash'>;

export default function SplashScreen() {
  const navigation = useNavigation<SplashNavProp>();

  // ── Animation refs ──────────────────────────
  const titleOpacity  = useRef(new Animated.Value(0)).current;
  const titleY        = useRef(new Animated.Value(18)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const taglineY      = useRef(new Animated.Value(12)).current;
  const spinnerOpacity = useRef(new Animated.Value(0)).current;

  // ── Route decision ──────────────────────────
  const decideRoute = async () => {
    try {
      const onboardingSeen = await AsyncStorage.getItem(ONBOARDING_SEEN_KEY);
      navigate(onboardingSeen === 'true' ? 'Login' : 'Onboarding');
    } catch {
      navigate('Onboarding');
    }
  };

  const navigate = (screen: keyof AuthStackParamList) => {
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: screen }] })
    );
  };

  // ── Animation sequence ──────────────────────
  useEffect(() => {
    // Title slides up and fades in
    Animated.parallel([
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(titleY, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Tagline fades in after title
      Animated.parallel([
        Animated.timing(taglineOpacity, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(taglineY, {
          toValue: 0,
          duration: 450,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Spinner appears last
        Animated.timing(spinnerOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    });

    // Navigate after minimum display time
    const timer = setTimeout(async () => {
      await decideRoute();
    }, MIN_DISPLAY_MS);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar backgroundColor={palette.brand700} barStyle="light-content" />

      {/* Centre content */}
      <View style={styles.content}>

        {/* Brand name */}
        <Animated.Text
          style={[
            styles.brandName,
            { opacity: titleOpacity, transform: [{ translateY: titleY }] },
          ]}
        >
          MeatMeets
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text
          style={[
            styles.tagline,
            { opacity: taglineOpacity, transform: [{ translateY: taglineY }] },
          ]}
        >
          Fresh from Farm to Table
        </Animated.Text>
      </View>

      {/* Loading spinner at bottom */}
      <Animated.View style={[styles.spinnerContainer, { opacity: spinnerOpacity }]}>
        <ActivityIndicator size="small" color="rgba(255,255,255,0.7)" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.brand600,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  brandName: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize['4xl'],     // 36px — large & confident
    color: palette.white,
    letterSpacing: letterSpacing.tight,
    marginBottom: 10,
  },
  tagline: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,       // 16px
    color: 'rgba(255,255,255,0.72)',
    letterSpacing: letterSpacing.normal,
  },
  spinnerContainer: {
    position: 'absolute',
    bottom: 60,
  },
});
