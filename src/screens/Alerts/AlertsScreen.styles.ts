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
      justifyContent: 'space-between',
      paddingHorizontal: screenPadding.horizontal,
      paddingTop: 60,
      paddingBottom: inset.base,
      borderBottomWidth: borderWidth.thin,
    },
    scrollContent: {
      paddingBottom: 100,
      paddingHorizontal: screenPadding.horizontal,
    },
    listContainer: {
      marginTop: inset.lg,
    },
    alertCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      borderRadius: borderRadius.md,
      borderWidth: borderWidth.thin,
      padding: inset.md,
      marginBottom: gap.md,
      position: 'relative',
    },
    iconContainer: {
      width: 44,
      height: 44,
      borderRadius: borderRadius.full,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: gap.base,
    },
    textContainer: {
      flex: 1,
      paddingRight: inset.sm,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    unreadDot: {
      width: 8,
      height: 8,
      borderRadius: borderRadius.full,
    },
    cardFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: inset.sm,
    },
    chevron: {
      alignSelf: 'center',
      marginLeft: gap.xs,
    },
  });
