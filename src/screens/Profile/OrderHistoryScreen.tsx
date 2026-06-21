import React, { useState, useMemo } from 'react';
import {
  View,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import {
  OrderCard,
  OrderDetailType,
  Typography,
  EmptyState,
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

type FilterType = 'All' | 'Active' | 'Delivered' | 'Cancelled';

export default function OrderHistoryScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { orders, reorder } = useApp();

  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const getMappedStatus = (status: string): OrderDetailType['status'] => {
    switch (status) {
      case 'pending':
        return 'pending';
      case 'confirmed':
      case 'processing':
      case 'packed':
        return 'processing';
      case 'out_for_delivery':
        return 'out_for_delivery';
      case 'delivered':
        return 'delivered';
      case 'cancelled':
        return 'cancelled';
      default:
        return 'pending';
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const status = order.status;
      if (activeFilter === 'Active') {
        return ['pending', 'confirmed', 'processing', 'packed', 'out_for_delivery'].includes(status);
      }
      if (activeFilter === 'Delivered') {
        return status === 'delivered';
      }
      if (activeFilter === 'Cancelled') {
        return status === 'cancelled';
      }
      return true;
    });
  }, [orders, activeFilter]);

  const activeCount = useMemo(() => {
    return orders.filter((order) =>
      ['pending', 'confirmed', 'processing', 'packed', 'out_for_delivery'].includes(order.status)
    ).length;
  }, [orders]);

  const deliveredCount = useMemo(() => {
    return orders.filter((order) => order.status === 'delivered').length;
  }, [orders]);

  const cancelledCount = useMemo(() => {
    return orders.filter((order) => order.status === 'cancelled').length;
  }, [orders]);

  const handleReorder = (orderId: string) => {
    reorder(orderId);
    Alert.alert('Success', 'Items from this order have been added to your cart.');
  };

  const renderFilterTab = (filter: FilterType, count: number) => {
    const isSelected = activeFilter === filter;
    const label = count > 0 ? `${filter} (${count})` : filter;

    return (
      <TouchableOpacity
        key={filter}
        activeOpacity={0.8}
        onPress={() => setActiveFilter(filter)}
        style={[
          styles.tabPill,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface,
            borderColor: theme.colors.primary,
          },
        ]}
      >
        <Typography
          variant="bodySmall"
          style={{
            color: isSelected ? '#FFFFFF' : theme.colors.textSecondary,
            fontWeight: '600',
          }}
        >
          {label}
        </Typography>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Typography variant="h2" style={styles.headerTitle}>
          My Orders
        </Typography>
        <View style={{ width: 24 }} />
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScrollContent}
        >
          {renderFilterTab('All', orders.length)}
          {renderFilterTab('Active', activeCount)}
          {renderFilterTab('Delivered', deliveredCount)}
          {renderFilterTab('Cancelled', cancelledCount)}
        </ScrollView>
      </View>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            emoji="📦"
            title={activeFilter === 'All' ? 'No orders yet' : `No ${activeFilter.toLowerCase()} orders`}
            subtitle="Looks like you haven't placed any orders in this category yet. Treat yourself to some premium steaks!"
          />
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const mappedOrder: OrderDetailType = {
              id: item.id,
              date: item.date,
              total: item.total,
              status: getMappedStatus(item.status),
              cancellationReason: item.cancellationReason,
              items: item.items.map((i) => ({
                product: {
                  id: i.product.id,
                  name: i.product.name,
                  icon: i.product.icon,
                },
                quantity: i.quantity,
              })),
            };

            return (
              <OrderCard
                order={mappedOrder}
                onTrack={(id) => navigation.navigate('LiveOrderTracking', { orderId: id })}
                onReorder={handleReorder}
                onViewDetail={(id) => navigation.navigate('OrderDetail', { orderId: id })}
              />
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: 56,
    paddingBottom: inset.base,
    borderBottomWidth: borderWidth.thin,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    marginRight: 24,
  },
  tabsWrapper: {
    marginVertical: inset.md,
  },
  tabsScrollContent: {
    paddingHorizontal: screenPadding.horizontal,
  },
  tabPill: {
    paddingHorizontal: inset.md,
    paddingVertical: inset.sm,
    borderRadius: borderRadius.full,
    borderWidth: borderWidth.thin,
    marginRight: gap.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  listContent: {
    paddingHorizontal: screenPadding.horizontal,
    paddingBottom: 120,
  },
});
