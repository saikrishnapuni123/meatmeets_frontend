import React, { useState, useRef } from 'react';
import {
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StatusBar,
  Animated,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Text,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { palette } from '../../../design-system/tokens/colors';
import { Typography, Button } from '../../../design-system/components';
import { AuthStackParamList } from '../../../navigation/types';
import { styles } from './Onboarding.styles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ONBOARDING_SEEN_KEY = '@meatmeets/onboarding_seen';

type OnboardingNavProp = NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;

interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  image: any;
}

export default function OnboardingScreen() {
  const navigation = useNavigation<OnboardingNavProp>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const flatListRef = useRef<FlatList<SlideData>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();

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
      image: require('../../../../assets/onboarding/onboarding_farm.png'),
    },
    {
      id: '2',
      title: 'Choose your exact portion',
      subtitle: 'Customize by weight or cuts. No pre-packaged restrictions, buy exactly what your recipe demands.',
      image: require('../../../../assets/onboarding/onboarding_scale.png'),
    },
    {
      id: '3',
      title: 'Delivered to your door',
      subtitle: 'Insulated, temperature-controlled delivery to keep the meat fresh and ready to cook.',
      image: require('../../../../assets/onboarding/onboarding_delivery.png'),
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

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
              <Image
                source={item.image}
                style={styles.illustrationImage}
                resizeMode="cover"
              />
              <LinearGradient
                colors={['transparent', 'rgba(249, 250, 251, 0.4)', palette.neutral50]}
                style={styles.gradientOverlay}
              />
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

      {/* Absolute Header (floating inside image) */}
      <View style={[styles.header, { top: Math.max(insets.top, 16) }]}>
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

      {/* Absolute Bottom Panel */}
      <View style={[styles.bottomPanel, { paddingBottom: Math.max(insets.bottom, 24) }]}>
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
              <Text style={[styles.loginBold, { color: palette.brand500 }]}>
                Login
              </Text>
            </Typography>
          </TouchableOpacity>
        ) : (
          <View style={styles.spacer} />
        )}
      </View>
    </View>
  );
}
