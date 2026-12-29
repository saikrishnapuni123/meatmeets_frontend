import { StyleSheet } from 'react-native';
import { AppTheme } from '../../design-system/themes/themes';
import { inset, screenPadding } from '../../design-system/tokens/spacing';
import { borderWidth } from '../../design-system/tokens/shape';
import { fontFamily } from '../../design-system/tokens/typography';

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
    location: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginRight: 12,
    },
    locationText: {
      flex: 1,
    },
    finding: {
      paddingHorizontal: screenPadding.horizontal,
      marginTop: inset.xl,
      gap: inset.base,
    },
    logoText: {
      fontFamily: fontFamily.black,
      fontSize: 24,
      letterSpacing: -0.8,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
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
      fontFamily: fontFamily.bold,
      fontSize: 22,
    },
    greetingSubtitle: {
      marginTop: 2,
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
      fontFamily: fontFamily.bold,
      fontSize: 18,
    },
    gridContainer: {
      paddingHorizontal: screenPadding.horizontal,
    },
  });
