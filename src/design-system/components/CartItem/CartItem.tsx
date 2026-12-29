import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { QuantitySelector } from '../QuantitySelector';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

export interface CartPack {
  sku: string;
  product: { name: string; weight: string; price: number; imageUri?: string };
  quantity: number;
  problem?: string;
}

export interface CartItemProps {
  /** The pack sizes of one product. */
  packs: CartPack[];
  /** Such as "750g · ₹900". */
  summary: string;
  onQuantityChange: (sku: string, quantity: number) => void;
  onRemove: () => void;
}

/** One product in the cart, with a stepper for each pack size. */
export const CartItem: React.FC<CartItemProps> = ({
  packs,
  summary,
  onQuantityChange,
  onRemove,
}) => {
  const { theme } = useTheme();
  const { name, imageUri } = packs[0].product;

  return (
    <View style={[styles.container, { borderBottomColor: theme.colors.border }]}>
      <View style={styles.row}>
        <View style={[styles.image, { backgroundColor: theme.colors.surfaceAlt }]}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
          ) : (
            <Typography style={styles.emoji}>🥩</Typography>
          )}
        </View>
        <View style={styles.details}>
          <Typography variant="body" style={styles.bold}>
            {name}
          </Typography>
          <Typography variant="bodySmall" color="primary" style={styles.bold}>
            {summary}
          </Typography>
        </View>
        <TouchableOpacity
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${name}`}
          hitSlop={12}
        >
          <Ionicons name="trash-outline" size={18} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {packs.map(({ sku, product, quantity, problem }) => (
        <View key={sku} style={styles.row}>
          <Typography variant="bodySmall" color={problem ? 'error' : 'textSecondary'} style={styles.pack}>
            {product.weight} pack · {problem ?? `₹${Math.round(product.price)}`}
          </Typography>
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => onQuantityChange(sku, quantity + 1)}
            onDecrement={() => onQuantityChange(sku, quantity - 1)}
            size="small"
            style={styles.stepper}
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: borderWidth.thin,
    paddingVertical: spacing[4],
    gap: spacing[3],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  details: {
    flex: 1,
    marginHorizontal: spacing[3],
  },
  bold: {
    fontWeight: '700',
  },
  pack: {
    flex: 1,
  },
  stepper: {
    width: 96,
  },
});
