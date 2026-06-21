// ─────────────────────────────────────────────
// MeatMeets — ConfirmDialog Component
// A design-system modal alert replacing native Alert.alert
// ─────────────────────────────────────────────
import React from 'react';
import {
  Modal,
  View,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useTheme } from '../../themes/ThemeContext';
import { Typography } from '../Typography';
import { Button } from '../Button';
import { borderRadius, borderWidth, shadows } from '../../tokens/shape';
import { inset, gap } from '../../tokens/spacing';
import { fontFamily } from '../../tokens/typography';

export interface ConfirmDialogAction {
  label: string;
  onPress: () => void;
  /** 'default' = neutral/outline, 'danger' = red destructive, 'primary' = brand primary */
  variant?: 'default' | 'danger' | 'primary';
}

export interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message?: string;
  /** Optional icon name from Ionicons for the header icon */
  iconName?: string;
  /** Controls whether icon is shown in 'danger' or 'info' style */
  iconVariant?: 'danger' | 'info' | 'success' | 'warning';
  /** Primary action (right button) */
  confirmAction?: ConfirmDialogAction;
  /** Cancel / secondary action (left button) */
  cancelAction?: ConfirmDialogAction;
  /** Called when backdrop is pressed — if omitted, backdrop tap is a no-op */
  onDismiss?: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  visible,
  title,
  message,
  iconName,
  iconVariant = 'info',
  confirmAction,
  cancelAction,
  onDismiss,
}) => {
  const { theme } = useTheme();

  const iconBgColor = {
    danger: theme.colors.errorLight,
    info: theme.colors.primaryLight,
    success: theme.colors.successLight,
    warning: 'rgba(251, 140, 0, 0.12)',
  }[iconVariant];

  const iconColor = {
    danger: theme.colors.error,
    info: theme.colors.primary,
    success: theme.colors.success,
    warning: '#FB8C00',
  }[iconVariant];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onDismiss}
    >
      {/* Backdrop */}
      <Pressable
        style={[styles.backdrop, { backgroundColor: 'rgba(0,0,0,0.45)' }]}
        onPress={onDismiss}
      >
        {/* Card — stop press from bubbling */}
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              ...shadows.lg,
            },
          ]}
        >
          {/* Icon bubble */}
          {iconName && (
            <View style={[styles.iconBubble, { backgroundColor: iconBgColor }]}>
              {/* We import Ionicons lazily to keep the dep optional */}
              <IoniconsBridge name={iconName} size={28} color={iconColor} />
            </View>
          )}

          {/* Title */}
          <Typography
            variant="h4"
            color="textPrimary"
            style={styles.title}
          >
            {title}
          </Typography>

          {/* Message */}
          {message ? (
            <Typography
              variant="body"
              color="textSecondary"
              style={styles.message}
            >
              {message}
            </Typography>
          ) : null}

          {/* Actions */}
          {(cancelAction || confirmAction) && (
            <View style={styles.actions}>
              {cancelAction && (
                <Button
                  title={cancelAction.label}
                  onPress={cancelAction.onPress}
                  variant="outline"
                  style={styles.actionBtn}
                />
              )}
              {confirmAction && (
                <Button
                  title={confirmAction.label}
                  onPress={confirmAction.onPress}
                  variant={
                    confirmAction.variant === 'danger'
                      ? 'danger'
                      : confirmAction.variant === 'primary'
                      ? 'primary'
                      : 'outline'
                  }
                  style={[
                    styles.actionBtn,
                    cancelAction ? { marginLeft: gap.base } : {},
                  ]}
                />
              )}
            </View>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

// ─── Local thin wrapper so ConfirmDialog doesn't hard-depend on a specific
//     icon set at import time while still resolving at runtime ────────────────
const IoniconsBridge: React.FC<{ name: string; size: number; color: string }> = ({
  name,
  size,
  color,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { Ionicons } = require('@expo/vector-icons');
  return <Ionicons name={name} size={size} color={color} />;
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  card: {
    width: '100%',
    borderRadius: borderRadius.xl,
    borderWidth: borderWidth.thin,
    padding: inset.xl,
    alignItems: 'center',
  },
  iconBubble: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: inset.base,
  },
  title: {
    textAlign: 'center',
    marginBottom: inset.sm,
  },
  message: {
    textAlign: 'center',
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    marginTop: inset.xl,
    width: '100%',
  },
  actionBtn: {
    flex: 1,
    height: 48,
  },
});
