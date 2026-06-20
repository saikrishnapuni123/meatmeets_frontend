import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Badge,
  Card,
  Button,
} from '../../design-system/components';
import { getStyles } from './ProductDetailsScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

export default function ProductDetailsScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { products, cart, savedProducts, addToCart, updateCartQuantity, toggleFavorite } = useApp();
  const { productId } = route.params;

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Typography variant="h2" color="textPrimary">Product not found</Typography>
        <Button
          title="Go Back"
          onPress={() => navigation.goBack()}
          style={{ marginTop: 20 }}
        />
      </View>
    );
  }

  const isFavorited = savedProducts.includes(product.id);
  const cartItem = cart.find((item) => item.product.id === product.id);
  const cartQty = cartItem ? cartItem.quantity : 0;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Custom Header Bar */}
      <View style={styles.floatingHeader}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.headerIconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        >
          <Ionicons name="arrow-back" size={22} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => toggleFavorite(product.id)}
          style={[styles.headerIconBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        >
          <Ionicons
            name={isFavorited ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorited ? theme.colors.primary : theme.colors.textPrimary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cover Graphic Card */}
        <View style={[styles.heroCard, { backgroundColor: theme.colors.surfaceAlt, borderColor: theme.colors.border }]}>
          <Typography style={styles.heroEmoji}>{product.icon}</Typography>
        </View>

        {/* Info Box */}
        <View style={styles.detailsContainer}>
          <View style={styles.badgeRow}>
            <Badge label={product.badge} style={{ marginRight: 8 }} />
            <Badge label={product.category} variant="neutral" />
          </View>

          <Typography variant="displayLarge" color="textPrimary" style={{ marginTop: 8 }}>{product.name}</Typography>
          <Typography variant="body" color="textSecondary" style={{ marginTop: 4 }}>Weight: {product.weight}</Typography>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={18} color={theme.colors.rating} />
            <Typography variant="body" style={{ fontWeight: 'bold' }}> {product.rating}</Typography>
            <Typography variant="bodySmall" color="textSecondary"> (48 Verified Reviews)</Typography>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Description */}
          <Typography variant="h3" style={{ marginBottom: 8 }}>Product Description</Typography>
          <Typography variant="body" color="textSecondary" style={{ lineHeight: 22 }}>{product.description}</Typography>

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Delivery & Storage Info */}
          <Card style={styles.infoCard} elevation="xs">
            <View style={styles.infoItem}>
              <Ionicons name="snow-outline" size={20} color={theme.colors.primary} />
              <View style={styles.infoTextContainer}>
                <Typography variant="body" style={{ fontWeight: '600' }}>Chilled Delivery</Typography>
                <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: 2 }}>
                  Packed with dry ice to guarantee freshness.
                </Typography>
              </View>
            </View>
            <View style={[styles.infoItem, { marginTop: 16 }]}>
              <Ionicons name="calendar-outline" size={20} color={theme.colors.primary} />
              <View style={styles.infoTextContainer}>
                <Typography variant="body" style={{ fontWeight: '600' }}>Best Before</Typography>
                <Typography variant="bodySmall" color="textSecondary" style={{ marginTop: 2 }}>
                  Keep refrigerated and consume within 7 days.
                </Typography>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>

      {/* Floating Action Cart Footer */}
      <View style={[styles.footer, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
        <View style={styles.priceContainer}>
          <Typography variant="caption" color="textSecondary">Price</Typography>
          <Typography variant="displayMedium" style={{ fontWeight: 'bold' }}>${product.price.toFixed(2)}</Typography>
        </View>

        {cartQty > 0 ? (
          <View style={[styles.qtySelector, { borderColor: theme.colors.border }]}>
            <TouchableOpacity
              onPress={() => updateCartQuantity(product.id, cartQty - 1)}
              style={[styles.qtyBtn, { backgroundColor: theme.colors.backgroundAlt }]}
            >
              <Ionicons name="remove" size={18} color={theme.colors.textPrimary} />
            </TouchableOpacity>
            <Typography variant="body" style={styles.qtyText}>{cartQty}</Typography>
            <TouchableOpacity
              onPress={() => updateCartQuantity(product.id, cartQty + 1)}
              style={[styles.qtyBtn, { backgroundColor: theme.colors.backgroundAlt }]}
            >
              <Ionicons name="add" size={18} color={theme.colors.textPrimary} />
            </TouchableOpacity>
          </View>
        ) : (
          <Button
            title="Add to Cart"
            onPress={() => addToCart(product, 1)}
            style={styles.addToCartBtn}
            leftIcon={<Ionicons name="cart-outline" size={20} color="#FFFFFF" />}
          />
        )}
      </View>
    </View>
  );
}
