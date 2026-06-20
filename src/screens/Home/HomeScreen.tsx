import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  Typography,
  Input,
  Badge,
  Card,
  Button,
} from '../../design-system/components';
import { getStyles } from './HomeScreen.styles';

const CATEGORIES = ['All', 'Beef', 'Poultry', 'Pork', 'Lamb'];

export default function HomeScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products, cart, savedProducts, addToCart, toggleFavorite } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Premium Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <View style={styles.headerLeft}>
          <Typography variant="displayMedium" color="primary" style={{ letterSpacing: -0.5 }}>
            MeatMeets
          </Typography>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={14} color={theme.colors.accent} />
            <Typography variant="bodySmall" color="textSecondary" style={{ marginLeft: 4 }}>
              Deliver to:{' '}
              <Typography variant="bodySmall" color="textPrimary" style={{ fontWeight: 'bold' }}>
                Gourmet Kitchen v
              </Typography>
            </Typography>
          </View>
        </View>
        <TouchableOpacity
          style={[
            styles.notificationBtn,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
          ]}
        >
          <Ionicons name="notifications-outline" size={22} color={theme.colors.textPrimary} />
          <View style={[styles.notificationBadge, { backgroundColor: theme.colors.primary }]} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search Input Component */}
        <Input
          placeholder="Search premium steaks, wagyu, poultry..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          containerStyle={styles.searchContainer}
          leftIcon={<Ionicons name="search-outline" size={20} color={theme.colors.textSecondary} />}
          rightIcon={
            searchQuery.length > 0 ? (
              <Ionicons name="close-circle" size={18} color={theme.colors.textSecondary} />
            ) : undefined
          }
          onRightIconPress={() => setSearchQuery('')}
        />

        {/* Premium Promo Card */}
        <Card
          elevation="sm"
          style={[styles.promoCard, { backgroundColor: theme.colors.primaryLight }]}
        >
          <View style={styles.promoTextContainer}>
            <Typography variant="overline" color="primary">
              WEEKEND BARBECUE
            </Typography>
            <Typography variant="h2" color="primaryDark" style={{ marginTop: 4 }}>
              Premium Tomahawk
            </Typography>
            <Typography variant="bodySmall" color="primaryDark" style={{ marginTop: 2, marginBottom: 12 }}>
              Get 20% OFF this Sunday
            </Typography>
            <Button
              title="Claim Offer"
              onPress={() => navigation.navigate('ProductDetails', { productId: '2' })}
              style={[styles.promoBtn, { backgroundColor: theme.colors.primary }]}
              textStyle={{ fontSize: 13 }}
            />
          </View>
          <Typography style={styles.promoEmoji}>🔥</Typography>
        </Card>

        {/* Category Selector */}
        <View style={styles.sectionHeader}>
          <Typography variant="h3">Categories</Typography>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.categoryBtn,
                  {
                    backgroundColor: isActive ? theme.colors.primary : theme.colors.surface,
                    borderColor: isActive ? theme.colors.primary : theme.colors.border,
                  },
                ]}
              >
                <Typography
                  variant="bodySmall"
                  style={{
                    color: isActive ? theme.colors.onPrimary : theme.colors.textSecondary,
                    fontWeight: isActive ? '600' : '400',
                  }}
                >
                  {cat}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Featured Products */}
        <View style={styles.sectionHeader}>
          <Typography variant="h3">Featured Selection</Typography>
          <Typography variant="bodySmall" color="primary" style={{ fontWeight: '600' }}>
            See All
          </Typography>
        </View>

        {filteredProducts.length === 0 ? (
          <View style={styles.emptyState}>
            <Typography style={{ fontSize: 40 }}>🥩</Typography>
            <Typography variant="body" color="textSecondary" style={{ marginTop: 12, textAlign: 'center' }}>
              No products found matching your search.
            </Typography>
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {filteredProducts.map((product) => {
              const isFavorited = savedProducts.includes(product.id);
              const cartItem = cart.find((item) => item.product.id === product.id);
              const isAdded = !!cartItem;

              return (
                <Card
                  key={product.id}
                  onPress={() => navigation.navigate('ProductDetails', { productId: product.id })}
                  style={styles.productCard}
                  elevation="xs"
                >
                  {/* Badges and Heart Icon */}
                  <View style={styles.cardHeader}>
                    <Badge label={product.badge} />
                    <TouchableOpacity
                      onPress={() => toggleFavorite(product.id)}
                      style={[styles.heartBtn, { backgroundColor: theme.colors.surfaceAlt }]}
                    >
                      <Ionicons
                        name={isFavorited ? 'heart' : 'heart-outline'}
                        size={16}
                        color={isFavorited ? theme.colors.primary : theme.colors.textSecondary}
                      />
                    </TouchableOpacity>
                  </View>

                  <Typography style={styles.productEmoji}>{product.icon}</Typography>

                  <View style={styles.productDetails}>
                    <Typography variant="body" style={{ fontWeight: 'bold' }} numberOfLines={1}>
                      {product.name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                      {product.weight}
                    </Typography>

                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={14} color={theme.colors.rating} />
                      <Typography variant="caption" color="textPrimary" style={{ fontWeight: '600' }}>
                        {' '}
                        {product.rating}
                      </Typography>
                    </View>

                    <View style={styles.priceRow}>
                      <Typography variant="price">${product.price.toFixed(2)}</Typography>
                      <TouchableOpacity
                        onPress={() => addToCart(product, 1)}
                        style={[
                          styles.addBtn,
                          {
                            backgroundColor: isAdded ? theme.colors.success : theme.colors.primary,
                          },
                        ]}
                      >
                        <Ionicons
                          name={isAdded ? 'checkmark' : 'add'}
                          size={18}
                          color={theme.colors.onPrimary}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
