import React from 'react';
import { View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useTheme } from '../../design-system/themes/ThemeContext';
import { CartStackParamList } from '../../navigation/types';
import { Typography, Card, Button } from '../../design-system/components';
import { LottieSuccess } from './components/LottieSuccess';
import { getStyles } from './OrderSuccessScreen.styles';

type Props = NativeStackScreenProps<CartStackParamList, 'OrderSuccess'>;

export default function OrderSuccessScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const { orderId, orderNumber, deliveryDay } = route.params;

  const parent = navigation.getParent();

  const handleTrackOrder = () => {
    navigation.popToTop();
    // initial: false keeps Profile underneath, so Back works.
    parent?.navigate('ProfileTab', { screen: 'OrderDetail', params: { orderId }, initial: false });
  };

  const handleContinueShopping = () => {
    navigation.popToTop();
    parent?.navigate('HomeTab');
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
        Thank you! We'll cut your mutton fresh and bring it to your door.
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
        {deliveryDay ? (
          <View style={styles.detailRow}>
            <Typography variant="bodySmall" color="textSecondary">
              Expected delivery
            </Typography>
            <Typography variant="bodySmall" style={{ fontWeight: 'bold' }}>
              {deliveryDay}
            </Typography>
          </View>
        ) : null}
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
