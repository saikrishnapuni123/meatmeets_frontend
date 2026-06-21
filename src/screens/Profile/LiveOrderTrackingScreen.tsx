import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  TrackingMap,
  OrderStatusStepper,
  Typography,
  Badge,
  Divider,
  Button,
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth, shadows } from '../../design-system/tokens/shape';

type LiveOrderTrackingRouteProp = RouteProp<ProfileStackParamList, 'LiveOrderTracking'>;

const { height } = Dimensions.get('window');

export default function LiveOrderTrackingScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const route = useRoute<LiveOrderTrackingRouteProp>();
  const { orders } = useApp();

  const { orderId } = route.params;
  const order = orders.find((o) => o.id === orderId);

  const spinValue = useRef(new Animated.Value(0)).current;

  // Spin animation loop
  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, [spinValue]);

  // Polling simulator
  useEffect(() => {
    const interval = setInterval(() => {
      // Stub polling action
      console.log('Polling live order tracking for ID:', orderId);
    }, 30000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (!order) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="alert-circle-outline" size={48} color={theme.colors.error} />
        <Typography variant="body" style={{ marginVertical: inset.md, fontWeight: 'bold' }}>
          Order Not Found
        </Typography>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'success';
      case 'cancelled':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'info';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Map Segment */}
      <View style={styles.mapContainer}>
        <TrackingMap
          deliveryLatitude={17.385044}
          deliveryLongitude={78.486671}
        />

        {/* Back Button Floating on top of Map */}
        <View style={styles.headerOverlay}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.goBack()}
            style={[styles.floatingBackButton, { backgroundColor: theme.colors.surface }]}
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Status Card */}
      <View
        style={[
          styles.bottomCard,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
          },
        ]}
      >
        {/* Title & Badge */}
        <View style={styles.cardHeader}>
          <View>
            <Typography variant="h2" style={{ fontWeight: '800' }}>
              Order #{order.orderNumber}
            </Typography>
            <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
              Tracking delivery partner location
            </Typography>
          </View>
          <Badge label={order.status.toUpperCase()} variant={getStatusColor(order.status)} />
        </View>

        {/* Horizontal Stepper */}
        <View style={styles.stepperWrapper}>
          <OrderStatusStepper
            currentStatus={order.status}
            statusHistory={order.statusHistory}
            orientation="horizontal"
          />
        </View>

        <Divider style={{ marginVertical: inset.md }} />

        {/* Details: Est. Delivery */}
        <View style={styles.detailSection}>
          <Ionicons name="time" size={20} color={theme.colors.primary} />
          <View style={styles.detailText}>
            <Typography variant="caption" color="textSecondary">
              Estimated Delivery
            </Typography>
            <Typography variant="body" style={{ fontWeight: 'bold', marginTop: 2 }}>
              {order.estimatedDelivery}
            </Typography>
          </View>
        </View>

        <Divider style={{ marginVertical: inset.md }} />

        {/* Details: Delivery Address */}
        <View style={styles.detailSection}>
          <Ionicons name="location" size={20} color={theme.colors.primary} />
          <View style={styles.detailText}>
            <Typography variant="caption" color="textSecondary">
              Delivering to
            </Typography>
            <Typography variant="bodySmall" style={{ fontWeight: '600', marginTop: 2 }}>
              {order.address.addressLine1}, {order.address.city}
            </Typography>
          </View>
        </View>

        <Divider style={{ marginVertical: inset.md }} />

        {/* Polling/Sync Indicator */}
        <View style={styles.syncRow}>
          <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <Ionicons name="sync-outline" size={14} color={theme.colors.textSecondary} />
          </Animated.View>
          <Typography variant="caption" color="textSecondary" style={{ marginLeft: 6, fontSize: 10 }}>
            Updating every 30s...
          </Typography>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  mapContainer: {
    flex: 1.2,
    position: 'relative',
  },
  headerOverlay: {
    position: 'absolute',
    top: 56,
    left: screenPadding.horizontal,
    right: screenPadding.horizontal,
    zIndex: 10,
  },
  floatingBackButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  bottomCard: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: borderWidth.thin,
    paddingTop: inset.lg,
    paddingHorizontal: screenPadding.horizontal,
    ...shadows.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: inset.md,
  },
  stepperWrapper: {
    marginVertical: inset.sm,
    paddingBottom: inset.sm,
  },
  detailSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    marginLeft: gap.base,
  },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: inset.sm,
  },
});
