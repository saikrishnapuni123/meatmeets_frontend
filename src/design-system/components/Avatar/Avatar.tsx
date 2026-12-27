import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { palette, avatarColors } from '../../tokens/colors';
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

  // Resolve deterministic colors based on user's name to match Oracle Redwood
  const colorIndex = Math.abs(
    name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  ) % avatarColors.length;
  const avatarColor = avatarColors[colorIndex];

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
    backgroundColor: avatarColor.bg,
    overflow: 'hidden' as const, // ensure shapes don't leak out of circle
  };

  // Layered Vector Geometry Background Shapes
  const shape1Style = {
    position: 'absolute' as const,
    width: size * 0.75,
    height: size * 0.75,
    borderRadius: (size * 0.75) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    top: -size * 0.15,
    left: -size * 0.15,
  };

  const shape2Style = {
    position: 'absolute' as const,
    width: size * 0.55,
    height: size * 0.55,
    borderRadius: (size * 0.55) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    bottom: -size * 0.15,
    right: -size * 0.15,
  };

  const shape3Style = {
    position: 'absolute' as const,
    width: size * 0.85,
    height: size * 0.85,
    borderRadius: (size * 0.85) / 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    top: size * 0.075,
    left: size * 0.075,
  };

  return (
    <View style={[styles.container, containerStyle, style]}>
      {/* Background Layered Vector Geometry */}
      <View style={shape1Style} />
      <View style={shape2Style} />
      <View style={shape3Style} />

      {source ? (
        <Image
          source={{ uri: source }}
          style={[styles.image, { borderRadius: size / 2 }]}
        />
      ) : (
        <Typography
          variant="h3"
          style={{ fontSize: size * 0.38, fontFamily: fontFamily.bold, color: avatarColor.text }}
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
