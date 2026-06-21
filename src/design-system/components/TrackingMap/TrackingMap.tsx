import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { palette } from '../../tokens/colors';
import { borderRadius, borderWidth, shadows } from '../../tokens/shape';
import { fontFamily } from '../../tokens/typography';

export interface TrackingMapProps {
  deliveryLatitude: number;
  deliveryLongitude: number;
  riderLatitude?: number;
  riderLongitude?: number;
}

export const TrackingMap: React.FC<TrackingMapProps> = ({
  deliveryLatitude,
  deliveryLongitude,
  riderLatitude,
  riderLongitude,
}) => {
  const { theme } = useTheme();

  // Animating the rider marker on a mock path
  const riderProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Loop mock movement
    Animated.loop(
      Animated.sequence([
        Animated.timing(riderProgress, {
          toValue: 1,
          duration: 10000,
          useNativeDriver: false,
        }),
        Animated.delay(1000),
        Animated.timing(riderProgress, {
          toValue: 0,
          duration: 0,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [riderProgress]);

  // Interpolate rider coordinates in the visual map frame
  const riderY = riderProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [180, 52], // moves from bottom road to customer home
  });

  const riderX = riderProgress.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [80, 190, 220],
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.backgroundAlt }]}>
      {/* Mock Map Background Grids & Roads */}
      <View style={[styles.mapGrid, { borderColor: theme.colors.border }]} />

      {/* Mock Roads */}
      <View style={[styles.roadHorizontal, { top: 200, backgroundColor: theme.colors.surfaceAlt }]} />
      <View style={[styles.roadVertical, { left: 80, backgroundColor: theme.colors.surfaceAlt }]} />
      <View style={[styles.roadVertical, { left: 190, backgroundColor: theme.colors.surfaceAlt }]} />

      {/* Customer Home Pin */}
      <View style={[styles.markerContainer, { top: 40, left: 220 }]}>
        <View style={[styles.pinBadge, { backgroundColor: theme.colors.primary }]}>
          <Ionicons name="home" size={14} color="#FFFFFF" />
        </View>
        <Typography variant="caption" style={styles.pinLabel}>
          You
        </Typography>
      </View>

      {/* Butcher Store Pin */}
      <View style={[styles.markerContainer, { top: 180, left: 40 }]}>
        <View style={[styles.pinBadge, { backgroundColor: palette.accent500 }]}>
          <Ionicons name="restaurant" size={14} color="#FFFFFF" />
        </View>
        <Typography variant="caption" style={styles.pinLabel}>
          Butcher
        </Typography>
      </View>

      {/* Rider Marker Icon */}
      <Animated.View style={[styles.markerContainer, { top: riderY, left: riderX }]}>
        <View style={[styles.riderBadge, { backgroundColor: palette.success500 }]}>
          <Ionicons name="bicycle" size={16} color="#FFFFFF" />
        </View>
        <Typography variant="caption" style={[styles.pinLabel, { color: palette.success500, fontWeight: 'bold' }]}>
          Rider
        </Typography>
      </Animated.View>

      {/* Simulation Info Overlay */}
      <View style={[styles.simulationOverlay, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <Ionicons name="navigate-circle" size={18} color={theme.colors.primary} />
        <Typography variant="caption" color="textPrimary" style={{ marginLeft: 6, fontWeight: '600' }}>
          Simulated live rider delivery route tracking active
        </Typography>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 250,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: borderRadius.md,
    borderWidth: borderWidth.thin,
    borderColor: palette.neutral200,
  },
  mapGrid: {
    ...StyleSheet.absoluteFill,
    borderWidth: 1,
    borderStyle: 'dashed',
    opacity: 0.15,
  },
  roadHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 24,
    opacity: 0.8,
  },
  roadVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 24,
    opacity: 0.8,
  },
  markerContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
  },
  pinBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    ...shadows.sm,
  },
  riderBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    ...shadows.md,
  },
  pinLabel: {
    fontSize: 9,
    marginTop: 2,
    fontFamily: fontFamily.bold,
    textShadowColor: 'rgba(255, 255, 255, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  simulationOverlay: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    borderRadius: borderRadius.sm,
    borderWidth: borderWidth.thin,
    paddingVertical: 6,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.sm,
  },
});
