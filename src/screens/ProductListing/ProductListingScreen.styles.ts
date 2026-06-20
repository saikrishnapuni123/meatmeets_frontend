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
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: 54,
      paddingBottom: inset.md,
      borderBottomWidth: borderWidth.thin,
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: borderWidth.thin,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: inset.md,
    },
    headerTitle: {
      fontFamily: 'Inter_800ExtraBold',
      fontSize: 20,
    },
    filterSortContainer: {
      paddingVertical: inset.md,
      borderBottomWidth: borderWidth.thin,
      borderBottomColor: theme.colors.border,
    },
    categoriesContainer: {
      paddingLeft: screenPadding.horizontal,
      paddingBottom: inset.xs,
    },
    categoryBtn: {
      paddingHorizontal: inset.md,
      paddingVertical: inset.xs,
      borderRadius: borderRadius.full,
      borderWidth: borderWidth.thin,
      marginRight: gap.sm,
    },
    categoryText: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
    },
    sortRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: screenPadding.horizontal,
      marginTop: inset.sm,
      gap: 8,
    },
    sortLabel: {
      fontSize: 13,
    },
    sortOptionBtn: {
      paddingHorizontal: inset.sm,
      paddingVertical: 4,
      borderRadius: borderRadius.xs,
      borderWidth: borderWidth.thin,
    },
    sortOptionText: {
      fontSize: 12,
      fontFamily: 'Inter_500Medium',
    },
    scrollContent: {
      paddingTop: inset.md,
      paddingBottom: 40,
    },
    gridContainer: {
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
    productName: {
      fontFamily: 'Inter_700Bold',
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    ratingText: {
      fontFamily: 'Inter_600SemiBold',
      marginLeft: 2,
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
    loaderContainer: {
      paddingVertical: inset.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    // Skeleton styles
    skeletonGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: inset.md,
    },
    skeletonCard: {
      width: (width - screenPadding.horizontal * 2 - gap.base) / 2,
      height: 190,
      borderRadius: borderRadius.md,
      backgroundColor: '#EAE5DF',
      marginBottom: gap.base,
      padding: inset.md,
      justifyContent: 'space-between',
    },
    skeletonLineShort: {
      height: 14,
      borderRadius: 4,
      backgroundColor: '#CEC4BB',
      width: '40%',
    },
    skeletonLineLong: {
      height: 16,
      borderRadius: 4,
      backgroundColor: '#CEC4BB',
      width: '80%',
      marginTop: inset.sm,
    },
    skeletonEmoji: {
      height: 50,
      borderRadius: 25,
      backgroundColor: '#CEC4BB',
      width: 50,
      alignSelf: 'center',
      marginVertical: inset.md,
    },
    skeletonFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    skeletonCircle: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: '#CEC4BB',
    },
    emptyStateContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: screenPadding.horizontal,
      marginTop: 60,
    },
    emptyEmoji: {
      fontSize: 54,
      marginBottom: inset.md,
    },
    emptyTitle: {
      fontFamily: 'Inter_800ExtraBold',
    },
    emptySubtitle: {
      textAlign: 'center',
      marginTop: 6,
    },
  });
