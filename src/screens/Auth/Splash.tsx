// ─────────────────────────────────────────────
// MeatMeets — Splash Screen
// Route: AuthStack/Splash
// Handles: token check → route decision
// ─────────────────────────────────────────────
import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Easing,
  Image,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CommonActions, useNavigation } from '@react-navigation/native';

import { palette } from '../../design-system/tokens/colors';
import { fontFamily, fontSize, letterSpacing } from '../../design-system/tokens/typography';
import { AuthStackParamList } from '../../navigation/types';

// ─── Constants ────────────────────────────────
const ONBOARDING_SEEN_KEY = '@meatmeets/onboarding_seen';
const MIN_DISPLAY_MS = 2200; // minimum 2.2s on screen

type SplashNavProp = NativeStackNavigationProp<AuthStackParamList, 'Splash'>;

// ─── Logo SVG rendered as an inline component ─
// Using a stylized "MM" meat-drop icon built from Views & borderRadius
const LogoMark: React.FC = () => (
  <View style={logo.container}>
    {/* Outer glow ring */}
    <View style={logo.glowRing} />

    {/* Main circle */}
    <View style={logo.circle}>
      {/* Fork silhouette – left tine */}
      <View style={[logo.forkBase, logo.forkLeft]} />
      {/* Fork silhouette – right tine */}
      <View style={[logo.forkBase, logo.forkRight]} />
      {/* Meat drop shape */}
      <View style={logo.meatDrop}>
        <View style={logo.meatDropBulge} />
      </View>
    </View>
  </View>
);

export default function SplashScreen() {
  const navigation = useNavigation<SplashNavProp>();

  // ── Animation refs ─────────────────────────
  const logoScale = useRef(new Animated.Value(0.6)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(1)).current;

  // ── Route decision (API-free) ───────────────
  const decideRoute = async () => {
    try {
      const onboardingSeen = await AsyncStorage.getItem(ONBOARDING_SEEN_KEY);

      if (onboardingSeen === 'true') {
        // Token check happens here in real flow — skip for now
        navigate('Login');
      } else {
        navigate('Onboarding');
      }
    } catch {
      navigate('Onboarding');
    }
  };

  const navigate = (screen: keyof AuthStackParamList) => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: screen }],
      })
    );
  };

  // ── Kick off sequence ───────────────────────
  useEffect(() => {
    const startTime = Date.now();

    // 1. Logo entrance
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      // 2. App name fades in
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }).start(() => {
        // 3. Tagline fades in
        Animated.timing(taglineOpacity, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }).start();
      });
    });

    // 4. Continuous glow pulse on logo
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1.15,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 5. Route after minimum display time
    const timer = setTimeout(async () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      await new Promise(r => setTimeout(r, remaining));
      await decideRoute();
    }, MIN_DISPLAY_MS);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar backgroundColor={palette.brand500} barStyle="light-content" />

      {/* Background radial glow */}
      <View style={styles.bgGlow} />

      {/* Logo block */}
      <Animated.View
        style={[
          styles.logoWrapper,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        {/* Pulse ring behind logo */}
        <Animated.View
          style={[
            styles.pulseRing,
            { transform: [{ scale: glowPulse }] },
          ]}
        />

        {/* Logo mark */}
        <LogoMark />
      </Animated.View>

      {/* Brand name */}
      <Animated.Text style={[styles.brandName, { opacity: textOpacity }]}>
        MeatMeets
      </Animated.Text>

      {/* Tagline */}
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        Fresh from the Farm
      </Animated.Text>

      {/* Bottom decorative dots */}
      <Animated.View style={[styles.dotsRow, { opacity: taglineOpacity }]}>
        <View style={styles.dot} />
        <View style={[styles.dot, styles.dotMid]} />
        <View style={styles.dot} />
      </Animated.View>
    </View>
  );
}

// ─── Logo shape styles ─────────────────────────
const logo = StyleSheet.create({
  container: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  forkBase: {
    position: 'absolute',
    width: 6,
    height: 38,
    backgroundColor: palette.white,
    borderRadius: 3,
    bottom: 20,
    opacity: 0.9,
  },
  forkLeft: {
    left: 28,
    transform: [{ rotate: '-12deg' }],
  },
  forkRight: {
    right: 28,
    transform: [{ rotate: '12deg' }],
  },
  meatDrop: {
    width: 34,
    height: 42,
    borderRadius: 17,
    backgroundColor: palette.white,
    position: 'absolute',
    bottom: 14,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 6,
    overflow: 'hidden',
  },
  meatDropBulge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: palette.brand400,
  },
});

// ─── Screen styles ─────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.brand500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgGlow: {
    position: 'absolute',
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: palette.brand400,
    opacity: 0.35,
    top: '20%',
    alignSelf: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  pulseRing: {
    position: 'absolute',
    width: 152,
    height: 152,
    borderRadius: 76,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  brandName: {
    fontFamily: fontFamily.black,
    fontSize: fontSize['4xl'],          // 32
    color: palette.white,
    letterSpacing: letterSpacing.tight,
    marginBottom: 10,
  },
  tagline: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,            // 16
    color: 'rgba(255,255,255,0.72)',
    letterSpacing: letterSpacing.widest,
    textTransform: 'uppercase',
    marginBottom: 40,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotMid: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
});
