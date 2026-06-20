import { StyleSheet, Dimensions } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

const { width } = Dimensions.get('window');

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
    headerLeft: {
      flex: 1,
    },
    locationContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 2,
    },
    notificationBtn: {
      width: 44,
      height: 44,
      borderRadius: borderRadius.full,
      borderWidth: borderWidth.thin,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    notificationBadge: {
      position: 'absolute',
      top: 10,
      right: 12,
      width: 8,
      height: 8,
      borderRadius: borderRadius.full,
    },
    scrollContent: {
      paddingBottom: 100,
    },
    searchContainer: {
      marginHorizontal: screenPadding.horizontal,
      marginVertical: inset.lg,
    },
    searchIcon: {
      marginRight: gap.sm,
    },
    promoCard: {
      marginHorizontal: screenPadding.horizontal,
      borderRadius: borderRadius.lg,
      padding: inset.lg,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    },
    promoTextContainer: {
      flex: 1,
      zIndex: 2,
    },
    promoBtn: {
      alignSelf: 'flex-start',
      paddingHorizontal: inset.base,
      paddingVertical: inset.sm,
      borderRadius: borderRadius.sm,
    },
    promoEmoji: {
      fontSize: 70,
      opacity: 0.8,
      position: 'absolute',
      right: 16,
      bottom: -10,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal: screenPadding.horizontal,
      marginTop: inset['2xl'],
      marginBottom: inset.md,
    },
    categoriesContainer: {
      paddingLeft: screenPadding.horizontal,
      paddingBottom: 4,
    },
    categoryBtn: {
      paddingHorizontal: inset.lg,
      paddingVertical: inset.sm,
      borderRadius: borderRadius.full,
      borderWidth: borderWidth.thin,
      marginRight: gap.md,
    },
    gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      paddingHorizontal: screenPadding.horizontal,
    },
    productCard: {
      width: (width - screenPadding.horizontal * 2 - gap.base) / 2,
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      padding: inset.md,
      marginBottom: gap.base,
      position: 'relative',
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    heartBtn: {
      width: 26,
      height: 26,
      borderRadius: borderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    productEmoji: {
      fontSize: 54,
      textAlign: 'center',
      marginVertical: inset.base,
    },
    productDetails: {
      marginTop: inset.xs,
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: inset.base,
    },
    addBtn: {
      width: 28,
      height: 28,
      borderRadius: borderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyState: {
      alignItems: 'center',
      marginTop: inset['2xl'],
      paddingHorizontal: screenPadding.horizontal,
      width: '100%',
    },
  });
