import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Typography } from '../Typography';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card } from '../Card';
import { QuantitySelector } from '../QuantitySelector';
import { WeightSelector } from '../WeightSelector';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';
import { fontFamily } from '../../tokens/typography';

export interface MiniProduct {
  id: string;
  name: string;
  badge: string;
  imageUri?: string;
  weightVariants: { sku: string; label: string; price: number }[];
}

export interface ProductCardProps {
  product: MiniProduct;
  /** How many packs of a size are in the cart. */
  quantityOf: (sku: string) => number;
  onPress: () => void;
  onAdd: (sku: string) => void;
  onQuantityChange: (sku: string, quantity: number) => void;
}

/** A full-width product: pick a pack size, then add it or change how many. */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantityOf,
  onPress,
  onAdd,
  onQuantityChange,
}) => {
  const { theme } = useTheme();
  const [weight, setWeight] = useState(product.weightVariants[0]?.label);
  const variant =
    product.weightVariants.find((v) => v.label === weight) ?? product.weightVariants[0];
  if (!variant) return null;
  const quantity = quantityOf(variant.sku);

  return (
    <Card onPress={onPress} style={styles.card} elevation="xs">
      {product.imageUri ? (
        <Image source={{ uri: product.imageUri }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.noImage, { backgroundColor: theme.colors.surfaceAlt }]}>
          <Typography style={{ fontSize: 32 }}>🍖</Typography>
        </View>
      )}
      <Badge label={product.badge} />
      <Typography variant="body" style={styles.name}>
        {product.name}
      </Typography>
      <WeightSelector
        weights={product.weightVariants.map((v) => v.label)}
        selectedWeight={variant.label}
        onSelectWeight={setWeight}
      />
      <View style={styles.priceRow}>
        <Typography variant="price">₹{Math.round(variant.price * Math.max(quantity, 1))}</Typography>
        {quantity > 0 ? (
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => onQuantityChange(variant.sku, quantity + 1)}
            onDecrement={() => onQuantityChange(variant.sku, quantity - 1)}
            style={styles.action}
          />
        ) : (
          <Button title="Add" onPress={() => onAdd(variant.sku)} style={styles.action} />
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    marginBottom: spacing[4],
    gap: spacing[3],
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: borderRadius.sm,
  },
  noImage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontFamily: fontFamily.bold,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  action: {
    width: 130,
    height: 42,
  },
});
