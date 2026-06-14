// ─────────────────────────────────────────────
// MeatMeets — Shape Tokens (radius + shadows)
// ─────────────────────────────────────────────
import { Platform } from 'react-native';

export const borderRadius = {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    full: 9999,
};

export const borderWidth = {
    none: 0,
    hairline: 0.5,
    thin: 1,
    base: 1.5,
    thick: 2,
    heavy: 3,
};

// Platform-aware shadows
export const shadows = {
    none: {},
    xs: Platform.select({
        ios: {
            shadowColor: '#1C1410',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.06,
            shadowRadius: 2,
        },
        android: { elevation: 1 },
    }),
    sm: Platform.select({
        ios: {
            shadowColor: '#1C1410',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
        },
        android: { elevation: 2 },
    }),
    md: Platform.select({
        ios: {
            shadowColor: '#1C1410',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.10,
            shadowRadius: 8,
        },
        android: { elevation: 4 },
    }),
    lg: Platform.select({
        ios: {
            shadowColor: '#1C1410',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.12,
            shadowRadius: 16,
        },
        android: { elevation: 8 },
    }),
    xl: Platform.select({
        ios: {
            shadowColor: '#1C1410',
            shadowOffset: { width: 0, height: 16 },
            shadowOpacity: 0.15,
            shadowRadius: 24,
        },
        android: { elevation: 16 },
    }),
};