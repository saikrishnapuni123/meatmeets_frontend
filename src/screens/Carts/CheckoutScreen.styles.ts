import { StyleSheet } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';
import { fontSize } from '../../design-system/tokens/typography';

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
    backButton: {
      marginRight: gap.md,
      padding: inset.xs,
    },
    scrollContent: {
      paddingBottom: 220,
      paddingHorizontal: screenPadding.horizontal,
    },
    sectionCard: {
      marginTop: inset.lg,
      padding: inset.lg,
      borderRadius: borderRadius.lg,
      borderWidth: borderWidth.thin,
      borderColor: theme.colors.border,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: inset.base,
    },
    addressContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    addressDetails: {
      flex: 1,
      marginLeft: gap.base,
      marginRight: gap.md,
    },
    addressLabelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 2,
    },
    orderSummaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 4,
    },
    notesInput: {
      height: 70,
      textAlignVertical: 'top',
      paddingTop: inset.sm,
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
    payBtn: {
      height: 52,
      borderRadius: borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
    },
    payBtnText: {
      fontWeight: 'bold',
    },
    powerByText: {
      textAlign: 'center',
      fontSize: fontSize.xs,
      marginTop: 8,
    },
    // Modal styles
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      borderTopLeftRadius: borderRadius.xl,
      borderTopRightRadius: borderRadius.xl,
      padding: inset.xl,
      maxHeight: '80%',
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: inset.lg,
    },
    addressSelectItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: inset.base,
      borderBottomWidth: borderWidth.thin,
    },
    formInput: {
      marginBottom: gap.base,
    },
    // Razorpay Simulator UI
    razorpayHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#0B2B64',
      padding: inset.lg,
      borderTopLeftRadius: borderRadius.xl,
      borderTopRightRadius: borderRadius.xl,
    },
    razorpayBody: {
      backgroundColor: theme.colors.surface,
      padding: inset.xl,
      borderBottomLeftRadius: borderRadius.xl,
      borderBottomRightRadius: borderRadius.xl,
    },
    razorpayLogo: {
      color: '#FFFFFF',
      fontWeight: '900',
      fontSize: fontSize.lg,
    },
    razorpayAmount: {
      color: '#FFFFFF',
      fontWeight: 'bold',
      fontSize: fontSize.base,
    },
    razorpayOptions: {
      marginVertical: inset.lg,
    },
    razorpayBtn: {
      height: 48,
      borderRadius: borderRadius.md,
      marginVertical: inset.xs,
    },
    avatarIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      justifyContent: 'center',
      alignItems: 'center',
    },
    priceSummaryContainer: {
      marginTop: inset.lg,
    },
  });
