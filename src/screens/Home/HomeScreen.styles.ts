import { StyleSheet, Dimensions } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

const { width } = Dimensions.get('window');
const CAROUSEL_WIDTH = width - screenPadding.horizontal * 2;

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
      paddingTop: 54,
      paddingBottom: inset.md,
      borderBottomWidth: borderWidth.thin,
    },
    logoText: {
      fontFamily: 'Inter_900Black',
      fontSize: 24,
      letterSpacing: -0.8,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    iconBtn: {
      width: 40,
      height: 40,
      borderRadius: borderRadius.full,
      borderWidth: borderWidth.thin,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    notificationDot: {
      position: 'absolute',
      top: 10,
      right: 11,
      width: 7,
      height: 7,
      borderRadius: borderRadius.full,
    },
    cartBadgeContainer: {
      position: 'absolute',
      top: -4,
      right: -4,
      borderRadius: borderRadius.full,
      minWidth: 16,
      height: 16,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 3,
    },
    cartBadgeText: {
      fontSize: 9,
      fontFamily: 'Inter_700Bold',
      color: '#FFFFFF',
    },
    scrollContent: {
      paddingBottom: 110,
    },
    greetingContainer: {
      paddingHorizontal: screenPadding.horizontal,
      marginTop: inset.lg,
      marginBottom: inset.xs,
    },
    greetingTitle: {
      fontFamily: 'Inter_800ExtraBold',
      fontSize: 22,
    },
    greetingSubtitle: {
      marginTop: 2,
    },
    searchBarContainer: {
      marginHorizontal: screenPadding.horizontal,
      marginVertical: inset.md,
    },
    searchBarTappable: {
      height: 46,
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: inset.md,
    },
    searchPlaceholder: {
      marginLeft: gap.sm,
    },
    carouselContainer: {
      marginVertical: inset.md,
      position: 'relative',
    },
    bannerSlide: {
      width: CAROUSEL_WIDTH,
      height: 140,
      borderRadius: borderRadius.lg,
      padding: inset.lg,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      overflow: 'hidden',
      marginHorizontal: screenPadding.horizontal,
    },
    bannerGlow: {
      position: 'absolute',
      width: 160,
      height: 160,
      borderRadius: 80,
      right: -40,
      bottom: -40,
      opacity: 0.25,
    },
    bannerTextContainer: {
      flex: 1,
      zIndex: 2,
    },
    bannerTitle: {
      fontFamily: 'Inter_800ExtraBold',
      marginTop: 4,
    },
    bannerBtn: {
      alignSelf: 'flex-start',
      paddingHorizontal: inset.md,
      paddingVertical: inset.sm - 2,
      borderRadius: borderRadius.xs,
      marginTop: inset.md,
    },
    bannerEmoji: {
      fontSize: 64,
      zIndex: 2,
    },
    carouselIndicator: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 6,
      marginTop: inset.xs,
    },
    indicatorDot: {
      height: 6,
      borderRadius: 3,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal: screenPadding.horizontal,
      marginTop: inset.xl,
      marginBottom: inset.md,
    },
    sectionTitle: {
      fontFamily: 'Inter_800ExtraBold',
      fontSize: 18,
    },
    seeAllText: {
      fontFamily: 'Inter_700Bold',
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
    categoryText: {
      fontFamily: 'Inter_600SemiBold',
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
    // Skeleton styles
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
    skeletonBanner: {
      width: CAROUSEL_WIDTH,
      height: 140,
      borderRadius: borderRadius.lg,
      backgroundColor: '#EAE5DF',
      marginHorizontal: screenPadding.horizontal,
    },
    emptyStateContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: inset['2xl'],
      paddingHorizontal: screenPadding.horizontal,
      width: '100%',
    },
    emptyEmoji: {
      fontSize: 48,
      marginBottom: inset.md,
    },
    emptySubtitle: {
      textAlign: 'center',
      marginTop: 4,
    },
  });
