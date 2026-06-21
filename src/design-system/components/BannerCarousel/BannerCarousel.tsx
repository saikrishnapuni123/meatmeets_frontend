import React, { useState, useEffect, useRef } from 'react';
import { View, FlatList, Dimensions, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Typography } from '../Typography';
import { palette } from '../../tokens/colors';
import { borderRadius } from '../../tokens/shape';
import { useTheme } from '../../themes/ThemeContext';
import { fontFamily } from '../../tokens/typography';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_WIDTH = SCREEN_WIDTH - 32;

export interface AppBanner {
  id: string;
  title: string;
  subtitle: string;
  promo: string;
  emoji: string;
  color: string;
  glow: string;
  productId: string;
  imageUrl?: string;
}

export interface BannerCarouselProps {
  banners: AppBanner[];
  autoScrollInterval?: number;
  onBannerPress?: (banner: AppBanner) => void;
}

export const BannerCarousel: React.FC<BannerCarouselProps> = ({
  banners,
  autoScrollInterval = 3000,
  onBannerPress,
}) => {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<AppBanner>>(null);

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % banners.length;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [activeIndex, banners.length, autoScrollInterval]);

  const handleMomentumScrollEnd = (e: any) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / CAROUSEL_WIDTH);
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={banners}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        snapToInterval={CAROUSEL_WIDTH}
        decelerationRate="fast"
        snapToAlignment="center"
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onBannerPress?.(item)}
            style={[styles.bannerSlide, { backgroundColor: item.color }]}
          >
            <View style={[styles.bannerGlow, { backgroundColor: item.glow }]} />
            <View style={styles.bannerTextContainer}>
              <Typography variant="overline" color="primary" style={{ fontFamily: fontFamily.bold }}>
                {item.promo}
              </Typography>
              <Typography variant="h2" color="textPrimary" style={styles.bannerTitle}>
                {item.title}
              </Typography>
              <Typography variant="bodySmall" color="textSecondary">
                {item.subtitle}
              </Typography>
              <View style={[styles.bannerBtn, { backgroundColor: theme.colors.primary }]}>
                <Typography variant="buttonSm" color="white">
                  Claim Offer
                </Typography>
              </View>
            </View>

            {item.imageUrl ? (
              <Image source={{ uri: item.imageUrl }} style={styles.bannerImage} />
            ) : (
              <Typography style={styles.bannerEmoji}>{item.emoji}</Typography>
            )}
          </TouchableOpacity>
        )}
      />

      {/* Slide Indicators */}
      <View style={styles.indicatorContainer}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                width: index === activeIndex ? 16 : 6,
                backgroundColor: index === activeIndex ? theme.colors.primary : theme.colors.borderStrong,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginVertical: 12,
  },
  bannerSlide: {
    width: CAROUSEL_WIDTH,
    height: 140,
    borderRadius: borderRadius.lg,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    marginHorizontal: 16,
  },
  bannerGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    right: -40,
    bottom: -40,
    opacity: 0.25,
  },
  bannerTextContainer: {
    flex: 1,
    zIndex: 2,
  },
  bannerTitle: {
    marginTop: 4,
  },
  bannerBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
    marginTop: 12,
  },
  bannerEmoji: {
    fontSize: 64,
    zIndex: 2,
  },
  bannerImage: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.md,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 10,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
});
