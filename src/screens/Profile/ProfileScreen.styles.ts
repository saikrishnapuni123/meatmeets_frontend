import { StyleSheet, Dimensions } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';

const { width, height } = Dimensions.get('window');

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
    scrollContent: {
      paddingBottom: 120,
      paddingHorizontal: screenPadding.horizontal,
    },
    profileCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: borderRadius.lg,
      borderWidth: borderWidth.thin,
      padding: inset.lg,
      marginTop: inset.lg,
      marginBottom: inset.base,
    },
    avatar: {
      width: 70,
      height: 70,
      borderRadius: borderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarText: {
      color: '#FFFFFF',
      fontSize: 24,
      fontWeight: '900',
    },
    profileDetails: {
      flex: 1,
      marginLeft: gap.base,
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      paddingHorizontal: inset.sm,
      paddingVertical: 4,
      borderRadius: borderRadius.xs,
      marginTop: inset.sm,
    },
    groupContainer: {
      marginTop: inset.lg,
    },
    groupTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: inset.sm,
      paddingLeft: 4,
    },
    groupCard: {
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      overflow: 'hidden',
    },
    itemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: inset.base,
      paddingHorizontal: inset.md,
      borderBottomWidth: borderWidth.thin,
    },
    noBorder: {
      borderBottomWidth: 0,
    },
    itemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    itemIcon: {
      marginRight: gap.base,
      width: 20,
      textAlign: 'center',
    },
    itemLabel: {
      fontSize: 15,
    },
    itemRight: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    itemValText: {
      fontSize: 13,
      marginRight: gap.xs,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      width: width * 0.85,
      borderRadius: borderRadius.lg,
      padding: inset.lg,
    },
    modalContentLarge: {
      width: width * 0.9,
      height: height * 0.75,
      borderRadius: borderRadius.lg,
      padding: inset.lg,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: inset.lg,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: inset.md,
    },
    input: {
      height: 48,
    },
    modalBtnRow: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginTop: inset.lg,
    },
    cancelBtn: {
      paddingVertical: inset.sm,
      paddingHorizontal: inset.lg,
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      marginRight: gap.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    saveBtn: {
      paddingVertical: inset.sm,
      paddingHorizontal: inset.lg,
      borderRadius: borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    orderCard: {
      borderWidth: borderWidth.thin,
      borderRadius: borderRadius.md,
      padding: inset.md,
      marginBottom: gap.md,
    },
    orderHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderBottomWidth: borderWidth.thin,
      borderBottomColor: '#F2EEEA',
      paddingBottom: inset.xs,
      marginBottom: inset.xs,
    },
    orderItems: {
      marginVertical: inset.xs,
    },
    orderItemText: {
      fontSize: 13,
      marginVertical: 1,
    },
    emptyModalText: {
      textAlign: 'center',
      fontSize: 15,
      marginTop: inset.xl,
    },
    favItemCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: borderWidth.thin,
      borderRadius: borderRadius.md,
      padding: inset.md,
      marginBottom: gap.md,
    },
    favCartBtn: {
      width: 32,
      height: 32,
      borderRadius: borderRadius.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    paymentCardItem: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: borderWidth.thin,
      borderRadius: borderRadius.md,
      padding: inset.md,
      marginBottom: gap.md,
    },
    addCardForm: {
      borderTopWidth: borderWidth.thin,
      paddingTop: inset.lg,
      marginTop: inset.md,
    },
    loginCard: {
      paddingHorizontal: screenPadding.horizontal,
      alignItems: 'center',
    },
    loginEmoji: {
      fontSize: 80,
      marginBottom: inset.md,
    },
    loginBtn: {
      width: '100%',
      height: 50,
      borderRadius: borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: inset.xl,
    },
  });
