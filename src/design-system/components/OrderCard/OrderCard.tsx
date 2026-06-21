import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Typography } from '../Typography';
import { Button } from '../Button';
import { Card } from '../Card';
import { Badge } from '../Badge';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';
import { palette } from '../../tokens/colors';
import { fontFamily } from '../../tokens/typography';
import { PRODUCT_IMAGES } from '../../../context/ProductImageMapping';

export interface OrderItem {
  product: {
    id: string;
    name: string;
    icon: string;
  };
  quantity: number;
}

export interface OrderDetailType {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  cancellationReason?: string;
}

export interface OrderCardProps {
  order: OrderDetailType;
  onTrack?: (orderId: string) => void;
  onReorder?: (orderId: string) => void;
  onViewDetail?: (orderId: string) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onTrack,
  onReorder,
  onViewDetail,
}) => {
  const { theme } = useTheme();
  const isActive = ['pending', 'processing', 'out_for_delivery'].includes(order.status);
  const isDelivered = order.status === 'delivered';
  const isCancelled = order.status === 'cancelled';

  let statusLabel = 'Pending';
  let statusVariant: 'neutral' | 'success' | 'warning' | 'error' = 'warning';

  if (order.status === 'processing') {
    statusLabel = 'Processing';
    statusVariant = 'neutral';
  } else if (order.status === 'out_for_delivery') {
    statusLabel = 'Out for Delivery';
    statusVariant = 'neutral';
  } else if (isDelivered) {
    statusLabel = 'Delivered';
    statusVariant = 'success';
  } else if (isCancelled) {
    statusLabel = 'Cancelled';
    statusVariant = 'error';
  }

  const itemsCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Card
      style={[styles.container, { borderColor: theme.colors.border }]}
      elevation="xs"
      onPress={() => onViewDetail?.(order.id)}
    >
      <View style={styles.header}>
        <View>
          <Typography variant="bodySmall" style={styles.orderId}>
            Order ID: {order.id}
          </Typography>
          <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
            Placed on {order.date}
          </Typography>
        </View>
        <Badge label={statusLabel} variant={statusVariant === 'neutral' ? 'neutral' : statusVariant} />
      </View>

      <View style={styles.body}>
        <View style={styles.itemsSummary}>
          {PRODUCT_IMAGES[order.items[0]?.product.id] ? (
            <Image
              source={PRODUCT_IMAGES[order.items[0]?.product.id]}
              style={styles.summaryImage}
            />
          ) : (
            <Typography style={styles.summaryEmoji}>
              {order.items[0]?.product.icon || '🥩'}
            </Typography>
          )}
          <View style={{ marginLeft: 12 }}>
            <Typography variant="bodySmall" style={{ fontWeight: 'bold' }}>
              {order.items[0]?.product.name || 'Premium Cut'}
              {order.items.length > 1 ? ` + ${order.items.length - 1} other items` : ''}
            </Typography>
            <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
              Total Quantity: {itemsCount} items
            </Typography>
          </View>
        </View>
        <Typography variant="price">₹{Math.round(order.total)}</Typography>
      </View>

      {isCancelled && order.cancellationReason && (
        <View style={[styles.cancelReasonBox, { backgroundColor: theme.colors.errorLight }]}>
          <Typography variant="caption" color="error" style={{ fontWeight: '600' }}>
            Reason: {order.cancellationReason}
          </Typography>
        </View>
      )}

      <View style={styles.actions}>
        {isActive && onTrack && (
          <Button
            title="Track Order"
            onPress={() => onTrack(order.id)}
            style={styles.actionBtn}
            textStyle={{ fontSize: 13 }}
          />
        )}
        {isDelivered && onReorder && (
          <Button
            title="Reorder"
            variant="outline"
            onPress={() => onReorder(order.id)}
            style={styles.actionBtn}
            textStyle={{ fontSize: 13 }}
          />
        )}
        {!isActive && !isDelivered && !isCancelled && (
          <View style={{ height: 10 }} />
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing[3],
    marginBottom: spacing[3],
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: borderWidth.thin,
    borderBottomColor: palette.neutral200,
    paddingBottom: spacing[2],
  },
  orderId: {
    fontFamily: fontFamily.bold,
  },
  body: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: spacing[3],
  },
  itemsSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  summaryEmoji: {
    fontSize: 28,
  },
  summaryImage: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.sm,
  },
  cancelReasonBox: {
    padding: spacing[2],
    borderRadius: borderRadius.sm,
    marginBottom: spacing[3],
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionBtn: {
    height: 38,
    paddingHorizontal: spacing[4],
  },
});
