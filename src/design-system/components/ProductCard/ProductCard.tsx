import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { Badge } from '../Badge';
import { Card } from '../Card';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

const { width } = Dimensions.get('window');

export interface MiniProduct {
  id: string;
  name: string;
  category: string;
  weight: string;
  price: number;
  rating: number;
  badge: string;
  icon: string;
}

export interface ProductCardProps {
  product: MiniProduct;
  isFavorited?: boolean;
  isAddedToCart?: boolean;
  onPress: () => void;
  onFavoritePress: () => void;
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
        <TouchableOpacity
          onPress={onFavoritePress}
          style={[styles.heartBtn, { backgroundColor: theme.colors.surfaceAlt }]}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isFavorited ? 'heart' : 'heart-outline'}
            size={15}
            color={isFavorited ? theme.colors.primary : theme.colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      <Typography style={styles.productEmoji}>{product.icon}</Typography>

      <View style={styles.productDetails}>
        <Typography variant="bodySmall" style={styles.productName} numberOfLines={1}>
          {product.name}
        </Typography>
        <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
          {product.weight}
        </Typography>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={theme.colors.rating} />
          <Typography variant="caption" color="textPrimary" style={styles.ratingText}>
            {product.rating}
          </Typography>
        </View>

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
  heartBtn: {
    width: 26,
    height: 26,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productEmoji: {
    fontSize: 54,
    textAlign: 'center',
    marginVertical: spacing[3],
  },
  productDetails: {
    marginTop: spacing[1],
  },
  productName: {
    fontFamily: 'Inter_700Bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontFamily: 'Inter_600SemiBold',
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
