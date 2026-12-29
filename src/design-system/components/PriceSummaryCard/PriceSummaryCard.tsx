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
  bill: {
    subtotal: number;
    deliveryFee: number;
    standardDeliveryFee: number;
    freeDeliveryAbove: number;
    discount: number;
    total: number;
    couponCode?: string;
    deliveryDay?: string;
  };
  itemCount: number;
}

export const PriceSummaryCard: React.FC<PriceSummaryCardProps> = ({ bill, itemCount }) => {
  const { theme } = useTheme();
  const { subtotal, deliveryFee, standardDeliveryFee, freeDeliveryAbove, discount, couponCode } = bill;
  const saved = discount + standardDeliveryFee - deliveryFee;

  return (
    <Card style={[styles.container, { borderColor: theme.colors.border }]} elevation="xs">
      <Typography variant="body" style={styles.title}>
        Bill Summary
      </Typography>

      {/* Subtotal */}
      <View style={styles.row}>
        <Typography variant="bodySmall" color="textSecondary">
          Item Total ({itemCount} {itemCount === 1 ? 'item' : 'items'})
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
        {deliveryFee > 0 ? (
          <Typography variant="bodySmall" color="textPrimary">
            ₹{Math.round(deliveryFee)}
          </Typography>
        ) : (
          <Typography variant="bodySmall" color="success">
            {standardDeliveryFee > 0 ? (
              <Typography variant="bodySmall" color="textDisabled" style={styles.struck}>
                ₹{Math.round(standardDeliveryFee)}
              </Typography>
            ) : null}{' '}
            FREE
          </Typography>
        )}
      </View>
      {deliveryFee > 0 ? (
        <Typography variant="caption" color="accent">
          Add ₹{Math.ceil(freeDeliveryAbove - subtotal)} more for free delivery
        </Typography>
      ) : null}

      {/* Coupon discount */}
      {discount > 0 && (
        <View style={styles.row}>
          <Typography variant="bodySmall" color="success" style={{ fontWeight: '600' }}>
            Coupon Discount {couponCode ? `(${couponCode})` : ''}
          </Typography>
          <Typography variant="bodySmall" color="success" style={{ fontWeight: '600' }}>
            -₹{Math.round(discount)}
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
          ₹{Math.round(bill.total)}
        </Typography>
      </View>
      {saved > 0 ? (
        <Typography variant="bodySmall" color="success">
          You save ₹{Math.round(saved)} on this order
        </Typography>
      ) : null}
      {bill.deliveryDay ? (
        <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: spacing[1.5] }}>
          Expected delivery: {bill.deliveryDay}
        </Typography>
      ) : null}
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
  struck: {
    textDecorationLine: 'line-through',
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
