import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Button, Card, Input, Typography } from '../../design-system/components';
import { gap, inset, screenPadding } from '../../design-system/tokens/spacing';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { DeliveryArea } from '../../hooks/useDeliveryArea';

interface Props {
  area: DeliveryArea;
  onPincode: (pincode: string) => void;
  onUseLocation: () => void;
}

const heading = (area: DeliveryArea) => {
  switch (area.status) {
    case 'locating':
      return ['Finding your location…', 'We check that we deliver to you before showing the shop.'];
    case 'checking':
      return [`Checking ${area.pincode}…`, 'This can take up to a minute the first time.'];
    case 'unknown':
      return ['Where should we deliver?', area.message];
    case 'not_served':
      return [
        `Currently not delivering to ${area.pincode}`,
        "We're not in your area yet. If you want delivery somewhere else, enter that pincode.",
      ];
    case 'served':
      return ['Change delivery pincode', `We deliver to ${area.pincode}.`];
  }
};

/** Tells the customer whether we deliver to them, and lets them try another pincode. */
export function DeliveryAreaPicker({ area, onPincode, onUseLocation }: Props) {
  const { theme } = useTheme();
  const [pincode, setPincode] = useState('');
  const [title, message] = heading(area);
  const busy = area.status === 'locating' || area.status === 'checking';

  return (
    <Card style={styles.card}>
      {busy ? <ActivityIndicator color={theme.colors.primary} /> : null}
      <Typography variant="h3" align="center">
        {title}
      </Typography>
      <Typography variant="body" color="textSecondary" align="center">
        {message}
      </Typography>
      <Input
        placeholder="6-digit pincode"
        value={pincode}
        onChangeText={(text) => setPincode(text.replace(/\D/g, ''))}
        keyboardType="number-pad"
        maxLength={6}
      />
      <Button
        title="Check Pincode"
        onPress={() => onPincode(pincode)}
        disabled={pincode.length !== 6}
      />
      {busy ? null : <Button title="Use My Location" variant="outline" onPress={onUseLocation} />}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: screenPadding.horizontal,
    marginTop: inset.xl,
    padding: inset.lg,
    gap: gap.base,
  },
});
