import { StyleSheet, Dimensions, Platform } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth, shadows } from '../../design-system/tokens/shape';
import { palette } from '../../design-system/tokens/colors';

const { width } = Dimensions.get('window');
const GALLERY_HEIGHT = 280;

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
    headerRightGroup: {
      flexDirection: 'row',
      gap: 10,
    },
    headerIconBtn: {
      width: 42,
      height: 42,
      borderRadius: borderRadius.full,
      borderWidth: borderWidth.thin,
      alignItems: 'center',
      justifyContent: 'center',
      ...shadows.sm,
    },
    scrollContent: {
      paddingBottom: 130,
    },
    // Image Gallery styles
    galleryContainer: {
      height: GALLERY_HEIGHT,
      width: width,
      position: 'relative',
    },
    gallerySlide: {
      width: width,
      height: GALLERY_HEIGHT,
      alignItems: 'center',
      justifyContent: 'center',
    },
    galleryEmoji: {
      fontSize: 120,
    },
    galleryImage: {
      width: width,
      height: GALLERY_HEIGHT,
    },
    galleryIndicators: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 6,
      position: 'absolute',
      bottom: inset.md,
      width: '100%',
    },
    indicatorDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
    },
    // Details Container
    detailsContainer: {
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: inset.lg,
    },
    badgeRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: inset.xs,
    },
    freshnessTag: {
      borderRadius: borderRadius.sm,
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderWidth: borderWidth.thin,
    },
    freshnessText: {
      fontSize: 10,
      fontFamily: 'Inter_700Bold',
    },
    productTitle: {
      fontFamily: 'Inter_800ExtraBold',
      marginTop: inset.xs,
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: inset.sm,
    },
    ratingBold: {
      fontFamily: 'Inter_700Bold',
      marginLeft: 4,
    },
    reviewsCount: {
      marginLeft: 4,
    },
    divider: {
      height: borderWidth.thin,
      marginVertical: inset.lg,
    },
    // Weight Selector
    sectionLabel: {
      fontFamily: 'Inter_800ExtraBold',
      marginBottom: inset.sm,
    },
    weightSelectorRow: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: inset.xs,
    },
    weightOption: {
      flex: 1,
      height: 46,
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.base,
      alignItems: 'center',
      justifyContent: 'center',
    },
    weightOptionText: {
      fontFamily: 'Inter_700Bold',
    },
    // Price Row
    priceRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginTop: inset.md,
    },
    currentPrice: {
      fontFamily: 'Inter_800ExtraBold',
      fontSize: 24,
      marginRight: inset.sm,
    },
    originalPrice: {
      textDecorationLine: 'line-through',
    },
    descriptionText: {
      lineHeight: 22,
    },
    // Expandable Nutrition Section
    nutritionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: inset.sm,
    },
    nutritionContent: {
      marginTop: inset.sm,
      backgroundColor: theme.colors.surfaceAlt,
      borderRadius: borderRadius.md,
      padding: inset.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    nutritionItem: {
      alignItems: 'center',
      flex: 1,
    },
    nutritionVal: {
      fontFamily: 'Inter_700Bold',
      fontSize: 16,
      marginTop: 2,
    },
    // Similar Products
    similarList: {
      paddingLeft: screenPadding.horizontal,
      paddingRight: screenPadding.horizontal,
      paddingBottom: 4,
    },
    similarCard: {
      width: 140,
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      padding: inset.md,
      marginRight: gap.base,
    },
    similarEmoji: {
      fontSize: 48,
      textAlign: 'center',
      marginBottom: inset.sm,
    },
    similarImage: {
      width: '100%',
      height: 80,
      borderRadius: borderRadius.sm,
      marginBottom: inset.sm,
    },
    similarName: {
      fontFamily: 'Inter_700Bold',
      fontSize: 13,
    },
    similarPriceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: inset.sm,
    },
    similarPrice: {
      fontFamily: 'Inter_700Bold',
      fontSize: 13,
    },
    similarAddBtn: {
      width: 22,
      height: 22,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
    },
    // Sticky bottom footer
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 86,
      paddingHorizontal: screenPadding.horizontal,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderTopWidth: borderWidth.thin,
      paddingBottom: Platform.OS === 'ios' ? 20 : 0,
      ...shadows.lg,
    },
    footerPriceContainer: {
      flexDirection: 'column',
    },
    footerPriceLabel: {
      fontSize: 11,
    },
    footerPriceVal: {
      fontFamily: 'Inter_800ExtraBold',
      fontSize: 22,
      marginTop: 2,
    },
    actionBtnWrapper: {
      flex: 1,
      marginLeft: inset.xl,
    },
    qtySelector: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: borderWidth.thin,
      borderRadius: borderRadius.md,
      padding: 2,
      height: 50,
      justifyContent: 'space-between',
    },
    qtyBtn: {
      width: 44,
      height: '100%',
      borderRadius: borderRadius.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    qtyText: {
      marginHorizontal: inset.md,
      minWidth: 20,
      textAlign: 'center',
      fontFamily: 'Inter_700Bold',
    },
    addToCartBtn: {
      height: 50,
      borderRadius: borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    // Skeletons
    skeletonContainer: {
      flex: 1,
    },
    skeletonGallery: {
      height: GALLERY_HEIGHT,
      backgroundColor: '#EAE5DF',
      width: width,
    },
    skeletonDetails: {
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: inset.lg,
    },
    skeletonBadge: {
      width: 80,
      height: 20,
      borderRadius: 4,
      backgroundColor: '#CEC4BB',
      marginBottom: inset.sm,
    },
    skeletonTitle: {
      width: '70%',
      height: 28,
      borderRadius: 6,
      backgroundColor: '#CEC4BB',
      marginTop: inset.sm,
    },
    skeletonLineShort: {
      width: '30%',
      height: 16,
      borderRadius: 4,
      backgroundColor: '#CEC4BB',
      marginTop: inset.sm,
    },
    skeletonBlock: {
      width: '100%',
      height: 80,
      borderRadius: 8,
      backgroundColor: '#EAE5DF',
      marginTop: inset.xl,
    },
    errorStateContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: screenPadding.horizontal,
    },
    errorEmoji: {
      fontSize: 64,
      marginBottom: inset.md,
    },
    errorSubtitle: {
      textAlign: 'center',
      marginTop: 6,
      marginBottom: inset.xl,
    },
    errorBackBtn: {
      paddingHorizontal: inset.xl,
    },
  });
