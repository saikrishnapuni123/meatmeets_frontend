import React, { useEffect } from 'react';
import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import { CartStackParamList } from '../../navigation/types';
import { Typography, Card, Button } from '../../design-system/components';
import { LottieSuccess } from './components/LottieSuccess';
import { getStyles } from './OrderSuccessScreen.styles';

type Props = NativeStackScreenProps<CartStackParamList, 'OrderSuccess'>;

export default function OrderSuccessScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { clearCart } = useApp();

  const { orderId, orderNumber, estimatedDelivery } = route.params;

  // On mount: Clear the cart store
  useEffect(() => {
    clearCart();
  }, []);

  const handleTrackOrder = () => {
    // Navigate to LiveOrderTracking inside the Profile stack
    navigation.getParent()?.navigate('ProfileTab', {
      screen: 'LiveOrderTracking',
      params: { orderId },
    });
  };

  const handleContinueShopping = () => {
    // Navigate to Home Tab stack
    navigation.getParent()?.navigate('HomeTab');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Animated Success Checkmark */}
      <LottieSuccess />

      {/* Heading */}
      <Typography variant="h1" align="center" style={styles.title}>
        Order Placed!
      </Typography>
      <Typography variant="body" color="textSecondary" style={styles.subtitle}>
        Thank you for your purchase. Your premium cuts are being prepared.
      </Typography>

      {/* Details Card */}
      <Card style={styles.detailsCard} elevation="xs">
        <View style={styles.detailRow}>
          <Typography variant="bodySmall" color="textSecondary">
            Order Number
          </Typography>
          <Typography variant="bodySmall" style={{ fontWeight: 'bold' }}>
            {orderNumber}
          </Typography>
        </View>

        <View style={styles.detailRow}>
          <Typography variant="bodySmall" color="textSecondary">
            Estimated Delivery
          </Typography>
          <Typography variant="bodySmall" color="primary" style={{ fontWeight: 'bold' }}>
            {estimatedDelivery}
          </Typography>
        </View>
      </Card>

      {/* Actions */}
      <View style={styles.buttonContainer}>
        <Button
          title="Track Order"
          onPress={handleTrackOrder}
          style={styles.primaryBtn}
        />
        <Button
          title="Continue Shopping"
          variant="outline"
          onPress={handleContinueShopping}
          style={styles.secondaryBtn}
        />
      </View>
    </View>
  );
}
