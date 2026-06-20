import { StyleSheet } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

export const getStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: 60,
      paddingBottom: inset.base,
      borderBottomWidth: borderWidth.thin,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
    },
    badgeContainer: {
      paddingHorizontal: inset.md,
      paddingVertical: inset.xs,
      borderRadius: borderRadius.full,
      marginLeft: gap.base,
    },
    scrollContent: {
      paddingBottom: 220,
      paddingHorizontal: screenPadding.horizontal,
    },
    itemsList: {
      marginTop: inset.lg,
    },
    cartItemCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      padding: inset.md,
      marginBottom: gap.md,
    },
    itemEmojiContainer: {
      width: 60,
      height: 60,
      borderRadius: borderRadius.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemEmoji: {
      fontSize: 32,
    },
    itemDetails: {
      flex: 1,
      marginLeft: gap.base,
      marginRight: gap.sm,
    },
    qtyContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    qtyBtn: {
      width: 28,
      height: 28,
      borderRadius: borderRadius.xs,
      borderWidth: borderWidth.thin,
      alignItems: 'center',
      justifyContent: 'center',
    },
    qtyText: {
      marginHorizontal: gap.md,
      minWidth: 16,
      textAlign: 'center',
      fontWeight: '600',
    },
    summaryCard: {
      borderRadius: borderRadius.lg,
      borderWidth: borderWidth.thin,
      padding: inset.lg,
      marginTop: inset.base,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: inset.sm,
    },
    divider: {
      height: borderWidth.thin,
      marginVertical: inset.base,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: inset.base,
    },
    freeShippingTip: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: inset.md,
      borderRadius: borderRadius.md,
      marginTop: inset.sm,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      paddingTop: inset.base,
      paddingBottom: 40,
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
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: screenPadding.horizontal * 2,
      paddingBottom: 80,
    },
    emptyIconContainer: {
      width: 120,
      height: 120,
      borderRadius: borderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: inset.lg,
    },
    shopBtn: {
      paddingHorizontal: inset['2xl'],
      paddingVertical: inset.md,
      borderRadius: borderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
