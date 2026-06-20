import React, { useEffect, useRef } from 'react';
import { StyleSheet, Animated, Dimensions, Platform, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { palette } from '../../tokens/colors';
import { borderRadius, shadows } from '../../tokens/shape';

export interface ToastProps {
  message: string;
  visible: boolean;
  type?: 'success' | 'error' | 'info';
  onHide?: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  visible,
  type = 'success',
  onHide,
  duration = 2000,
}) => {
  const { theme } = useTheme();
  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      // Slide down
      Animated.spring(slideAnim, {
        toValue: 50,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();

      const timer = setTimeout(() => {
        handleDismiss();
      }, duration);

      return () => clearTimeout(timer);
    } else {
      slideAnim.setValue(-100);
    }
  }, [visible, slideAnim, duration]);

  const handleDismiss = () => {
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      onHide?.();
    });
  };

  if (!visible) return null;

  let bg = palette.success100;
  let textCol = palette.success500;
  let iconName: keyof typeof Ionicons.glyphMap = 'checkmark-circle';

  if (type === 'error') {
    bg = palette.error100;
    textCol = palette.error500;
    iconName = 'alert-circle';
  } else if (type === 'info') {
    bg = palette.info100;
    textCol = palette.info500;
    iconName = 'information-circle';
  }

  return (
    <Animated.View
      style={[
        styles.toastContainer,
        {
          backgroundColor: bg,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.content}>
        <Ionicons name={iconName} size={20} color={textCol} style={styles.icon} />
        <Typography variant="bodySmall" style={{ color: textCol, fontWeight: '600' }}>
          {message}
        </Typography>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    borderRadius: borderRadius.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    zIndex: 9999,
    ...shadows.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 8,
  },
});
