import React, { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input, Typography } from '../../design-system/components';
import { gap, inset, screenPadding } from '../../design-system/tokens/spacing';
import { borderWidth } from '../../design-system/tokens/shape';
import { useTheme } from '../../design-system/themes/ThemeContext';
import { useApp } from '../../context/AppContext';
import { apiClient } from '../../services/apiClient';

interface Area {
  pincode: string;
  name: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onPincode: (pincode: string) => void;
  onUseLocation: () => void;
}

/** Full screen for choosing where to deliver: search, current location, saved addresses, or an area. */
export function LocationPicker({ visible, onClose, onPincode, onUseLocation }: Props) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { addresses } = useApp();
  const [query, setQuery] = useState('');
  const [areas, setAreas] = useState<Area[]>([]);
  const [failed, setFailed] = useState(false);

  const loadAreas = () => {
    setFailed(false);
    apiClient.get('/delivery').then(
      (res) => setAreas(res.data),
      () => setFailed(true)
    );
  };

  useEffect(() => {
    if (!visible) return;
    setQuery('');
    loadAreas();
  }, [visible]);

  const search = query.trim().toLowerCase();
  const matches = (text: string) => text.toLowerCase().includes(search);
  const shownAddresses = addresses.filter((a) =>
    matches(`${a.label} ${a.addressLine1} ${a.addressLine2 ?? ''} ${a.city} ${a.pincode}`)
  );
  const shownAreas = areas.filter((a) => matches(`${a.name} ${a.pincode}`));
  const isPincode = /^\d{6}$/.test(search);

  const row = (
    key: string,
    icon: keyof typeof Ionicons.glyphMap,
    title: string,
    subtitle: string,
    onPress: () => void,
    color: 'textPrimary' | 'accent' = 'textPrimary'
  ) => (
    <TouchableOpacity
      key={key}
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.row, { borderBottomColor: theme.colors.border }]}
    >
      <Ionicons name={icon} size={22} color={theme.colors[color]} />
      <View style={styles.rowText}>
        <Typography variant="label" color={color}>
          {title}
        </Typography>
        <Typography variant="bodySmall" color="textSecondary">
          {subtitle}
        </Typography>
      </View>
      <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
    </TouchableOpacity>
  );

  const section = (title: string) => (
    <Typography variant="overline" color="textSecondary" style={styles.section}>
      {title}
    </Typography>
  );

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.colors.background, paddingTop: insets.top + inset.md },
        ]}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={onClose}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Ionicons name="chevron-down" size={26} color={theme.colors.textPrimary} />
          </TouchableOpacity>
          <Typography variant="h3">Select a location</Typography>
        </View>
        <Input
          placeholder="Search for area or pincode"
          value={query}
          onChangeText={setQuery}
          leftIcon={<Ionicons name="search" size={20} color={theme.colors.primary} />}
        />

        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: insets.bottom + inset.xl }}
        >
          {row(
            'current',
            'locate',
            'Use current location',
            'Find my pincode from my phone',
            onUseLocation,
            'accent'
          )}

          {shownAddresses.length ? section('SAVED ADDRESSES') : null}
          {shownAddresses.map((a) =>
            row(
              a.id,
              a.label === 'Work' ? 'briefcase-outline' : 'home-outline',
              a.label,
              `${a.addressLine1}, ${a.city} ${a.pincode}`,
              () => onPincode(a.pincode)
            )
          )}

          {shownAreas.length ? section('AREAS WE DELIVER TO') : null}
          {shownAreas.map((a) =>
            row(a.pincode, 'location-outline', a.name, `Hyderabad ${a.pincode}`, () =>
              onPincode(a.pincode)
            )
          )}

          {failed ? (
            <View style={styles.message}>
              <Typography variant="body" color="textSecondary" align="center">
                We couldn't load our delivery areas.
              </Typography>
              <Button title="Try Again" variant="outline" onPress={loadAreas} />
            </View>
          ) : search && !shownAreas.length && areas.length ? (
            <View style={styles.message}>
              <Typography variant="label" align="center">
                {isPincode ? `Currently not delivering to ${search}` : `No area called “${query.trim()}”`}
              </Typography>
              <Typography variant="bodySmall" color="textSecondary" align="center">
                {isPincode
                  ? 'Clear the search to see where we deliver.'
                  : 'We may not deliver there yet. Try the 6-digit pincode.'}
              </Typography>
            </View>
          ) : null}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: screenPadding.horizontal,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: gap.base,
    marginBottom: inset.base,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: gap.base,
    paddingVertical: inset.base,
    borderBottomWidth: borderWidth.thin,
  },
  rowText: {
    flex: 1,
  },
  section: {
    marginTop: inset.xl,
  },
  message: {
    paddingVertical: inset.xl,
    gap: gap.md,
  },
});
