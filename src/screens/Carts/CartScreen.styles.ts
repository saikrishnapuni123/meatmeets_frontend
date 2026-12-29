import { StyleSheet, Platform } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';
import { fontSize, fontFamily } from '../../design-system/tokens/typography';

export const getStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: 60,
      paddingBottom: inset.base,
      borderBottomWidth: borderWidth.thin,
    },
    badgeContainer: {
      paddingHorizontal: inset.md,
      paddingVertical: inset.xs,
      borderRadius: borderRadius.full,
      marginLeft: gap.base,
      alignSelf: 'center',
    },
    scrollContent: {
      paddingBottom: Platform.OS === 'ios' ? 260 : 230,
      paddingHorizontal: screenPadding.horizontal,
    },
    itemsList: {
      marginTop: inset.lg,
    },
    couponSection: {
      marginTop: inset.lg,
      marginBottom: inset.base,
    },
    couponTitle: {
      fontFamily: fontFamily.bold,
      marginBottom: inset.sm,
    },
    couponRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    couponInput: {
      flex: 1,
      marginRight: gap.md,
    },
    couponBtn: {
      height: 48,
      minWidth: 96,
      flexShrink: 0,
    },
    appliedCouponCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: inset.md,
      backgroundColor: theme.colors.successLight,
      borderColor: theme.colors.success,
      borderWidth: borderWidth.thin,
      borderRadius: borderRadius.md,
    },
    appliedCouponText: {
      fontWeight: '600',
    },
    couponErrorText: {
      marginTop: inset.xs,
      fontSize: fontSize.sm,
      fontWeight: '500',
    },
    priceSummaryContainer: {
      marginTop: inset.base,
    },
    footer: {
      position: 'absolute',
      bottom: Platform.OS === 'ios' ? 88 : 68,
      left: 0,
      right: 0,
      paddingTop: inset.base,
      paddingBottom: inset.md,
      paddingHorizontal: screenPadding.horizontal,
      borderTopWidth: borderWidth.thin,
    },
    checkoutBtn: {
      height: 52,
      borderRadius: borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyStateContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: screenPadding.horizontal * 2,
    },
    skeletonItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: inset.md,
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      borderColor: theme.colors.border,
      marginBottom: gap.md,
    },
    skeletonDetails: {
      flex: 1,
      marginLeft: gap.base,
    },
  });
