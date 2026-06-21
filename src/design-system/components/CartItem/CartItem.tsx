import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { QuantitySelector } from '../QuantitySelector';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';
import { PRODUCT_IMAGES } from '../../../context/ProductImageMapping';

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
    <View style={[styles.container, { borderBottomColor: theme.colors.border }]}>
      {/* Row: image | details | actions */}
      <View style={styles.row}>

        {/* Product Image — fixed size, no flex */}
        <View style={[styles.imageBadge, { backgroundColor: theme.colors.surfaceAlt }]}>
          {PRODUCT_IMAGES[product.id] ? (
            <Image source={PRODUCT_IMAGES[product.id]} style={styles.image} resizeMode="cover" />
          ) : (
            <Typography style={styles.emoji}>{product.icon}</Typography>
          )}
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: borderWidth.thin,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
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
  image: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.sm,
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
