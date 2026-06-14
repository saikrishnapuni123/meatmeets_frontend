// ─────────────────────────────────────────────
// MeatMeets — Spacing Tokens (4px base unit)
// ─────────────────────────────────────────────

export const spacing = {
    0: 0,
    0.5: 2,
    1: 4,
    1.5: 6,
    2: 8,
    2.5: 10,
    3: 12,
    3.5: 14,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    12: 48,
    14: 56,
    16: 64,
    20: 80,
    24: 96,
    32: 128,
};

// Named semantic aliases — use these in components
export const inset = {
    xs: spacing[1],    // 4
    sm: spacing[2],    // 8
    md: spacing[3],    // 12
    base: spacing[4],    // 16
    lg: spacing[5],    // 20
    xl: spacing[6],    // 24
    '2xl': spacing[8],    // 32
    '3xl': spacing[10],   // 40
    '4xl': spacing[12],   // 48
};

export const screenPadding = {
    horizontal: spacing[4], // 16 — consistent screen edge padding
    vertical: spacing[6], // 24
};

export const gap = {
    xs: spacing[1],   // 4
    sm: spacing[2],   // 8
    md: spacing[3],   // 12
    base: spacing[4],   // 16
    lg: spacing[5],   // 20
    xl: spacing[6],   // 24
};