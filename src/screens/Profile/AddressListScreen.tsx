import React from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp, Address } from '../../context/AppContext';
import {
  Typography,
  Button,
  Card,
  Badge,
  EmptyState,
  Divider,
} from '../../design-system/components';
import { spacing, inset, screenPadding, gap } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

export default function AddressListScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { addresses, deleteAddress, setDefaultAddress } = useApp();

  const getAddressIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case 'home':
        return 'home-outline';
      case 'work':
        return 'business-outline';
      default:
        return 'location-outline';
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this delivery address?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteAddress(id) },
      ]
    );
  };

  const renderAddressCard = ({ item }: { item: Address }) => {
    return (
      <Card style={styles.card} elevation="sm">
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View style={styles.headerLeft}>
            <Ionicons
              name={getAddressIcon(item.label)}
              size={20}
              color={theme.colors.primary}
              style={styles.labelIcon}
            />
            <Typography variant="body" style={{ fontWeight: '700' }}>
              {item.label}
            </Typography>
          </View>
          {item.isDefault && (
            <Badge label="DEFAULT" variant="success" />
          )}
        </View>

        {/* Address Info */}
        <View style={styles.addressInfo}>
          <Typography variant="body" style={{ fontWeight: '600', marginBottom: 2 }}>
            {item.recipientName}
          </Typography>
          <Typography variant="bodySmall" color="textSecondary" style={{ marginBottom: 4 }}>
            {item.phone}
          </Typography>
          <Typography variant="bodySmall" color="textSecondary" style={{ lineHeight: 18 }}>
            {item.addressLine1}
            {item.addressLine2 ? `, ${item.addressLine2}` : ''}
          </Typography>
          <Typography variant="bodySmall" color="textSecondary">
            {item.city}, {item.state} - {item.pincode}
          </Typography>
        </View>

        <Divider style={{ marginVertical: inset.sm }} />

        {/* Actions Row */}
        <View style={styles.cardActions}>
          <View style={styles.actionsLeft}>
            {!item.isDefault && (
              <Button
                title="Set as Default"
                variant="outline"
                onPress={() => setDefaultAddress(item.id)}
                style={styles.actionBtnSmall}
                textStyle={styles.actionBtnTextSmall}
              />
            )}
            <Button
              title="Edit"
              variant="outline"
              onPress={() => navigation.navigate('EditAddress', { addressId: item.id })}
              style={[styles.actionBtnSmall, { marginLeft: gap.sm }]}
              textStyle={styles.actionBtnTextSmall}
            />
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => handleDelete(item.id)}
            style={styles.deleteBtn}
          >
            <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
          </TouchableOpacity>
        </View>
      </Card>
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
          Delivery Addresses
        </Typography>
        <View style={{ width: 24 }} />
      </View>

      {/* FlatList / Empty State */}
      {addresses.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            emoji="📍"
            title="No Addresses"
            subtitle="Add your first delivery address to get steaks delivered to your doorstep."
          />
        </View>
      ) : (
        <FlatList
          data={addresses}
          keyExtractor={(item) => item.id}
          renderItem={renderAddressCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Fixed bottom button */}
      <View style={[styles.bottomBar, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
        <Button
          title="+ Add New Address"
          onPress={() => navigation.navigate('AddAddress')}
        />
      </View>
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  listContent: {
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: inset.md,
    paddingBottom: 160,
  },
  card: {
    borderRadius: borderRadius.md,
    marginBottom: inset.md,
    padding: inset.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: inset.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelIcon: {
    marginRight: gap.sm,
  },
  addressInfo: {
    marginBottom: inset.xs,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtnSmall: {
    height: 32,
    paddingHorizontal: spacing[3],
    borderRadius: borderRadius.sm,
  },
  actionBtnTextSmall: {
    fontSize: 12,
  },
  deleteBtn: {
    padding: 4,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: inset.md,
    paddingBottom: 40,
    borderTopWidth: borderWidth.thin,
  },
});
