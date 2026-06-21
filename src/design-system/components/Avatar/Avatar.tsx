import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { palette } from '../../tokens/colors';
import { borderRadius } from '../../tokens/shape';
import { fontFamily } from '../../tokens/typography';

export interface AvatarProps {
  source?: string;
  name?: string;
  size?: number;
  showEditOverlay?: boolean;
  onEditPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name = 'Gourmet Chef',
  size = 72,
  showEditOverlay = false,
  onEditPress,
  style,
}) => {
  const { theme } = useTheme();
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: theme.colors.primaryLight,
  };

  return (
    <View style={[styles.container, containerStyle, style]}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={[styles.image, { borderRadius: size / 2 }]}
        />
      ) : (
        <Typography
          variant="h3"
          color="primary"
          style={{ fontSize: size * 0.38, fontFamily: fontFamily.bold }}
        >
          {initials}
        </Typography>
      )}

      {showEditOverlay && (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onEditPress}
          style={[
            styles.editBadge,
            {
              backgroundColor: theme.colors.primary,
              width: size * 0.32,
              height: size * 0.32,
              borderRadius: (size * 0.32) / 2,
            },
          ]}
        >
          <Ionicons name="camera" size={size * 0.16} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    elevation: 2,
  },
});
