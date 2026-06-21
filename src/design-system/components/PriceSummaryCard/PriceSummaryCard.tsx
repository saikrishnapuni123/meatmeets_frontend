import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from '../Typography';
import { Divider } from '../Divider';
import { Card } from '../Card';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';
import { fontFamily } from '../../tokens/typography';

export interface PriceSummaryCardProps {
  subtotal: number;
  deliveryFee: number;
  couponDiscount?: number;
  totalAmount: number;
  couponCode?: string;
}

export const PriceSummaryCard: React.FC<PriceSummaryCardProps> = ({
  subtotal,
  deliveryFee,
  couponDiscount = 0,
  totalAmount,
  couponCode,
}) => {
  const { theme } = useTheme();

  return (
    <Card style={[styles.container, { borderColor: theme.colors.border }]} elevation="xs">
      <Typography variant="body" style={styles.title}>
        Bill Summary
      </Typography>

      {/* Subtotal */}
      <View style={styles.row}>
        <Typography variant="bodySmall" color="textSecondary">
          Subtotal
        </Typography>
        <Typography variant="bodySmall" color="textPrimary">
          ₹{Math.round(subtotal)}
        </Typography>
      </View>

      {/* Delivery Fee */}
      <View style={styles.row}>
        <Typography variant="bodySmall" color="textSecondary">
          Delivery Fee
        </Typography>
        <Typography variant="bodySmall" color="textPrimary">
          {deliveryFee > 0 ? `₹${Math.round(deliveryFee)}` : 'FREE'}
        </Typography>
      </View>

      {/* Coupon discount */}
      {couponDiscount > 0 && (
        <View style={styles.row}>
          <Typography variant="bodySmall" color="success" style={{ fontWeight: '600' }}>
            Promo Discount {couponCode ? `(${couponCode})` : ''}
          </Typography>
          <Typography variant="bodySmall" color="success" style={{ fontWeight: '600' }}>
            -₹{Math.round(couponDiscount)}
          </Typography>
        </View>
      )}

      <Divider style={{ marginVertical: spacing[3] }} />

      {/* Total Amount */}
      <View style={styles.row}>
        <Typography variant="body" style={{ fontWeight: 'bold' }}>
          To Pay
        </Typography>
        <Typography variant="price" color="primary" style={{ fontSize: 18 }}>
          ₹{Math.round(totalAmount)}
        </Typography>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing[4],
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
    width: '100%',
  },
  title: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[3],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: spacing[1.5],
  },
});
