import { StyleSheet, Dimensions, Platform } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth, shadows } from '../../design-system/tokens/shape';

const { width } = Dimensions.get('window');

export const getStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    floatingHeader: {
      position: 'absolute',
      top: 50,
      left: screenPadding.horizontal,
      right: screenPadding.horizontal,
      flexDirection: 'row',
      justifyContent: 'space-between',
      zIndex: 10,
    },
    headerIconBtn: {
      width: 44,
      height: 44,
      borderRadius: borderRadius.full,
      borderWidth: borderWidth.thin,
      alignItems: 'center',
      justifyContent: 'center',
      ...shadows.sm,
    },
    scrollContent: {
      paddingBottom: 120,
    },
    heroCard: {
      width: width,
      height: 320,
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomWidth: borderWidth.thin,
    },
    heroEmoji: {
      fontSize: 140,
      marginTop: 40,
    },
    detailsContainer: {
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: inset.lg,
    },
    badgeRow: {
      flexDirection: 'row',
      marginBottom: inset.sm,
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: inset.sm,
    },
    divider: {
      height: borderWidth.thin,
      marginVertical: inset.lg,
    },
    infoCard: {
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      padding: inset.md,
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    infoTextContainer: {
      marginLeft: gap.base,
      flex: 1,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 90,
      paddingHorizontal: screenPadding.horizontal,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderTopWidth: borderWidth.thin,
      paddingBottom: Platform.OS === 'ios' ? 24 : 0,
    },
    priceContainer: {
      flexDirection: 'column',
    },
    addToCartBtn: {
      height: 50,
      paddingHorizontal: inset['2xl'],
      borderRadius: borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    qtySelector: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: borderWidth.thin,
      borderRadius: borderRadius.md,
      padding: 2,
    },
    qtyBtn: {
      width: 44,
      height: 44,
      borderRadius: borderRadius.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    qtyText: {
      marginHorizontal: inset.lg,
      minWidth: 20,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    backBtn: {
      paddingVertical: inset.sm,
      paddingHorizontal: inset.lg,
      borderRadius: borderRadius.sm,
    },
  });
