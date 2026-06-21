// ─────────────────────────────────────────────
// MeatMeets — Typography Tokens
// ─────────────────────────────────────────────

export const fontFamily = {
    // Load these via expo-font / @expo-google-fonts/inter
    thin: 'Inter_100Thin',
    extraLight: 'Inter_200ExtraLight',
    light: 'Inter_300Light',
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
    extraBold: 'Inter_800ExtraBold',
    black: 'Inter_900Black',
};

// Type scale — 4px base, modular
export const fontSize = {
    xs: 11,
    sm: 13,
    md: 15,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 40,
    display: 48,
};

export const lineHeight = {
    none: 1,
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
};

export const letterSpacing = {
    tighter: -0.8,
    tight: -0.4,
    normal: 0,
    wide: 0.4,
    wider: 0.8,
    widest: 1.6,
};

// Pre-built text style presets
export const textStyles = {
    displayLarge: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.display,
        lineHeight: fontSize.display * lineHeight.tight,
        letterSpacing: letterSpacing.tight,
    },
    displayMedium: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize['4xl'],
        lineHeight: fontSize['4xl'] * lineHeight.tight,
        letterSpacing: letterSpacing.tight,
    },
    h1: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize['3xl'],
        lineHeight: fontSize['3xl'] * lineHeight.snug,
        letterSpacing: letterSpacing.tight,
    },
    h2: {
        fontFamily: fontFamily.semiBold,
        fontSize: fontSize['2xl'],
        lineHeight: fontSize['2xl'] * lineHeight.snug,
        letterSpacing: letterSpacing.normal,
    },
    h3: {
        fontFamily: fontFamily.semiBold,
        fontSize: fontSize.xl,
        lineHeight: fontSize.xl * lineHeight.normal,
        letterSpacing: letterSpacing.normal,
    },
    h4: {
        fontFamily: fontFamily.semiBold,
        fontSize: fontSize.lg,
        lineHeight: fontSize.lg * lineHeight.normal,
        letterSpacing: letterSpacing.normal,
    },
    bodyLarge: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.base,
        lineHeight: fontSize.base * lineHeight.relaxed,
        letterSpacing: letterSpacing.normal,
    },
    body: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.md,
        lineHeight: fontSize.md * lineHeight.relaxed,
        letterSpacing: letterSpacing.normal,
    },
    bodySmall: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.sm,
        lineHeight: fontSize.sm * lineHeight.normal,
        letterSpacing: letterSpacing.normal,
    },
    label: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.sm,
        lineHeight: fontSize.sm * lineHeight.normal,
        letterSpacing: letterSpacing.wide,
    },
    caption: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.xs,
        lineHeight: fontSize.xs * lineHeight.normal,
        letterSpacing: letterSpacing.normal,
    },
    overline: {
        fontFamily: fontFamily.semiBold,
        fontSize: fontSize.xs,
        lineHeight: fontSize.xs * lineHeight.normal,
        letterSpacing: letterSpacing.widest,
        textTransform: 'uppercase' as const,
    },
    button: {
        fontFamily: fontFamily.semiBold,
        fontSize: fontSize.base,
        lineHeight: fontSize.base * lineHeight.tight,
        letterSpacing: letterSpacing.normal,
    },
    buttonSm: {
        fontFamily: fontFamily.semiBold,
        fontSize: fontSize.sm,
        lineHeight: fontSize.sm * lineHeight.tight,
        letterSpacing: letterSpacing.normal,
    },
    price: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.lg,
        lineHeight: fontSize.lg * lineHeight.tight,
        letterSpacing: letterSpacing.tight,
    },
};