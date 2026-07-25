import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { Badge } from '../Badge';
import { Card } from '../Card';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';
import { fontFamily } from '../../tokens/typography';
import { PRODUCT_IMAGES } from '../../../context/ProductImageMapping';

const { width } = Dimensions.get('window');

export interface MiniProduct {
  id: string;
  name: string;
  category: string;
  weight: string;
  price: number;
  badge: string;
  imageUri?: string;
}

export interface ProductCardProps {
  product: MiniProduct;
  isFavorited?: boolean;
  isAddedToCart?: boolean;
  onPress: () => void;
  onFavoritePress?: () => void;
  onAddPress: () => void;
  style?: any;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorited = false,
  isAddedToCart = false,
  onPress,
  onFavoritePress,
  onAddPress,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <Card onPress={onPress} style={[styles.card, style]} elevation="xs">
      <View style={styles.cardHeader}>
        <Badge label={product.badge} />
      </View>

      {product.imageUri ? (
        <Image source={{ uri: product.imageUri }} style={styles.productImage} resizeMode="cover" />
      ) : PRODUCT_IMAGES[product.id] ? (
        <Image source={PRODUCT_IMAGES[product.id]} style={styles.productImage} resizeMode="cover" />
      ) : (
        <View style={[styles.productImage, { backgroundColor: theme.colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', height: 100, borderRadius: 8 }]}>
          <Typography style={{ fontSize: 32 }}>🍖</Typography>
        </View>
      )}

      <View style={styles.productDetails}>
        <Typography variant="bodySmall" style={styles.productName} numberOfLines={1}>
          {product.name}
        </Typography>
        <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
          {product.weight}
        </Typography>

        <View style={styles.priceRow}>
          <Typography variant="price">₹{Math.round(product.price * 10)}</Typography>
          <TouchableOpacity
            onPress={onAddPress}
            style={[
              styles.addBtn,
              {
                backgroundColor: isAddedToCart ? theme.colors.success : theme.colors.primary,
              },
            ]}
          >
            <Ionicons
              name={isAddedToCart ? 'checkmark' : 'add'}
              size={16}
              color={theme.colors.onPrimary}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    width: (width - 48) / 2,
    borderRadius: borderRadius.md,
    borderWidth: borderWidth.thin,
    padding: spacing[3],
    marginBottom: spacing[4],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productEmoji: {
    fontSize: 54,
    textAlign: 'center',
    marginVertical: spacing[3],
  },
  productImage: {
    width: '100%',
    height: 100,
    borderRadius: borderRadius.sm,
    marginVertical: spacing[3],
  },
  productDetails: {
    marginTop: spacing[1],
  },
  productName: {
    fontFamily: fontFamily.bold,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontFamily: fontFamily.semiBold,
    marginLeft: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing[3],
  },
  addBtn: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
