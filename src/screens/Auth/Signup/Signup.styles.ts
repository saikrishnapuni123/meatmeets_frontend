import { StyleSheet } from 'react-native';
import { palette } from '../../../design-system/tokens/colors';
import { spacing, screenPadding } from '../../../design-system/tokens/spacing';
import { fontFamily } from '../../../design-system/tokens/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.neutral50,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: spacing[8],
    paddingBottom: spacing[6],
    justifyContent: 'center',
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: spacing[6],
  },
  title: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[1.5],
  },
  subtitle: {
    lineHeight: 20,
  },
  form: {
    marginBottom: spacing[8],
  },
  inputSpacer: {
    height: spacing[4],
  },
  inputLabel: {
    marginBottom: spacing[2],
  },
  flagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  flagEmoji: {
    fontSize: 18,
    marginRight: 4,
  },
  countryCode: {
    fontFamily: fontFamily.semiBold,
    marginRight: 8,
  },
  dividerLine: {
    width: 1,
    height: 20,
    backgroundColor: palette.neutral300,
    marginRight: 4,
  },
  inputErrorBorder: {
    borderColor: palette.error500,
  },
  errorText: {
    marginTop: spacing[1.5],
    fontFamily: fontFamily.medium,
  },
  termsText: {
    marginTop: spacing[4],
    lineHeight: 16,
    color: palette.neutral500,
  },
  primaryButton: {
    marginTop: spacing[6],
    width: '100%',
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingVertical: spacing[2],
  },
  loginBold: {
    fontFamily: fontFamily.bold,
  },
});
