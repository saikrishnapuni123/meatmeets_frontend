// ─────────────────────────────────────────────
// MeatMeets — Light & Dark Themes
// Maps semantic roles to palette values
// ─────────────────────────────────────────────
import { palette } from '../tokens/colors';

export type AppTheme = typeof lightTheme;

export const lightTheme = {
    isDark: false,
    colors: {
        // Brand
        primary: palette.brand500,
        primaryLight: palette.brand100,
        primaryDark: palette.brand700,
        onPrimary: palette.white,

        // Accent
        accent: palette.accent500, // Secondary buttons
        accentLight: palette.accent100,
        onAccent: palette.white,
        link: palette.accent500,
        hover: palette.accent400,

        // Backgrounds
        background: palette.neutral50,
        backgroundAlt: palette.neutral100,
        surface: palette.white,
        surfaceAlt: palette.neutral100,
        surfaceRaised: palette.white,

        // Text
        textPrimary: palette.neutral900,
        textSecondary: palette.neutral600,
        textDisabled: palette.neutral400,
        textInverse: palette.white,
        textOnBrand: palette.white,

        // Border
        border: palette.neutral200,
        borderStrong: palette.neutral300,
        borderFocus: palette.brand500,

        // Semantic
        success: palette.success500,
        successLight: palette.success100,
        error: palette.error500,
        errorLight: palette.error100,
        warning: palette.warning500,
        warningLight: palette.warning100,
        info: palette.info500,
        infoLight: palette.info100,

        // Special
        rating: palette.accent300,
        freshBadge: palette.success500,
        overlay: 'rgba(28, 20, 16, 0.5)',
        skeleton: palette.neutral200,
        skeletonHighlight: palette.neutral100,
    },
};

export const darkTheme: AppTheme = {
    isDark: true,
    colors: {
        // Brand
        primary: palette.brand400,
        primaryLight: palette.brand800,
        primaryDark: palette.brand300,
        onPrimary: palette.white,

        // Accent
        accent: palette.accent300,
        accentLight: palette.accent500,
        onAccent: palette.neutral900,
        link: palette.accent300,
        hover: palette.accent400,

        // Backgrounds
        background: palette.dark300,
        backgroundAlt: palette.dark400,
        surface: palette.dark200,
        surfaceAlt: palette.dark100,
        surfaceRaised: palette.dark50,

        // Text
        textPrimary: palette.neutral50,
        textSecondary: palette.neutral400,
        textDisabled: palette.neutral600,
        textInverse: palette.neutral900,
        textOnBrand: palette.white,

        // Border
        border: palette.dark50,
        borderStrong: palette.neutral700,
        borderFocus: palette.brand400,

        // Semantic
        success: palette.success500,
        successLight: 'rgba(46, 125, 50, 0.2)',
        error: palette.brand300,
        errorLight: 'rgba(198, 40, 40, 0.2)',
        warning: palette.warning500,
        warningLight: 'rgba(230, 81, 0, 0.2)',
        info: palette.info500,
        infoLight: 'rgba(21, 101, 192, 0.2)',

        // Special
        rating: palette.accent300,
        freshBadge: palette.success500,
        overlay: 'rgba(0, 0, 0, 0.7)',
        skeleton: palette.dark50,
        skeletonHighlight: palette.dark100,
    },
};