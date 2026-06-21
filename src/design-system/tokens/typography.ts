// ─────────────────────────────────────────────
// MeatMeets — Typography Tokens (Unified Source Sans 3)
// ─────────────────────────────────────────────

export const fontFamily = {
    // Headings: Source Sans 3 (weights 600 and 700)
    headingSemiBold: 'SourceSans3_600SemiBold',
    headingBold: 'SourceSans3_700Bold',

    // Body/UI: Source Sans 3 (weights 400, 500, 600)
    bodyRegular: 'SourceSans3_400Regular',
    bodyMedium: 'SourceSans3_500Medium',
    bodySemiBold: 'SourceSans3_600SemiBold',

    // Backwards Compatibility & Direct references
    regular: 'SourceSans3_400Regular',
    medium: 'SourceSans3_500Medium',
    semiBold: 'SourceSans3_600SemiBold', // Maps to Source Sans 3 SemiBold
    bold: 'SourceSans3_700Bold',
    black: 'SourceSans3_700Bold',
};

// Calmer, smaller type scale
export const fontSize = {
    xs: 11,
    sm: 13,
    md: 14,      // body text around 14px
    base: 16,    // bodyLarge, buttons around 16px
    lg: 18,      // h4, price
    xl: 20,      // h3
    '2xl': 24,   // h2
    '3xl': 28,   // h1 max
    '4xl': 36,   // displayMedium
    display: 40, // displayLarge max
};

export const lineHeight = {
    none: 1,
    tight: 1.2,
    snug: 1.35,
    normal: 1.5,
    relaxed: 1.6,
};

export const letterSpacing = {
    tight: -0.4,
    normal: 0,
    wide: 0.4,
    widest: 1.2,
};

// Pre-built text style presets using Source Sans 3 globally
export const textStyles = {
    displayLarge: {
        fontFamily: fontFamily.headingBold,
        fontSize: fontSize.display,
        lineHeight: fontSize.display * lineHeight.tight,
        letterSpacing: letterSpacing.tight,
    },
    displayMedium: {
        fontFamily: fontFamily.headingBold,
        fontSize: fontSize['4xl'],
        lineHeight: fontSize['4xl'] * lineHeight.tight,
        letterSpacing: letterSpacing.tight,
    },
    h1: {
        fontFamily: fontFamily.headingBold,
        fontSize: fontSize['3xl'],
        lineHeight: fontSize['3xl'] * lineHeight.snug,
        letterSpacing: letterSpacing.tight,
    },
    h2: {
        fontFamily: fontFamily.headingSemiBold,
        fontSize: fontSize['2xl'],
        lineHeight: fontSize['2xl'] * lineHeight.snug,
        letterSpacing: letterSpacing.tight,
    },
    h3: {
        fontFamily: fontFamily.headingSemiBold,
        fontSize: fontSize.xl,
        lineHeight: fontSize.xl * lineHeight.normal,
        letterSpacing: letterSpacing.tight,
    },
    h4: {
        fontFamily: fontFamily.headingSemiBold,
        fontSize: fontSize.lg,
        lineHeight: fontSize.lg * lineHeight.normal,
        letterSpacing: letterSpacing.tight,
    },
    bodyLarge: {
        fontFamily: fontFamily.bodyRegular,
        fontSize: fontSize.base,
        lineHeight: fontSize.base * lineHeight.relaxed,
        letterSpacing: letterSpacing.normal,
    },
    body: {
        fontFamily: fontFamily.bodyRegular,
        fontSize: fontSize.md,
        lineHeight: fontSize.md * lineHeight.relaxed,
        letterSpacing: letterSpacing.normal,
    },
    bodySmall: {
        fontFamily: fontFamily.bodyRegular,
        fontSize: fontSize.sm,
        lineHeight: fontSize.sm * lineHeight.normal,
        letterSpacing: letterSpacing.normal,
    },
    label: {
        fontFamily: fontFamily.bodyMedium,
        fontSize: fontSize.base,
        lineHeight: fontSize.base * lineHeight.normal,
        letterSpacing: letterSpacing.normal,
    },
    caption: {
        fontFamily: fontFamily.bodyRegular,
        fontSize: fontSize.sm,
        lineHeight: fontSize.sm * lineHeight.normal,
        letterSpacing: letterSpacing.normal,
    },
    overline: {
        fontFamily: fontFamily.bodySemiBold,
        fontSize: fontSize.xs,
        lineHeight: fontSize.xs * lineHeight.normal,
        letterSpacing: letterSpacing.widest,
        textTransform: 'overline' as any, // keep upper-case in design code
    },
    button: {
        fontFamily: fontFamily.bodySemiBold,
        fontSize: fontSize.base,
        lineHeight: fontSize.base * lineHeight.tight,
        letterSpacing: letterSpacing.wide,
    },
    buttonSm: {
        fontFamily: fontFamily.bodySemiBold,
        fontSize: fontSize.md,
        lineHeight: fontSize.md * lineHeight.tight,
        letterSpacing: letterSpacing.wide,
    },
    price: {
        fontFamily: fontFamily.bodySemiBold,
        fontSize: fontSize.lg,
        lineHeight: fontSize.lg * lineHeight.tight,
        letterSpacing: letterSpacing.normal,
    },
    priceLarge: {
        fontFamily: fontFamily.bodySemiBold,
        fontSize: fontSize['3xl'],
        lineHeight: fontSize['3xl'] * lineHeight.tight,
        letterSpacing: letterSpacing.normal,
    },
};