import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { palette } from '../../tokens/colors';
import { borderRadius, borderWidth } from '../../tokens/shape';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface StatusHistoryEntry {
  status: OrderStatus;
  timestamp: string;
}

export interface OrderStatusStepperProps {
  currentStatus: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  orientation?: 'horizontal' | 'vertical';
  style?: StyleProp<ViewStyle>;
}

const STEPS: { status: OrderStatus; label: string; desc: string }[] = [
  { status: 'pending', label: 'Order Placed', desc: 'Waiting for merchant acceptance' },
  { status: 'confirmed', label: 'Accepted', desc: 'Butcher has accepted the order' },
  { status: 'processing', label: 'Processing', desc: 'Preparing fresh cuts for packaging' },
  { status: 'packed', label: 'Packed', desc: 'Insulated packaging with dry ice' },
  { status: 'out_for_delivery', label: 'Out for Delivery', desc: 'Rider is on the way' },
  { status: 'delivered', label: 'Delivered', desc: 'Arrived at your doorstep' },
];

export const OrderStatusStepper: React.FC<OrderStatusStepperProps> = ({
  currentStatus,
  statusHistory,
  orientation = 'vertical',
  style,
}) => {
  const { theme } = useTheme();

  // Find index of current status in steps
  const currentIdx = STEPS.findIndex((s) => s.status === currentStatus);
  const isCancelled = currentStatus === 'cancelled';

  const getStepTime = (status: OrderStatus) => {
    const entry = statusHistory.find((h) => h.status === status);
    return entry ? entry.timestamp : '';
  };

  const isVertical = orientation === 'vertical';

  return (
    <View style={[isVertical ? styles.verticalContainer : styles.horizontalContainer, style]}>
      {STEPS.map((step, index) => {
        const isCompleted = !isCancelled && index < currentIdx;
        const isCurrent = !isCancelled && index === currentIdx;
        const isUpcoming = index > currentIdx;

        let nodeBg = theme.colors.surface;
        let nodeBorder = theme.colors.borderStrong;
        let iconElement = null;

        if (isCompleted) {
          nodeBg = theme.colors.success;
          nodeBorder = theme.colors.success;
          iconElement = <Ionicons name="checkmark" size={14} color="#FFFFFF" />;
        } else if (isCurrent) {
          nodeBg = theme.colors.primaryLight;
          nodeBorder = theme.colors.primary;
          iconElement = <View style={[styles.pulseCore, { backgroundColor: theme.colors.primary }]} />;
        }

        // Handle Cancellation stepper display
        const cancelHistory = statusHistory.find((h) => h.status === 'cancelled');
        const isCancelledStep = isCancelled && index === currentIdx - 1; // display cancel right after last successful step

        return (
          <View key={step.status} style={isVertical ? styles.verticalRow : styles.horizontalCol}>
            {/* Step node & line */}
            <View style={isVertical ? styles.verticalIndicator : styles.horizontalIndicator}>
              {/* Node */}
              <View
                style={[
                  styles.node,
                  {
                    backgroundColor: nodeBg,
                    borderColor: nodeBorder,
                  },
                ]}
              >
                {iconElement}
              </View>

              {/* Connecting Line to next step */}
              {index < STEPS.length - 1 && (
                <View
                  style={[
                    isVertical ? styles.verticalLine : styles.horizontalLine,
                    {
                      backgroundColor: isCompleted ? theme.colors.success : theme.colors.border,
                    },
                  ]}
                />
              )}
            </View>

            {/* Step Details */}
            <View style={isVertical ? styles.verticalDetails : styles.horizontalDetails}>
              <Typography
                variant="bodySmall"
                style={{
                  fontWeight: isCurrent ? 'bold' : 'normal',
                  color: isUpcoming ? theme.colors.textDisabled : theme.colors.textPrimary,
                }}
              >
                {step.label}
              </Typography>
              {isVertical && (
                <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                  {step.desc}
                </Typography>
              )}
              {getStepTime(step.status) ? (
                <Typography variant="caption" color="primary" style={{ marginTop: 2, fontSize: 10 }}>
                  {getStepTime(step.status)}
                </Typography>
              ) : null}
            </View>

            {/* Append cancellation step if applicable */}
            {isCancelled && index === 0 && (
              <View style={styles.verticalRow}>
                <View style={styles.verticalIndicator}>
                  <View style={[styles.node, { backgroundColor: theme.colors.error, borderColor: theme.colors.error }]}>
                    <Ionicons name="close" size={14} color="#FFFFFF" />
                  </View>
                </View>
                <View style={styles.verticalDetails}>
                  <Typography variant="bodySmall" style={{ fontWeight: 'bold', color: theme.colors.error }}>
                    Order Cancelled
                  </Typography>
                  <Typography variant="caption" color="error" style={{ marginTop: 2 }}>
                    {cancelHistory ? cancelHistory.timestamp : ''}
                  </Typography>
                </View>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  verticalContainer: {
    flexDirection: 'column',
  },
  horizontalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  verticalRow: {
    flexDirection: 'row',
    minHeight: 65,
  },
  horizontalCol: {
    alignItems: 'center',
    flex: 1,
  },
  verticalIndicator: {
    alignItems: 'center',
    marginRight: 16,
  },
  horizontalIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  node: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: borderWidth.base,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  pulseCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  verticalLine: {
    width: 2,
    flex: 1,
    marginVertical: -2,
    zIndex: 1,
  },
  horizontalLine: {
    height: 2,
    flex: 1,
    marginHorizontal: -2,
    zIndex: 1,
  },
  verticalDetails: {
    flex: 1,
    paddingBottom: 20,
  },
  horizontalDetails: {
    marginTop: 8,
    alignItems: 'center',
  },
});
