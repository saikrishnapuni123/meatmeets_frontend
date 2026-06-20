// ─────────────────────────────────────────────
// MeatMeets — Onboarding Screen
// Route: AuthStack/Onboarding
// Handles first-time user intro carousel
// ─────────────────────────────────────────────
import React, { useState, useRef } from 'react';
import {
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { ill, styles } from './Onboarding.styles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ONBOARDING_SEEN_KEY = '@meatmeets/onboarding_seen';

type OnboardingNavProp = NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;

interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  renderIllustration: () => React.JSX.Element;
}

export default function OnboardingScreen() {
  const navigation = useNavigation<OnboardingNavProp>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const flatListRef = useRef<FlatList<SlideData>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  // ── Complete Onboarding flow ──────────────────
  const finishOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_SEEN_KEY, 'true');
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        })
      );
    } catch (error) {
      navigation.navigate('Login');
    }
  };

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentSlide + 1,
        animated: true,
      });
    } else {
      finishOnboarding();
    }
  };

  const handleSkip = () => {
    finishOnboarding();
  };

  const handleMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setCurrentSlide(index);
  };

  // ── Carousel Slides Content & Custom Illustrations ──
  const slides: SlideData[] = [
    {
      id: '1',
      title: 'Freshest Mutton in Hyderabad',
      subtitle: 'Premium quality cuts sourced directly from certified pasture farms. Freshness guaranteed at your table.',
      renderIllustration: () => (
        <View style={ill.container}>
          <View style={[ill.glow, { backgroundColor: palette.brand200, opacity: 0.3 }]} />
          <View style={ill.circleOutline}>
            <View style={ill.pasture} />
            <Typography style={ill.emojiIcon}>🐑</Typography>
            <View style={ill.farmBadge}>
              <Typography variant="overline" color="white" style={ill.badgeText}>100% FARM</Typography>
            </View>
          </View>
          <View style={ill.forkKnifeContainer}>
            <Ionicons name="restaurant-outline" size={40} color={palette.brand500} />
          </View>
        </View>
      ),
    },
    {
      id: '2',
      title: 'Choose your exact portion',
      subtitle: 'Customize by weight or cuts. No pre-packaged restrictions, buy exactly what your recipe demands.',
      renderIllustration: () => (
        <View style={ill.container}>
          <View style={[ill.glow, { backgroundColor: palette.accent200, opacity: 0.3 }]} />
          <View style={ill.circleOutline}>
            <View style={ill.dialScale}>
              {[...Array(12)].map((_, i) => (
                <View
                  key={i}
                  style={[
                    ill.dialTick,
                    { transform: [{ rotate: `${i * 30}deg` }, { translateY: -42 }] },
                  ]}
                />
              ))}
            </View>
            <Typography style={ill.emojiIcon}>🥩</Typography>
            <View style={ill.weightBadge}>
              <Typography variant="label" color="white" style={ill.badgeText}>500g</Typography>
            </View>
          </View>
          <View style={ill.scaleBase}>
            <View style={ill.scaleDialIndicator} />
          </View>
        </View>
      ),
    },
    {
      id: '3',
      title: 'Delivered to your door',
      subtitle: 'Insulated, temperature-controlled delivery to keep the meat fresh and ready to cook.',
      renderIllustration: () => (
        <View style={ill.container}>
          <View style={[ill.glow, { backgroundColor: palette.success100, opacity: 0.4 }]} />
          <View style={ill.circleOutline}>
            <Typography style={ill.emojiIcon}>🚚</Typography>
            <View style={[ill.speedLine, { top: '35%', left: '10%', width: 20 }]} />
            <View style={[ill.speedLine, { top: '45%', left: '5%', width: 30 }]} />
            <View style={[ill.speedLine, { top: '55%', left: '12%', width: 15 }]} />
            <View style={ill.locationMarker}>
              <Ionicons name="pin" size={16} color={palette.brand500} />
            </View>
          </View>
          <View style={ill.homeArrival}>
            <Ionicons name="home" size={24} color={palette.neutral600} />
          </View>
        </View>
      ),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={palette.neutral50} />

      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Typography variant="h3" color="primary" style={styles.logoText}>
            MeatMeets
          </Typography>
        </View>
        {currentSlide < slides.length - 1 && (
          <TouchableOpacity onPress={handleSkip} activeOpacity={0.7} style={styles.skipButton}>
            <Typography variant="label" color="textSecondary">
              Skip
            </Typography>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item }) => (
          <View style={styles.slideWidth}>
            <View style={styles.illustrationWrapper}>
              {item.renderIllustration()}
            </View>
            <View style={styles.textWrapper}>
              <Typography variant="h1" align="center" style={styles.slideTitle}>
                {item.title}
              </Typography>
              <Typography variant="bodyLarge" align="center" color="textSecondary" style={styles.slideSubtitle}>
                {item.subtitle}
              </Typography>
            </View>
          </View>
        )}
      />

      <View style={styles.bottomPanel}>
        <View style={styles.indicatorContainer}>
          {slides.map((_, index) => {
            const width = scrollX.interpolate({
              inputRange: [
                (index - 1) * SCREEN_WIDTH,
                index * SCREEN_WIDTH,
                (index + 1) * SCREEN_WIDTH,
              ],
              outputRange: [8, 20, 8],
              extrapolate: 'clamp',
            });

            const opacity = scrollX.interpolate({
              inputRange: [
                (index - 1) * SCREEN_WIDTH,
                index * SCREEN_WIDTH,
                (index + 1) * SCREEN_WIDTH,
              ],
              outputRange: [0.4, 1, 0.4],
              extrapolate: 'clamp',
            });

            const backgroundColor = scrollX.interpolate({
              inputRange: [
                (index - 1) * SCREEN_WIDTH,
                index * SCREEN_WIDTH,
                (index + 1) * SCREEN_WIDTH,
              ],
              outputRange: [
                palette.neutral300,
                palette.brand500,
                palette.neutral300,
              ],
              extrapolate: 'clamp',
            });

            return (
              <Animated.View
                key={index}
                style={[
                  styles.dot,
                  { width, opacity, backgroundColor },
                ]}
              />
            );
          })}
        </View>

        <Button
          title={currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          style={styles.actionButton}
        />

        {currentSlide === slides.length - 1 ? (
          <TouchableOpacity
            style={styles.loginLink}
            onPress={finishOnboarding}
            activeOpacity={0.7}
          >
            <Typography variant="bodySmall" align="center" color="textSecondary">
              Already have an account?{' '}
              <Typography variant="bodySmall" color="primary" style={styles.loginBold}>
                Login
              </Typography>
            </Typography>
          </TouchableOpacity>
        ) : (
          <View style={styles.spacer} />
        )}
      </View>
    </SafeAreaView>
  );
}
