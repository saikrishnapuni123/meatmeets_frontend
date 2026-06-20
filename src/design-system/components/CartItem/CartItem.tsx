import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { Card } from '../Card';
import { QuantitySelector } from '../QuantitySelector';
import { useTheme } from '../../themes/ThemeContext';
import { palette } from '../../tokens/colors';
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
      <View style={styles.content}>
        {/* Product Emoji Avatar */}
        <View style={[styles.imageBadge, { backgroundColor: theme.colors.surfaceAlt }]}>
          <Typography style={styles.emoji}>{product.icon}</Typography>
        </View>

        {/* Product details */}
        <View style={styles.details}>
          <Typography variant="bodySmall" style={styles.name} numberOfLines={1}>
            {product.name}
          </Typography>
          <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
            Weight: {product.weight}
          </Typography>
          <Typography variant="price" color="primary" style={styles.price}>
            ₹{Math.round(product.price * 10 * quantity)}
          </Typography>
        </View>

        {/* Qty and Remove Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={() => onRemove(product.id)}
            style={styles.removeBtn}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={16} color={theme.colors.textDisabled} />
          </TouchableOpacity>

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
    padding: spacing[3],
    marginBottom: spacing[2],
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  imageBadge: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  details: {
    flex: 1,
    marginLeft: spacing[3],
    marginRight: spacing[2],
  },
  name: {
    fontFamily: 'Inter_700Bold',
  },
  price: {
    marginTop: spacing[1],
    fontSize: 14,
  },
  actions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 60,
  },
  removeBtn: {
    padding: spacing[1],
  },
  qty: {
    width: 90,
  },
});
