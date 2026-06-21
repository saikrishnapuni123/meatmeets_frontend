import { StyleSheet } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, gap, screenPadding } from '../../design-system/tokens/spacing';
import { borderRadius, borderWidth } from '../../design-system/tokens/shape';
import { fontFamily } from '../../design-system/tokens/typography';

export const getStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: screenPadding.horizontal * 1.5,
    },
    title: {
      fontFamily: fontFamily.bold,
      marginTop: inset.base,
      marginBottom: inset.xs,
    },
    subtitle: {
      lineHeight: 20,
      marginBottom: inset.xl,
      textAlign: 'center',
    },
    detailsCard: {
      width: '100%',
      padding: inset.lg,
      borderRadius: borderRadius.lg,
      borderWidth: borderWidth.thin,
      borderColor: theme.colors.border,
      marginBottom: inset.xl,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: inset.xs,
    },
    buttonContainer: {
      width: '100%',
    },
    primaryBtn: {
      height: 52,
      borderRadius: borderRadius.md,
      marginBottom: gap.base,
    },
    secondaryBtn: {
      height: 52,
      borderRadius: borderRadius.md,
    },
  });
