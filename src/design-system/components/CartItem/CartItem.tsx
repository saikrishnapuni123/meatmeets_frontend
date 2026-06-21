import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { Card } from '../Card';
import { QuantitySelector } from '../QuantitySelector';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

export interface CartProductType {
  id: string;
  name: string;
  category: string;
  weight: string;
  price: number;
  icon: string;
}

export interface CartItemType {
  product: CartProductType;
  quantity: number;
}

export interface CartItemProps {
  item: CartItemType;
  onQuantityChange: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onQuantityChange,
  onRemove,
}) => {
  const { theme } = useTheme();
  const { product, quantity } = item;

  return (
    <Card style={[styles.container, { borderColor: theme.colors.border }]} elevation="none">
      {/* Row: emoji | details | actions */}
      <View style={styles.row}>

        {/* Emoji avatar — fixed size, no flex */}
        <View style={[styles.imageBadge, { backgroundColor: theme.colors.surfaceAlt }]}>
          <Typography style={styles.emoji}>{product.icon}</Typography>
        </View>

        {/* Product name / weight / price — flex:1 so it takes remaining space */}
        <View style={styles.details}>
          <Typography variant="bodySmall" style={styles.name} numberOfLines={1}>
            {product.name}
          </Typography>
          <Typography variant="caption" color="textSecondary" style={styles.weight}>
            {product.weight}
          </Typography>
          <Typography variant="bodySmall" color="primary" style={styles.price}>
            ₹{Math.round(product.price * 10 * quantity)}
          </Typography>
        </View>

        {/* Actions column — fixed width, no flex, no shrink */}
        <View style={styles.actions}>
          {/* Trash button aligned to the right */}
          <TouchableOpacity
            onPress={() => onRemove(product.id)}
            style={styles.removeBtn}
            activeOpacity={0.7}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Ionicons name="trash-outline" size={16} color={theme.colors.textDisabled} />
          </TouchableOpacity>

          {/* Quantity selector */}
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => onQuantityChange(product.id, quantity + 1)}
            onDecrement={() => onQuantityChange(product.id, quantity - 1)}
            size="small"
            style={styles.qty}
          />
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing[2],
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
    // No padding here — padding is on the row so actions don't clip
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[3],
  },
  imageBadge: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  emoji: {
    fontSize: 28,
  },
  details: {
    flex: 1,
    minWidth: 0,           // allows text to truncate instead of pushing siblings
    marginLeft: spacing[3],
    marginRight: spacing[2],
  },
  name: {
    fontWeight: '700',
  },
  weight: {
    marginTop: 2,
  },
  price: {
    marginTop: 4,
    fontWeight: '700',
    fontSize: 14,
  },
  actions: {
    // Fixed width so it never shrinks or grows
    width: 92,
    flexShrink: 0,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    alignSelf: 'stretch',   // stretch to full row height
    paddingVertical: 2,
  },
  removeBtn: {
    alignSelf: 'flex-end',
  },
  qty: {
    // width is constrained by the actions container (92px)
    alignSelf: 'flex-end',
    width: 88,
  },
});
